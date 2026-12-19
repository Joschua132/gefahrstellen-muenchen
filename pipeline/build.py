"""Baut aus den Rohdaten (.cache) die Datendateien der Web-App (web/data).

Aufruf: python pipeline/build.py
"""
import collections
import csv
import datetime as dt
import json
import math
import os
import re
import unicodedata

import pyarrow as pa
import pyarrow.parquet as pq
import shapely
import shapely.ops
import shapely.prepared
from shapely import wkb
from shapely.geometry import Point, shape, mapping
from shapely.strtree import STRtree

from config import CACHE, OUT, BBOX
import kreisel as kreisel_mod
import richtung

R = 5  # Nachkommastellen (~1 m)
MX = 1 / (111320 * math.cos(math.radians(48.14)))
MY = 1 / 110540


def m2d(m):
    return m * (MX + MY) / 2


def rnd(c):
    return [round(c[0], R), round(c[1], R)]


def q(geom):
    g = mapping(geom)
    t = g["type"]
    c = g["coordinates"]
    if t == "Point":
        return {"type": t, "coordinates": rnd(c)}
    if t == "LineString":
        return {"type": t, "coordinates": [rnd(x) for x in c]}
    if t == "MultiLineString" or t == "Polygon":
        return {"type": t, "coordinates": [[rnd(x) for x in l] for l in c]}
    if t == "MultiPolygon":
        return {"type": t, "coordinates": [[[rnd(x) for x in l] for l in p] for p in c]}
    raise ValueError(t)


def feat(geom, **p):
    return {"type": "Feature", "geometry": q(geom), "properties": {k: v for k, v in p.items() if v not in (None, "")}}


def flags(r, key):
    return {v for x in (r.get(key) or []) for v in x["values"]}


def name(r):
    return (r.get("names") or {}).get("primary")


def maxspeed(r):
    for x in r.get("speed_limits") or []:
        if x.get("max_speed") and not x.get("when"):
            return x["max_speed"]["value"]
    return None


def oneway(r):
    for a in r.get("access_restrictions") or []:
        w = a.get("when") or {}
        if a["access_type"] == "denied" and w.get("heading") in ("backward", "forward") and not w.get("mode") and not w.get("during"):
            return 1 if w["heading"] == "backward" else -1
    return 0


def norm(s):
    s = unicodedata.normalize("NFC", s).lower().replace("ß", "ss")
    s = re.sub(r"\(.*?\)", "", s).replace("strasse", "str").replace("str.", "str")
    return re.sub(r"[^a-z0-9äöü]", "", s)


def load(name, cols=None):
    t = pq.read_table(os.path.join(CACHE, name + ".parquet"), columns=cols).to_pylist()
    for r in t:
        r["g"] = wkb.loads(r["geometry"])
    return t


def city(name):
    with open(os.path.join(CACHE, f"city_{name}.json"), encoding="utf-8") as fh:
        return json.load(fh)["features"]


CAR = ["motorway", "trunk", "primary", "secondary", "tertiary", "unclassified", "residential", "living_street"]
CODE = {c: i for i, c in enumerate(CAR)}


PFEIL = {"left": "←", "slight_left": "↖", "sharp_left": "↙", "through": "↑", "right": "→", "slight_right": "↗",
         "sharp_right": "↘", "reverse": "↶", "merge_to_left": "↑", "merge_to_right": "↑", "none": "↑", "": "↑"}


def pfeile(lanes):
    """OSM turn:lanes ("left|through;right") als Pfeile ("← | ↑→")."""
    return " | ".join("".join(dict.fromkeys(PFEIL.get(x, "↑") for x in lane.split(";"))) for lane in lanes.split("|"))


def cluster(points, d):
    """Fasst Punkte zusammen, die näher als d Meter beieinander liegen."""
    cell, grid, out = m2d(d), {}, []
    for p in points:
        cx, cy = int(p.x / cell), int(p.y / cell)
        near = [o for i in (-1, 0, 1) for j in (-1, 0, 1) for o in grid.get((cx + i, cy + j), [])]
        if all(p.distance(o) > cell for o in near):
            out.append(p)
            grid.setdefault((cx, cy), []).append(p)
    return out


TEMPO_SIGN = re.compile(r"^tempo_(\d+)$")
TEMPO_OK = {20, 30, 40, 50, 60, 70, 80, 100, 120}  # übliche Stufen; seltene Werte sind oft Fehlerkennungen
# Spielstraßen: Schrittgeschwindigkeit, ein Tempo-Schild gehört dort zur Nachbarstraße.
# Autobahnen ohne Tempo in OSM haben oft Wechselverkehrszeichen: ein Foto zeigt nur einen Moment.
TEMPO_SKIP = {"living_street", "motorway"}


def tempo_from_signs(roads, geoms, tree, mly, rad=20, margin=3):
    """Tempo aus Mapillary-Schildern für Segmente ohne Tempo in Overture.

    Konservativ: Schild der nächsten Straße bis rad Meter zuordnen; liegt eine Straße mit
    anderem Namen fast gleich nah (margin Meter), ist die Zuordnung unklar und wird verworfen.
    Ein Segment bekommt ein Tempo nur, wenn alle ihm zugeordneten Schilder übereinstimmen.
    """
    if mly is None:
        return {}
    votes = collections.defaultdict(set)
    for sg in mly["signs"]:
        m = TEMPO_SIGN.match(sg["v"])
        if not m or int(m[1]) not in TEMPO_OK:
            continue
        p = Point(sg["c"])
        near = sorted((geoms[i].distance(p), i) for i in tree.query(p.buffer(m2d(rad))))
        near = [(d, i) for d, i in near if d <= m2d(rad)]
        if not near:
            continue
        d0, i0 = near[0]
        if any(d < d0 + m2d(margin) and name(roads[i]) != name(roads[i0]) for d, i in near[1:]):
            continue
        if maxspeed(roads[i0]) is None and roads[i0]["class"] not in TEMPO_SKIP:
            votes[i0].add(int(m[1]))
    return {i: v.pop() for i, v in votes.items() if len(v) == 1}


def main():
    os.makedirs(OUT, exist_ok=True)
    today = dt.date.today()
    print("Segmente laden", flush=True)
    segs = load("segment", ["id", "names", "subtype", "class", "subclass", "connectors", "road_flags", "rail_flags",
                            "speed_limits", "access_restrictions", "geometry"])
    roads, rails, trams = [], [], []
    for r in segs:
        if r["subtype"] == "road" and r["class"] in CODE:
            f = flags(r, "road_flags")
            if f & {"is_under_construction", "is_abandoned", "is_indoor"}:
                continue
            r["f"] = f
            roads.append(r)
        elif r["subtype"] == "rail":
            f = flags(r, "rail_flags")
            if f & {"is_abandoned", "is_disused", "is_under_construction"}:
                continue
            r["f"] = f
            (trams if r["class"] == "tram" else rails).append(r)

    # Stadtbezirke für die Zuordnung "Mein Gebiet"
    parts = collections.defaultdict(list)
    names_b = {}
    for f in city("stadtbezirke"):
        nr = f["properties"]["sb_nummer"]
        parts[nr].append(shape(f["geometry"]))
        names_b[nr] = f["properties"]["sb_name"]
    bez = [(nr, names_b[nr], shapely.union_all(gs)) for nr, gs in sorted(parts.items())]
    bez_tree = STRtree([b[2] for b in bez])

    def bezirk(g):
        p = g if g.geom_type == "Point" else g.representative_point()
        for i in bez_tree.query(p):
            if bez[i][2].contains(p):
                return int(bez[i][0])
        return 0

    # Verkehrszeichen von Mapillary: automatisch auf Straßenfotos erkannt (CC BY-SA 4.0)
    mly_path = os.path.join(os.path.dirname(__file__), "mapillary", "schilder_muenchen.json")
    mly = None
    if os.path.exists(mly_path):
        with open(mly_path, encoding="utf-8") as fh:
            mly = json.load(fh)
    else:
        print("Hinweis: pipeline/mapillary/schilder_muenchen.json fehlt, Schilder übersprungen")

    # ---------- Grundkarte ----------
    road_geoms = [r["g"] for r in roads]
    road_tree = STRtree(road_geoms)
    # Kreuzungen: Overture-Knoten mit mindestens 3 Armen von Kfz-Straßen (Ende eines Segments zählt 1 Arm,
    # ein durchgehendes Segment 2). Dienen als Plausibilitätsprüfung für Schilder und Abbiegestellen.
    arms = collections.Counter()
    for r in roads:
        for c in r["connectors"] or []:
            arms[c["connector_id"]] += 1 if c["at"] in (0, 1) else 2
    con = {r["id"]: wkb.loads(r["geometry"]) for r in pq.read_table(os.path.join(CACHE, "connector.parquet"), columns=["id", "geometry"]).to_pylist()}
    jct_ids = [cid for cid, n in arms.items() if n >= 3 and cid in con]
    jct = [con[cid] for cid in jct_ids]
    jct_tree = STRtree(jct)
    jct_index = {cid: i for i, cid in enumerate(jct_ids)}

    def nahe(tree, geoms, p, rad):
        return tree is not None and any(geoms[i].distance(p) < m2d(rad) for i in tree.query(p.buffer(m2d(rad))))

    def nearest_road(p, rad):
        c = [(road_geoms[i].distance(p), i) for i in road_tree.query(p.buffer(m2d(rad)))]
        c = [x for x in c if x[0] <= m2d(rad)]
        return roads[min(c)[1]] if c else None

    def autobahn(r):
        """Autobahn-Fahrbahn (Rampen zählen nicht: an ihrem Ende stehen echte Stopp- und Vorfahrt-Schilder)."""
        return r["class"] == "motorway" and "is_link" not in r["f"]

    def an_kreuzung(p, rad=35):
        """Schild-Punkt gehört zu einer Kfz-Kreuzung: Kfz-Straße (keine Autobahn) höchstens 15 m entfernt,
        Kreuzung höchstens rad Meter. Sonst gehört das Schild meist zu einer Grundstücksausfahrt, einem
        Parkplatz, einem Radweg oder einer Parallelstraße (Mapillary-Positionen sind geschätzt)."""
        r = nearest_road(p, 15)
        return r is not None and not autobahn(r) and nahe(jct_tree, jct, p, rad)

    def dedupe(items, rad):
        """Behält von Punkten (erstes Element je Eintrag), die näher als rad Meter liegen, nur den ersten."""
        kept, out = [], []
        for it in items:
            if not any(it[0].distance(k) < m2d(rad) for k in kept):
                kept.append(it[0])
                out.append(it)
        return out
    vs = tempo_from_signs(roads, road_geoms, road_tree, mly)
    roadf, tempo_stat = [], collections.Counter()
    for i, r in enumerate(roads):
        p = {"c": CODE[r["class"]], "n": name(r), "v": maxspeed(r), "o": oneway(r) or None}
        tempo_stat["n"] += 1
        tempo_stat["vorher"] += p["v"] is not None
        if p["v"] is None and i in vs:
            p["v"], p["vs"] = vs[i], 1  # vs:1 = Tempo nur aus Schild auf Fotos erkannt
        tempo_stat["nachher"] += p["v"] is not None
        if "is_tunnel" in r["f"]:
            p["t"] = 1
        if "is_bridge" in r["f"]:
            p["b"] = 1
        if "is_link" in r["f"]:
            p["l"] = 1
        roadf.append(feat(r["g"].simplify(m2d(1.2)), **p))

    base = []
    for r in load("water", ["class", "geometry"]):
        g = r["g"]
        if g.geom_type in ("Polygon", "MultiPolygon") and g.area > m2d(25) ** 2:
            base.append(feat(g.simplify(m2d(3)), k="water"))
        elif g.geom_type in ("LineString", "MultiLineString") and r["class"] in ("river", "canal", "stream"):
            base.append(feat(g.simplify(m2d(3)), k="river"))
    PARK = {"park", "garden", "cemetery", "grave_yard", "forest", "wood", "recreation_ground", "golf_course", "meadow", "grass", "allotments"}
    for r in load("land_use", ["subtype", "class", "geometry"]):
        g = r["g"]
        if r["class"] in PARK and g.geom_type in ("Polygon", "MultiPolygon") and g.area > m2d(45) ** 2:
            base.append(feat(g.simplify(m2d(4)), k="park"))
    for r in rails:
        if "is_tunnel" not in r["f"]:
            base.append(feat(r["g"].simplify(m2d(2)), k="rail"))
    for nr, nm, g in bez:
        base.append(feat(g.boundary.simplify(m2d(5)), k="bezirk", n=nm, z=int(nr)))

    # ---------- Gefahrstellen ----------
    hz = []

    def add(geom, cat, _umland=False, **p):
        p["k"] = cat
        p["z"] = bezirk(geom)
        if p["z"] == 0 and cat not in ("abau", "kreisel", "minikreisel") and not _umland:
            return  # außerhalb der Stadtgrenze (Kreisel gibt es auch fürs Umland, siehe kreisel.py)
        hz.append(feat(geom, **p))

    def streets_near(pt, rad=25, k=2):
        names = []
        for i in sorted(road_tree.query(pt.buffer(m2d(rad))), key=lambda i: road_geoms[i].distance(pt)):
            n = name(roads[i])
            if n and n not in names:
                names.append(n)
            if len(names) >= k:
                break
        return " / ".join(names)

    # Spielstraßen: OSM-Linien + amtliche Flächen der Stadt
    for r in roads:
        if r["class"] == "living_street":
            add(r["g"].simplify(m2d(1)), "spiel", n=name(r))
    vb = shapely.union_all([shape(f["geometry"]).buffer(m2d(1)) for f in city("verkehrsberuhigt")])
    for g in getattr(vb, "geoms", [vb]):
        if g.area > m2d(6) ** 2:
            add(g.simplify(m2d(2)), "spielf", n=streets_near(g.representative_point(), 20, 1))

    for f in city("fahrradstrassen"):
        p = f["properties"]
        add(shape(f["geometry"]).simplify(m2d(2)), "fahrrad", n=p.get("strasse"), von=p.get("von_querst"), bis=p.get("bis_querst"))
    for f in city("fussgaengerzonen"):
        g = shape(f["geometry"])
        add(g.simplify(m2d(2)), "fuzo", n=streets_near(g.representative_point(), 40, 1))
    t30 = shapely.union_all([shape(f["geometry"]) for f in city("tempo30zonen") if str(f["properties"].get("status")) == "2"])
    for g in getattr(t30, "geoms", [t30]):
        add(g.simplify(m2d(4)), "t30zone")

    # Tunnel & Auffahrten
    for r in roads:
        if "is_tunnel" in r["f"] and r["class"] in ("motorway", "trunk", "primary", "secondary") and r["g"].length > m2d(60):
            add(r["g"].simplify(m2d(2)), "tunnel", n=name(r))
        if "is_link" in r["f"] and r["class"] in ("motorway", "trunk"):
            add(r["g"].simplify(m2d(2)), "auffahrt", n=name(r))

    # Tram
    main_roads = [r for r in roads if r["class"] != "living_street"]
    mr_geoms = [r["g"] for r in main_roads]
    mr_tree = STRtree(mr_geoms)

    def frac_near(line, d):
        pts = [line.interpolate(i / 10, normalized=True) for i in range(11)]
        return sum(any(mr_geoms[i].distance(p) < m2d(d) for i in mr_tree.query(p.buffer(m2d(d)))) for p in pts) / len(pts)

    tram_surface = [t for t in trams if "is_tunnel" not in t["f"]]
    for t in tram_surface:
        t["instreet"] = frac_near(t["g"], 7) >= 0.6
        if t["instreet"]:
            add(t["g"].simplify(m2d(2)), "tramstr", n=streets_near(t["g"].centroid, 15, 1))
    tx = []
    for t in tram_surface:
        for i in mr_tree.query(t["g"]):
            r = main_roads[i]
            if r["f"] & {"is_tunnel", "is_bridge"}:
                continue
            inter = t["g"].intersection(r["g"])
            tx += [g for g in getattr(inter, "geoms", [inter]) if not g.is_empty and g.geom_type == "Point"]
    for p in cluster(tx, 30):
        add(p, "tramx", n=streets_near(p, 20))

    infra = load("infrastructure", ["class", "source_tags", "geometry", "names"])
    for r in infra:
        r["tags"] = dict(r["source_tags"] or [])
        r["orig"] = r["g"]
        if r["g"].geom_type != "Point":
            r["g"] = r["g"].centroid
    plats = [r["orig"] for r in infra if r["class"] == "platform"]
    plat_tree = STRtree(plats)
    tram_geoms = [t["g"] for t in tram_surface if t["instreet"]]
    tram_tree = STRtree(tram_geoms)
    seen = []
    for r in infra:
        if r["class"] == "stop_position" and r["tags"].get("tram") == "yes":
            p = r["g"]
            if not any(tram_geoms[i].distance(p) < m2d(4) for i in tram_tree.query(p.buffer(m2d(4)))):
                continue
            if any(plats[i].distance(p) < m2d(9) for i in plat_tree.query(p.buffer(m2d(9)))):
                continue
            if any(p.distance(s) < m2d(40) for s in seen):
                continue
            seen.append(p)
            add(p, "tramhalt", n=(r["names"] or {}).get("primary") or streets_near(p, 20, 1))

    # Bahnübergänge
    bx = []
    rail_geoms = [r["g"] for r in rails if not (r["f"] & {"is_tunnel", "is_bridge"})]
    rail_tree = STRtree(rail_geoms)
    for r in roads:
        if r["f"] & {"is_tunnel", "is_bridge"}:
            continue
        for i in rail_tree.query(r["g"]):
            inter = r["g"].intersection(rail_geoms[i])
            bx += [g for g in getattr(inter, "geoms", [inter]) if not g.is_empty and g.geom_type == "Point"]
    for p in cluster(bx, 30):
        add(p, "bue", n=streets_near(p, 20, 1))

    # Punkte aus OSM: Ampeln, Zebrastreifen, Stoppschilder, Bushaltestellen
    ctrl, sig, zeb, stp, amp = [], [], [], [], []
    for r in infra:
        c, tg, g = r["class"], r["tags"], r["g"]
        if c in ("traffic_signals", "give_way", "stop") or (c == "crossing" and tg.get("crossing") == "traffic_signals"):
            ctrl.append(g)
        if c == "traffic_signals" or (c == "crossing" and tg.get("crossing") == "traffic_signals"):
            sig.append(g)
        if c == "traffic_signals":
            amp.append(g)
        elif c == "crossing" and "zebra" in (tg.get("crossing"), tg.get("crossing_ref"), tg.get("crossing:markings")):
            zeb.append((g,))
        elif c == "stop":
            stp.append((g,))
        elif c == "bus_stop":
            add(g, "bus", n=(r["names"] or {}).get("primary"))
    # Ampeln: ein Punkt je Kreuzung. OSM hat oft einen Ampel-Knoten je Zufahrt (Audit Sprint 6: 540 Punkte
    # mit Nachbar unter 15 m). Knoten ohne Kfz-Straße in 10 m (Betriebshöfe, Wege) fallen weg. Knoten unter
    # 15 m und Knoten mit derselben nächsten Kreuzung (≤ 25 m) bilden eine Gruppe; der Punkt liegt auf der
    # Kreuzung (Overture-Knoten mit ≥ 3 Armen), ohne Kreuzung (Fußgängerampel) auf dem mittleren Knoten.
    amp_ok = [g for g in amp if nearest_road(g, 10) is not None]
    par = list(range(len(amp_ok)))

    def wurzel(i):
        while par[i] != i:
            par[i] = par[par[i]]
            i = par[i]
        return i
    amp_tree = STRtree(amp_ok)
    zu_kr = {}
    for i, g in enumerate(amp_ok):
        for j in amp_tree.query(g.buffer(m2d(15))):
            if amp_ok[j].distance(g) < m2d(15):
                par[wurzel(i)] = wurzel(int(j))
        k = jct_tree.query_nearest(g, max_distance=m2d(25))
        if len(k):
            zu_kr[i] = int(k[0])
    erst = {}
    for i, k in zu_kr.items():
        if k in erst:
            par[wurzel(i)] = wurzel(erst[k])
        else:
            erst[k] = i
    gruppen = collections.defaultdict(list)
    for i in range(len(amp_ok)):
        gruppen[wurzel(i)].append(i)
    amp_pts = []
    for ii in gruppen.values():
        mx, my = sum(amp_ok[i].x for i in ii) / len(ii), sum(amp_ok[i].y for i in ii) / len(ii)
        mitte = Point(mx, my)
        krs = {zu_kr[i] for i in ii if i in zu_kr}
        pt = min((jct[k] for k in krs), key=lambda q_: q_.distance(mitte)) if krs else \
            min((amp_ok[i] for i in ii), key=lambda q_: q_.distance(mitte))
        amp_pts.append((pt, -len(ii)))
    amp_pts.sort(key=lambda x: x[1])  # große Gruppen zuerst
    amp_keep = dedupe(amp_pts, 20)  # Kreuzungsknoten unter 20 m (getrennte Fahrbahnen) sind dieselbe Kreuzung
    for g, _ in amp_keep:
        add(g, "ampel", n=streets_near(g, 20))
        sig.append(g)
    print(f"Ampeln: {len(amp)} Knoten, {len(amp) - len(amp_ok)} ohne Kfz-Straße in 10 m, {len(gruppen)} Gruppen, "
          f"{len(amp_keep)} Punkte")
    # Zebrastreifen nur auf Kfz-Straßen (nicht auf Parkplätzen, Betriebsgeländen, Wegen), höchstens einer je 10 m
    for (g,) in dedupe([z for z in zeb if nearest_road(z[0], 10) is not None], 10):
        add(g, "zebra", n=streets_near(g, 20, 1))
    # Stoppschilder (OSM-Knoten): an einer Kfz-Straße (keine Autobahn), Kfz-Kreuzung höchstens 35 m entfernt, nicht auf
    # einer Service- oder Parkplatzstraße (Knoten liegt näher an ihr als an der Kfz-Straße: Ausfahrt), eines je 15 m.
    # Audit Sprint 6: 10 von 44 Stadt-Knoten lagen an Grundstücks- oder Parkplatzausfahrten ohne Kreuzung.
    sv_geoms = [r["g"] for r in segs if r["subtype"] == "road" and r["class"] in ("service", "unknown")]
    sv_tree = STRtree(sv_geoms)

    def ausfahrt(p, r):
        d_kfz = r["g"].distance(p)
        return any(sv_geoms[i].distance(p) + m2d(3) < d_kfz for i in sv_tree.query(p.buffer(d_kfz)))
    stp_ok = []
    for z in stp:
        r = nearest_road(z[0], 15)
        if r is not None and not autobahn(r) and nahe(jct_tree, jct, z[0], 35) and not ausfahrt(z[0], r):
            stp_ok.append(z)
    for (g,) in dedupe(stp_ok, 15):
        add(g, "stop", n=streets_near(g, 20))
    print(f"Stopp (OSM, Stadt): {len(stp)} Knoten, {len(stp_ok)} an Kfz-Kreuzungen")
    for f in city("ampeln"):
        g = shape(f["geometry"])
        ctrl.append(g)
        sig.append(g)
    ctrl_tree = STRtree(ctrl)
    sig_tree = STRtree(sig)

    # Kinder: Schulen (OSM), Kitas (Stadt), Spielplätze (OSM)
    SCH = {"elementary_school", "middle_school", "high_school"}
    sch = []
    for r in load("place", ["taxonomy", "names", "geometry", "confidence"]):
        tx_ = (r["taxonomy"] or {}).get("primary")
        if tx_ in SCH and (r["confidence"] or 0) > 0.6:
            if any(r["g"].distance(s) < m2d(40) for s in sch):
                continue
            sch.append(r["g"])
            add(r["g"], "schule", n=(r["names"] or {}).get("primary"))
    with open(os.path.join(CACHE, "kitas.csv"), encoding="utf-8-sig") as fh:
        for d in csv.DictReader(fh):
            try:
                p = Point(float(d["Geokoordinaten Länge"]), float(d["Geokoordinaten Breite"]))
            except (ValueError, KeyError, TypeError):
                continue
            add(p, "kita", n=d["Name Einrichtung"], art=d["Einrichtungsart"].replace("_", " ").title())
    for r in load("land_use", ["class", "geometry"]):
        if r["class"] == "playground":
            add(r["g"].centroid if r["g"].geom_type != "Point" else r["g"], "spielplatz")

    # OSM-Merkmale, die Overture nicht hat: Kreisverkehre, Vorfahrtstraßen, Schilder
    osm_path = os.path.join(os.path.dirname(__file__), "osm", "osm_muenchen.json")
    prio_lines, kreis_lines = [], []
    if os.path.exists(osm_path):
        with open(osm_path, encoding="utf-8") as fh:
            osm = json.load(fh)
        from shapely.geometry import LineString

        def merge(gs):
            u = shapely.union_all(gs)
            return shapely.ops.linemerge(u) if u.geom_type == "MultiLineString" else u
        pw = collections.defaultdict(list)
        for w in osm["ways"]:
            t = w["t"]
            if len(w["c"]) < 2 or t.get("highway") in ("footway", "cycleway", "path", "service"):
                continue
            g = LineString(w["c"])
            if t.get("junction") in ("roundabout", "circular"):
                continue  # Kreisverkehre: siehe kreisel.py (Stadt + Umland, drei Quellen)
            elif t.get("priority_road") in ("designated", "yes_unposted", "yes"):
                pw[t.get("name") or t.get("ref") or ""].append(g)
            elif any(t.get(k) == "lane" for k in ("busway", "busway:left", "busway:right", "busway:both")) or "lanes:bus" in t or "lanes:psv" in t:
                if g.length > m2d(20):
                    add(g.simplify(m2d(2)), "busspur", n=t.get("name") or streets_near(g.centroid, 15, 1))
        # Kreisel: OSM (Stadt + Umland), Overture-Geometrie, Zeichen 215 (Mapillary, OSM), siehe kreisel.py
        um_path = os.path.join(CACHE, "segment_umland.parquet")
        if os.path.exists(um_path):
            um_geoms = [wkb.loads(r["geometry"]) for r in pq.read_table(um_path, columns=["geometry"]).to_pylist()]
        else:
            um_geoms = road_geoms
        kr_list, mini_list, kr_excl, kr_stat = kreisel_mod.kreisel(osm, mly, um_geoms)
        WHY_KR = {"osm": "Kreisverkehr laut OpenStreetMap.",
                  "osm_circular": "Kreisförmiger Platz laut OpenStreetMap."}

        def kr_name(k, pt):
            return k["n"] or " / ".join(k["a"][:2]) or streets_near(pt, 40, 2) or None

        def kr_why(q):
            if "osm" in q or "osm_circular" in q:
                t = WHY_KR["osm" if "osm" in q else "osm_circular"]
            else:
                t = "Kreisverkehr geschätzt: kreisrunde Fahrbahn auf der Karte (Overture)."
            if q & {"foto", "osm215"}:
                t += " Zeichen 215 " + ("auf Straßenfotos erkannt." if "foto" in q else "in OpenStreetMap eingetragen.")
            return t
        kreis_lines += [e["line"] for e in kr_excl]
        # Runde Plätze ohne Zeichen 215 (kein Kreisverkehr), nur Stadt: Umland-Plätze sind nicht einzeln geprüft
        for k in kreisel_mod.rund_plaetze(kr_excl, um_geoms):
            if "luftbild" in k["qu"]:
                kreis_lines.append(k["line"])
            add(k["line"].simplify(m2d(1.5)), "rundplatz", n=kr_name(k, k["c"]), d=k["d"], qu=",".join(sorted(k["qu"])),
                why="Die Fahrbahn führt im Kreis um eine Mitte, " + ("laut OpenStreetMap" if "osm_circular" in k["qu"] else "laut Luftbild")
                + ". Ein Kreisverkehrsschild (Zeichen 215) wurde auf Straßenfotos nicht gefunden. Ohne dieses Schild ist es kein Kreisverkehr.")
        # Mini-Kreisel in Spielstraßen ohne Zeichen 215: Pflanzinseln an Einmündungen (z. B. Preßburger Straße),
        # kein Mini-Kreisel nach StVO. Bleiben in kreis_lines (dort keine Rechts-vor-links-Schätzung).
        spiel_g = [shape(f["geometry"]) for f in hz if f["properties"]["k"] in ("spiel", "spielf")]
        spiel_t = STRtree(spiel_g) if spiel_g else None
        for k in kr_list:
            kreis_lines.append(k["line"])
            add(k["line"].simplify(m2d(1.5)), "kreisel", n=kr_name(k, k["c"]), d=k["d"],
                qu=",".join(sorted(k["qu"])), why=kr_why(k["qu"]))
        for k in mini_list:
            kreis_lines.append(k["c"])
            ok = bool(k["qu"] & {"foto", "osm215"})
            if not ok and spiel_t is not None and any(spiel_g[i].distance(k["c"]) < m2d(3) for i in spiel_t.query(k["c"].buffer(m2d(3)))):
                kr_stat["mini_in_spielstrasse"] += 1
                continue
            extra = {} if ok else {"nb": 1, "why": "Mini-Kreisel laut OpenStreetMap, nicht bestätigt: Zeichen 215 wurde auf Straßenfotos nicht gefunden."}
            add(k["c"], "minikreisel", n=kr_name(k, k["c"]), qu=",".join(sorted(k["qu"])), **extra)
        print("Kreisel:", dict(kr_stat))
        for nm, gs in pw.items():
            line = merge(gs)
            prio_lines.append(line)
            for g in getattr(line, "geoms", [line]):
                if g.length > m2d(30):
                    add(g.simplify(m2d(2)), "vorfahrt", n=nm or streets_near(g.centroid, 15, 1))
        zebras = [f for f in hz if f["properties"]["k"] == "zebra"]
        ztree = STRtree([shape(f["geometry"]) for f in zebras]) if zebras else None
        osm_zeb = []
        TC = {"bump": "Bodenschwelle", "hump": "Bodenschwelle", "table": "Aufpflasterung", "cushion": "Berliner Kissen",
              "choker": "Fahrbahnverengung", "chicane": "Versatz (Schikane)", "island": "Mittelinsel"}
        for nd in osm["nodes"]:
            t, g = nd["t"], Point(nd["c"])
            ts = t.get("traffic_sign", "")
            if "zebra" in (t.get("crossing"), t.get("crossing_ref"), t.get("crossing:markings")):
                if (ztree is None or not len(ztree.query(g.buffer(m2d(12))))) and nearest_road(g, 10) is not None \
                        and not any(g.distance(o) < m2d(10) for o in osm_zeb):
                    osm_zeb.append(g)
                    add(g, "zebra", n=streets_near(g, 20, 1))
                continue
            if t.get("traffic_calming") in TC:
                add(g, "beruhigung", n=streets_near(g, 20, 1), art=TC[t["traffic_calming"]])
                continue
            if t.get("highway") == "mini_roundabout":
                continue  # siehe kreisel.py
            elif t.get("highway") in ("give_way", "stop") or any(x in ts for x in ("DE:205", "DE:206", "DE:301", "DE:306")):
                ctrl.append(g)
        # Grünpfeil (Zeichen 720): Ampel-Knoten und Schild liegen oft wenige Meter auseinander
        gp = cluster([Point(x["c"]) for x in osm.get("gruen", [])], 20)
        for g in gp:
            add(g, "gruenpfeil", n=streets_near(g, 25, 2))
        # Mehrspurig abbiegen: Punkt 12 m vor dem Kreuzungsende jeder Fahrtrichtung mit Abbiegestreifen.
        # Kreuzungsende = höchstens 10 m neben einem Overture-Knoten mit mindestens 3 Straßenarmen
        # (Ende eines Segments zählt 1 Arm, ein durchgehendes Segment 2). Endet der OSM-Weg mitten
        # auf der Strecke (Spuren ändern sich nur), wird er übersprungen.
        abl = osm.get("abbiegen", [])
        ab_pts = []
        for a in abl:
            e = Point(a["c"][0])
            if not any(jct[i].distance(e) < m2d(10) for i in jct_tree.query(e.buffer(m2d(10)))):
                continue
            tail = LineString(a["c"]) if len(a["c"]) > 1 else Point(a["c"][0])
            g = tail.interpolate(min(m2d(12), tail.length)) if tail.geom_type == "LineString" else tail
            ab_pts.append((g, a["l"]))
        keep = {id(g) for g in cluster([g for g, _ in ab_pts], 10)}
        for g, l in ab_pts:
            if id(g) in keep:
                add(g, "abbiegen", n=streets_near(g, 15, 1), art="Fahrstreifen von links: " + pfeile(l))
        # Bushalte ohne Busbucht: bus_bay=no am Halt selbst, oder Halt höchstens 15 m neben einem
        # Straßenabschnitt mit bus_bay=no (und keinem mit Busbucht). Haltestellen-Knoten und
        # Bahnsteig liegen oft dicht beieinander, daher Zusammenfassen auf 15 m.
        nein = [LineString(w["c"]) for w in osm.get("busbucht", []) if w["v"] == "no" and len(w["c"]) > 1]
        ja = [LineString(w["c"]) for w in osm.get("busbucht", []) if w["v"] != "no" and len(w["c"]) > 1]
        nein_tree, ja_tree = STRtree(nein), STRtree(ja)

        def nah(tree, gs, p):
            return any(gs[i].distance(p) < m2d(15) for i in tree.query(p.buffer(m2d(15))))
        bl = [(Point(x["c"]), x.get("n")) for x in osm.get("busfahrbahn", [])]
        bl += [(p, x.get("n")) for x in osm.get("bushalt", []) for p in [Point(x["c"])] if nah(nein_tree, nein, p) and not nah(ja_tree, ja, p)]
        keep = {id(g) for g in cluster([g for g, _ in bl], 15)}
        for g, nm in bl:
            if id(g) in keep:
                add(g, "busfahrbahn", n=nm or streets_near(g, 20, 1))
        n_osm = collections.Counter(f["properties"]["k"] for f in hz)
        print(f"OSM: {n_osm['gruenpfeil']} Grünpfeile, {n_osm['abbiegen']} Abbiegestellen (aus {len(abl)} Fahrtrichtungen), "
              f"{n_osm['busfahrbahn']} Bushalte auf der Fahrbahn")
        ctrl_tree = STRtree(ctrl)
        print(f"OSM {osm.get('stand')}: {len(kreis_lines)} Kreisel, {len(prio_lines)} Vorfahrt-Züge")
    else:
        print("Hinweis: pipeline/osm/osm_muenchen.json fehlt, Kreisel/Vorfahrt übersprungen")
    def stopp_umland(kand):
        """Stoppschilder außerhalb der Stadt (z = 0) auf dem Overture-Umlandnetz (segment_umland, nur Kfz-Klassen).

        OSM (highway=stop, DE:206): Kfz-Straße ≤ 15 m, keine Autobahn, Kreuzung (≥ 3 Arme) ≤ 35 m. Fotos zusätzlich:
        Blickrichtung passt (richtung.py); Fotos ohne Blickrichtung fallen im Umland weg. Das Umlandnetz hat
        keine Rampen-Kennung, deshalb zählt jede motorway-Straße als Autobahn."""
        um_seg = os.path.join(CACHE, "segment_umland.parquet")
        um_con = os.path.join(CACHE, "connector_umland.parquet")
        if not kand or not (os.path.exists(um_seg) and os.path.exists(um_con)):
            print("Umland-Stopp übersprungen (keine Kandidaten oder kein Umlandnetz)")
            return
        import pyarrow.compute as pc
        rows = pq.read_table(um_seg, columns=["class", "connectors", "geometry"]).to_pylist()
        ug = [wkb.loads(r["geometry"]) for r in rows]
        ucl = [r["class"] for r in rows]
        utree = STRtree(ug)
        uarms = collections.Counter()
        for r in rows:
            for c in r["connectors"] or []:
                uarms[c["connector_id"]] += 1 if c["at"] in (0, 1) else 2
        ct = pq.read_table(um_con, columns=["id", "geometry"])
        ct = ct.filter(pc.is_in(ct["id"], value_set=pa.array([c for c, n in uarms.items() if n >= 3])))
        uj = [wkb.loads(g) for g in ct.column("geometry").to_pylist()]
        ujt = STRtree(uj)
        kein_bw = [i for i, c in enumerate(ucl) if c != "motorway"]
        kg = [ug[i] for i in kein_bw]
        kt = STRtree(kg)
        st = collections.Counter()
        out = []
        for quelle, p, d in kand:
            if bezirk(p) != 0:
                continue
            near = [(ug[i].distance(p), i) for i in utree.query(p.buffer(m2d(15)))]
            near = [x for x in near if x[0] <= m2d(15)]
            if not near or ucl[min(near)[1]] == "motorway":
                st[quelle + "_abseits_oder_autobahn"] += 1
                continue
            if not any(uj[i].distance(p) <= m2d(35) for i in ujt.query(p.buffer(m2d(35)))):
                st[quelle + "_keine_kreuzung"] += 1
                continue
            if quelle == "foto":
                if d is None:
                    st["foto_ohne_richtung"] += 1
                    continue
                e = richtung.pruefe(p, d, kg, kt, uj, ujt)
                if e != "ok":
                    st["foto_" + e] += 1
                    continue
            out.append((p, quelle))
        osm_pts = dedupe([x for x in out if x[1] == "osm"], 15)
        ot = STRtree([x[0] for x in osm_pts]) if osm_pts else None
        foto = [x[0] for x in out if x[1] == "foto"]
        foto = [p for p in cluster(foto, 25)
                if ot is None or not any(osm_pts[i][0].distance(p) < m2d(25) for i in ot.query(p.buffer(m2d(25))))]
        for p, _ in osm_pts:
            add(p, "stop", _umland=True)
        for p in foto:
            add(p, "stop", _umland=True, q="foto")
        print(f"Umland-Stopp: {len(osm_pts)} aus OSM, {len(foto)} von Fotos; verworfen {dict(st)}")

    # Verkehrszeichen von Mapillary
    mly_ctrl, z102, mly_jct, stop_umland = [], [], set(), []
    if mly is not None:
        by = collections.defaultdict(list)
        for sg in mly["signs"]:
            by[sg["v"]].append(Point(sg["c"]))

        def frei(pts, kats, r):
            """Fasst Schilder in r Metern zusammen und lässt Stellen weg, die es schon gibt."""
            old = [shape(f["geometry"]) for f in hz if f["properties"]["k"] in kats]
            tree = STRtree(old) if old else None
            return [p for p in cluster(pts, r)
                    if tree is None or not any(old[i].distance(p) < m2d(r) for i in tree.query(p.buffer(m2d(r))))]
        neu = collections.Counter()
        # Stopp (Fotos): an einer Kfz-Kreuzung (an_kreuzung) und, wenn Mapillary die Blickrichtung kennt, längs zu
        # einer Kfz-Straße mit der Kreuzung in Fahrtrichtung voraus (richtung.py). Außerhalb der Stadt: siehe unten.
        stop_ok = []
        for sg in mly["signs"]:
            if sg["v"] != "stop":
                continue
            p = Point(sg["c"])
            if bezirk(p) == 0:
                stop_umland.append(("foto", p, sg.get("d")))
                continue
            if not an_kreuzung(p):
                neu["stop_verworfen"] += 1
                continue
            if sg.get("d") is not None:
                e = richtung.pruefe(p, sg["d"], road_geoms, road_tree, jct, jct_tree)
                if e != "ok":
                    neu["stop_" + e] += 1
                    continue
                neu["stop_richtung_ok"] += 1
            stop_ok.append(p)
        for p in frei(stop_ok, ("stop",), 25):
            add(p, "stop", n=streets_near(p, 25), q="foto"); neu["stop"] += 1
        stop_umland += [("foto", Point(sg["c"]), sg.get("d")) for sg in mly.get("umland", []) if sg["v"] == "stop"]
        for p in frei(by["vorfahrt_achten"], ("vfa",), 20):
            if an_kreuzung(p):
                add(p, "vfa", n=streets_near(p, 25)); neu["vfa"] += 1
            else:
                neu["vfa_verworfen"] += 1
        # Vorfahrtstraße (306): Kfz-Straße ≤ 15 m, keine Autobahn-Fahrbahn, Kreuzung ≤ 50 m (das Schild steht vor
        # oder nach Kreuzungen); nicht an einer Wohnstraße in einer Tempo-30-Zone (dort gibt es keine
        # Vorfahrtstraßen, § 45 Abs. 1c StVO; das Schild gehört dann zur Hauptstraße am Zonenrand)
        t30p = shapely.prepared.prep(t30)
        vfs_ok = []
        for p in by["vorfahrtstrasse"]:
            r = nearest_road(p, 15)
            if r is None or autobahn(r) or not nahe(jct_tree, jct, p, 50):
                neu["vfs_verworfen"] += 1
            elif r["class"] in ("residential", "living_street") and t30p.contains(p):
                neu["vfs_t30zone"] += 1
            else:
                vfs_ok.append(p)
        for p in frei(vfs_ok, ("vfs",), 30):
            add(p, "vfs", n=streets_near(p, 25, 1)); neu["vfs"] += 1
        for p in frei(by["kinder"] + by["schule"], ("kinderschild",), 30):
            add(p, "kinderschild", n=streets_near(p, 25, 1)); neu["kinderschild"] += 1
        # Engstelle (120/121/208): Kfz-Straße ≤ 15 m, keine Autobahn-Fahrbahn. Viele Engstellen-Schilder stehen nur
        # an Baustellen: zuletzt vor 2023 gesehen, obwohl in 50 m andere Schilder seit 2025 auf Fotos sind -> weg.
        alle = [sg for sg in mly["signs"] if sg.get("s")]
        alle_tree = STRtree([Point(sg["c"]) for sg in alle])

        def verschwunden(sg):
            if sg.get("s", "9999") >= "2023-01":
                return False
            p = Point(sg["c"])
            return any(alle[i].get("s", "") >= "2025-01" and Point(alle[i]["c"]).distance(p) < m2d(50)
                       for i in alle_tree.query(p.buffer(m2d(50))))
        eng_ok = []
        for sg in mly["signs"]:
            if sg["v"] not in ("engstelle", "gegenverkehr_vorrang"):
                continue
            p = Point(sg["c"])
            r = nearest_road(p, 15)
            if r is None or autobahn(r):
                neu["engstelle_abseits"] += 1
            elif verschwunden(sg):
                neu["engstelle_verschwunden"] += 1
            else:
                eng_ok.append(p)
        for p in frei(eng_ok, ("engstelle", "beruhigung"), 25):
            add(p, "engstelle", n=streets_near(p, 25, 1)); neu["engstelle"] += 1
        mly_ctrl = by["stop"] + by["vorfahrt_achten"] + by["vorfahrtstrasse"]
        z102 = by["kreuzung_rechts_vor_links"]
        # Schilder, die einer Kreuzung die Rechts-vor-links-Regel nehmen, mit Suchradius (m). Ein Schild zählt
        # für die Kreuzung, die ihm am nächsten liegt (Mapillary-Positionen sind ungenau).
        for v, rad in (("stop", 35), ("vorfahrt_achten", 35), ("vorfahrtstrasse", 35), ("kreisverkehr", 40),
                       ("vorfahrt_einmal", 60), ("spielstrasse", 25), ("ende_spielstrasse", 25)):
            for p in by[v]:
                for i in jct_tree.query_nearest(p, max_distance=m2d(rad)):
                    mly_jct.add(int(i))
        print(f"Mapillary {mly.get('stand')}: {dict(neu)}")
    if osm_path and os.path.exists(osm_path):
        stop_umland = [("osm", Point(c), None) for c in osm.get("stop_umland", [])] + stop_umland
    stopp_umland(stop_umland)
    mly_tree = STRtree(mly_ctrl) if mly_ctrl else None

    # Takt aus dem MVV-Fahrplan (GTFS, CC BY 4.0): Abfahrten je Stunde an Bus- und Tram-Halten
    takt_path = os.path.join(os.path.dirname(__file__), "gtfs", "takt_muenchen.json")
    if os.path.exists(takt_path):
        with open(takt_path, encoding="utf-8") as fh:
            takt = json.load(fh)
        treffer = collections.Counter()
        for mode, kat in (("bus", "bus"), ("tram", "tramhalt")):
            rows = takt[mode]
            pts = [Point(r[0], r[1]) for r in rows]
            if not pts:
                continue
            tree = STRtree(pts)
            for f in hz:
                if f["properties"]["k"] != kat:
                    continue
                p = shape(f["geometry"])
                near = [i for i in tree.query(p.buffer(m2d(40))) if pts[i].distance(p) <= m2d(40)]
                if not near:
                    continue
                # nächster Haltepunkt (Steig) in 40 m: Takt und Linien dieser Richtung
                i = min(near, key=lambda i: pts[i].distance(p))
                f["properties"]["tph"] = rows[i][2]
                if rows[i][3]:
                    f["properties"]["lin"] = rows[i][3]
                treffer[kat] += 1
        print(f"MVV-Takt {takt.get('werktag')} (Feed {takt.get('feed_version')}): {dict(treffer)} Halte zugeordnet")
    else:
        print("Hinweis: pipeline/gtfs/takt_muenchen.json fehlt, Takt übersprungen")

    excl = prio_lines + kreis_lines
    excl_tree = STRtree(excl) if excl else None

    # Rechts vor links (Schätzung)
    bar = [r["g"] for r in infra if r["class"] in ("gate", "lift_gate", "bollard", "block")]
    bar_tree = STRtree(bar)
    vb_rand = [g.boundary for g in getattr(vb, "geoms", [vb])]
    vb_tree = STRtree(vb_rand)

    def gesperrt(r):
        """Straße für Kfz gesperrt oder privat (Overture access_restrictions); Anlieger frei zählt als offen."""
        zu = False
        for a in r.get("access_restrictions") or []:
            w = a.get("when") or {}
            if w.get("heading") or w.get("during"):
                continue
            md = set(w.get("mode") or [])
            if a["access_type"] == "denied" and not w.get("using") and (not md or md & {"motor_vehicle", "vehicle", "car"}):
                zu = True
            if a["access_type"] in ("allowed", "designated") and "as_private" in (w.get("recognized") or []):
                zu = True
            if a["access_type"] in ("allowed", "designated") and md & {"motor_vehicle", "vehicle", "car"} and not w.get("recognized"):
                return False
        return zu

    def offener_arm(r, p):
        """Arm einer Kreuzung, auf dem Autos tatsächlich fahren können."""
        if gesperrt(r):
            return False
        # Poller, Schranke oder Tor auf dem Arm in 15 m: Arm für Autos gesperrt
        if any(bar[i].distance(r["g"]) < m2d(1) and bar[i].distance(p) < m2d(15) for i in bar_tree.query(p.buffer(m2d(15)))):
            return False
        # namenloser Stummel bis 30 m, der im Nichts endet: Zufahrt, keine Straße
        if name(r) is None and r["g"].length < m2d(30):
            ends = [c["connector_id"] for c in r["connectors"] or [] if c["at"] in (0, 1)]
            if any(arms[e] == 1 for e in ends):
                return False
        return True

    rvl_stat = collections.Counter()
    deg = collections.defaultdict(list)
    for r in roads:
        if r["f"] & {"is_tunnel", "is_bridge", "is_link"}:
            continue
        for c in r["connectors"] or []:
            deg[c["connector_id"]].append(r)
    z102_tree = STRtree(z102) if z102 else None
    rvl = []
    for cid, rs in deg.items():
        if len(rs) < 3 or cid not in con or not all(r["class"] in ("residential", "unclassified") for r in rs):
            continue
        p = con[cid]
        if nahe(sig_tree, sig, p, 25):
            rvl_stat["ampel"] += 1
            continue  # Ampel an der Kreuzung (auch Fußgängerampel im Kreuzungsbereich)
        if any(ctrl[i].distance(p) < m2d(18) for i in ctrl_tree.query(p.buffer(m2d(18)))):
            rvl_stat["schild_osm"] += 1
            continue
        if nahe(mly_tree, mly_ctrl, p, 22) or jct_index.get(cid) in mly_jct:
            rvl_stat["schild_foto"] += 1
            continue  # Stopp-, Vorfahrt-, Kreisverkehr- oder Spielstraßen-Schild auf Fotos erkannt
        if excl_tree is not None and any(excl[i].distance(p) < m2d(8) for i in excl_tree.query(p.buffer(m2d(8)))):
            rvl_stat["vorfahrtstr_kreisel"] += 1
            continue  # an einer Vorfahrtstraße oder im Kreisel gilt nicht rechts vor links
        if nahe(vb_tree, vb_rand, p, 8):
            rvl_stat["spielstr_rand"] += 1
            continue  # Ausfahrt aus verkehrsberuhigtem Bereich: § 10 StVO, nicht rechts vor links
        if sum(offener_arm(r, p) for r in rs) < 3:
            rvl_stat["arm_gesperrt"] += 1
            continue  # ein Arm ist privat, gesperrt, mit Poller/Schranke oder nur eine Zufahrt
        names = []
        for r in rs:
            n = name(r)
            if n and n not in names:
                names.append(n)
        # Zeichen 102 „Kreuzung oder Einmündung mit Vorfahrt von rechts“ 10–120 m vor der Kreuzung bestätigt die Schätzung
        b = 1 if z102_tree is not None and any(m2d(10) <= z102[i].distance(p) <= m2d(120) for i in z102_tree.query(p.buffer(m2d(120)))) else None
        rvl.append((p, " / ".join(names[:3]), b))
    # versetzte Kreuzungen und doppelt erfasste Knoten: eine Stelle je 15 m, bestätigte zuerst
    rvl.sort(key=lambda x: -(x[2] or 0))
    kept = dedupe(rvl, 15)
    rvl_stat["doppelt"] = len(rvl) - len(kept)
    for p, n, b in kept:
        add(p, "rvl", n=n, b=b)
    print("Rechts vor links verworfen:", dict(rvl_stat))

    # Baustellen der Stadt (aktuell und in den nächsten 4 Wochen)
    def d(s):
        try:
            return dt.datetime.strptime(s.strip()[:10], "%d.%m.%Y").date()
        except (TypeError, ValueError, AttributeError):
            return None
    for f in city("baustellen"):
        p = f["properties"]
        if p.get("art") != "Baumaßnahme" or not f.get("geometry"):
            continue
        a, b = d(p.get("beginn_datum_kombiniert")), d(p.get("ende_datum_kombiniert"))
        if b and b < today:
            continue
        g = shape(f["geometry"]).simplify(m2d(2))
        if g.is_empty:
            continue
        add(g, "bau", n=p.get("strasse_hausnr"), s=a.isoformat() if a else None, e=b.isoformat() if b else None,
            why=(p.get("beschreibung") or "")[:400], bt=(p.get("beeintraechtigung") or "")[:200])
    with open(os.path.join(CACHE, "autobahn_roadworks.json"), encoding="utf-8") as fh:
        for r in json.load(fh):
            try:
                g = shape(json.loads(r["geometry"].replace("'", '"'))) if isinstance(r["geometry"], str) else shape(r["geometry"])
            except Exception:
                continue
            x0, y0, x1, y1 = g.bounds
            if x1 < BBOX[0] or x0 > BBOX[2] or y1 < BBOX[1] or y0 > BBOX[3]:
                continue
            desc = r.get("description")
            if isinstance(desc, str):
                desc = desc.strip("[]").replace("', '", " ").replace("'", "")
            add(g.simplify(m2d(5)), "abau", n=r.get("title"), why=(desc or "")[:400], sub=r.get("subtitle"))

    # Belegte Stellen aus der Recherche
    byname = collections.defaultdict(list)
    for r in segs:
        if r["subtype"] == "road" and r["class"] not in ("footway", "path", "steps", "cycleway", "track", "bridleway"):
            n = name(r)
            if n:
                byname[norm(n)].append(r["g"])

    def locate(a, b):
        A = byname.get(norm(a))
        if not A:
            return None
        if not b:
            return shapely.union_all(A).centroid
        B = byname.get(norm(b))
        if not B:
            return None
        UA, UB = shapely.union_all(A), shapely.union_all(B)
        if UA.distance(UB) > m2d(300):
            return None
        pa, pb = shapely.ops.nearest_points(UA, UB)
        return Point((pa.x + pb.x) / 2, (pa.y + pb.y) / 2)

    with open(os.path.join(os.path.dirname(__file__), "curated.json"), encoding="utf-8") as fh:
        cur = json.load(fh)
    missing = []
    for c in cur:
        p = Point(c["lon"], c["lat"]) if "lon" in c else locate(c["a"], c.get("b"))
        if p is None:
            missing.append(c["t"])
            continue
        add(p, c.get("cat", "beleg"), n=c["t"], tip=c["tip"], src=c["src"], why=c.get("why", ""), ev=c.get("ev", "belegt"))
    print("Nicht verortet:", missing)

    # Unfallschwerpunkte (berechnet): Häufungen von Unfällen mit Verletzten im Umkreis von 40 m
    with open(os.path.join(CACHE, "unfaelle.json"), encoding="utf-8") as fh:
        U = json.load(fh)
    ci = {c: i for i, c in enumerate(U["cols"])}
    urows = U["rows"]
    cell = 25
    grid = collections.defaultdict(list)
    for i, r in enumerate(urows):
        grid[(int(r[0] / (cell * MX)), int(r[1] / (cell * MY)))].append(i)
    used = set()
    UTYPN = {1: "Fahrunfall", 2: "Abbiegen", 3: "Einbiegen / Kreuzen", 4: "Fußgänger quert", 5: "Ruhender Verkehr", 6: "Längsverkehr", 7: "Sonstiges"}
    order = sorted(grid, key=lambda k: -sum(len(grid.get((k[0] + a, k[1] + b), ())) for a in (-1, 0, 1) for b in (-1, 0, 1)))
    jahre = sorted({r[ci["jahr"]] for r in urows})
    hot = 0
    for k in order:
        cand = [i for a in (-2, -1, 0, 1, 2) for b in (-2, -1, 0, 1, 2) for i in grid.get((k[0] + a, k[1] + b), ()) if i not in used]
        if len(cand) < 15:
            continue
        cx = sum(urows[i][0] for i in cand) / len(cand)
        cy = sum(urows[i][1] for i in cand) / len(cand)
        near = [i for i in cand if math.hypot((urows[i][0] - cx) / MX, (urows[i][1] - cy) / MY) <= 40]
        if len(near) < 15:
            continue
        used.update(near)
        typs = collections.Counter(urows[i][ci["typ"]] for i in near)
        top, topn = typs.most_common(1)[0]
        schwer = sum(1 for i in near if urows[i][ci["kategorie"]] in (1, 2))
        rad = sum(1 for i in near if urows[i][ci["rad"]])
        fuss = sum(1 for i in near if urows[i][ci["fuss"]])
        pt = Point(sum(urows[i][0] for i in near) / len(near), sum(urows[i][1] for i in near) / len(near))
        why = (f"{len(near)} Unfälle mit Verletzten {jahre[0]}–{jahre[-1]} im Umkreis von 40 m, davon {schwer} mit Schwerverletzten oder Toten. "
               f"Häufigster Unfalltyp: {UTYPN.get(top, 'Sonstiges')} ({topn}). Beteiligt: {rad}× Rad, {fuss}× Fußgänger.")
        add(pt, "uschwer", n=streets_near(pt, 30), u=len(near), us=schwer, ut=top, why=why)
        hot += 1
    print("Unfallschwerpunkte:", hot)

    # ---------- Ausgabe ----------
    with open(os.path.join(CACHE, "ferien.json"), encoding="utf-8") as fh:
        ferien = [[x["startDate"], x["endDate"], x["name"][0]["text"]] for x in json.load(fh)]
    counts = collections.Counter(f["properties"]["k"] for f in hz)
    counts["einbahn"] = sum(1 for f in roadf if f["properties"].get("o"))
    counts["rvl_bestaetigt"] = sum(1 for f in hz if f["properties"]["k"] == "rvl" and f["properties"].get("b"))
    counts["tempo_foto"] = tempo_stat["nachher"] - tempo_stat["vorher"]
    tempo = {k: round(100 * tempo_stat[k] / tempo_stat["n"], 1) for k in ("vorher", "nachher")}
    print(f"Straßen mit Tempo: vorher {tempo['vorher']} %, nachher {tempo['nachher']} % "
          f"(+{counts['tempo_foto']} Segmente aus Schildern)")
    print("Rechts vor links durch Zeichen 102 bestätigt:", counts["rvl_bestaetigt"], "von", counts["rvl"])
    meta = {
        "erstellt": dt.datetime.now(dt.timezone.utc).isoformat(timespec="minutes"),
        "overture": open(os.path.join(CACHE, "overture_release.txt")).read().strip(),
        "ferien": ferien,
        "bezirke": sorted([[int(n), nm, [round(v, 4) for v in g.bounds]] for n, nm, g in bez]),
        "anzahl": counts,
        "tempo_anteil": tempo,  # Anteil Straßensegmente mit Tempo in %, vor/nach Ergänzung aus Schildern
        "takt": collections.Counter(f["properties"]["k"] for f in hz if "tph" in f["properties"]),
    }
    files = write_split(OUT, roadf, base, hz, meta)
    with open(os.path.join(CACHE, "unfaelle.json"), encoding="utf-8") as src, open(os.path.join(OUT, "unfaelle.json"), "w", encoding="utf-8") as dst:
        dst.write(src.read())
    for fn in files + ["unfaelle.json"]:
        print(fn, os.path.getsize(os.path.join(OUT, fn)) // 1024, "KB")
    print(dict(counts))


# Straßenklassen (CODE), die erst nach dem ersten Kartenbild geladen werden: Wohnstraßen und verkehrsberuhigte Bereiche
WOHN = {CODE["residential"], CODE["living_street"]}


def write_split(out, roadf, base, hz, meta):
    """Schreibt die Datendateien so aufgeteilt, dass die App nur lädt, was sie gerade braucht.

    - meta.json: wie bisher, dazu je Kategorie die Anzahl je Stadtbezirk (für Chips und „Alle Themen“)
    - base.json: Grundkarte; roads.json: Hauptstraßen (erstes Kartenbild); roads_wohn.json: Wohnstraßen
    - hz/<kategorie>.json: Gefahrstellen je Kategorie, erst beim Einschalten eines Themas geladen
    - suche.json: Namen der Gefahrstellen je Kategorie für die Suche (lädt erst beim Tippen)
    Gibt die geschriebenen Dateien (relativ zu out) zurück.
    """
    def dump(fn, obj):
        os.makedirs(os.path.dirname(os.path.join(out, fn)), exist_ok=True)
        with open(os.path.join(out, fn), "w", encoding="utf-8") as fh:
            json.dump(obj, fh, separators=(",", ":"), ensure_ascii=False)
        return fn

    fc = lambda fs, **extra: {"type": "FeatureCollection", **extra, "features": fs}
    bykat = collections.defaultdict(list)
    for f in hz:
        bykat[f["properties"]["k"]].append(f)
    hzdir = os.path.join(out, "hz")
    if os.path.isdir(hzdir):  # Kategorien, die es nicht mehr gibt, sollen nicht liegen bleiben
        for fn in os.listdir(hzdir):
            if fn.endswith(".json"):
                os.remove(os.path.join(hzdir, fn))
    if os.path.exists(os.path.join(out, "hazards.json")):
        os.remove(os.path.join(out, "hazards.json"))
    meta = dict(meta)
    meta["teile"] = sorted(bykat)
    meta["anzahl_bezirk"] = {k: dict(sorted(collections.Counter(str(f["properties"].get("z", 0)) for f in fs).items(), key=lambda x: int(x[0])))
                             for k, fs in sorted(bykat.items())}
    suche = {}
    for k, fs in sorted(bykat.items()):
        names = {}
        for f in fs:
            n = f["properties"].get("n")
            if n:
                e = names.setdefault(n, [n, 0, 1 if "Line" in f["geometry"]["type"] else 0])
                e[1] += 1
        suche[k] = [e if e[2] else e[:2] for e in names.values()]
    files = [dump("meta.json", meta), dump("base.json", fc(base)),
             dump("roads.json", fc([f for f in roadf if f["properties"]["c"] not in WOHN])),
             dump("roads_wohn.json", fc([f for f in roadf if f["properties"]["c"] in WOHN])),
             dump("suche.json", suche)]
    files += [dump(f"hz/{k}.json", fc(fs, erstellt=meta["erstellt"])) for k, fs in sorted(bykat.items())]
    return files


if __name__ == "__main__":
    main()
