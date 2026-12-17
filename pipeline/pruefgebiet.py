"""Prüfgebiet: Welche Straßen schafft eine Prüfungsfahrt ab der Prüfstelle, hin und zurück?

Modell (bewusst einfach und offen gelegt):
- Fahrzeit der Prüfung: mindestens 30 Minuten (FeV Anlage 7, Klasse B), in der Praxis eher 45.
  Weil die Fahrt an der Prüfstelle endet, reicht sie höchstens halb so weit: 15 bzw. 22,5 Minuten Hinweg.
- Straßennetz: Overture-Segmente (Autos), Knoten = Connectoren, Einbahnstraßen beachtet.
- Tempo je Straßenart als typischer Tagesschnitt in München mit Verkehr (nicht das Tempolimit),
  höchstens 85 % des Limits. Jede Ampel kostet im Schnitt 12 Sekunden.
Ergebnis: web/data/pruefgebiet.json (Übersicht), web/data/pg/<id>.json je TÜV-Stelle (Straßen je 3-Minuten-Stufe
bis 30 Minuten + Grenzen) und web/data/pg/fahrschulen.json (Grenzen ab jeder Fahrschule).
Straßennetz: segment_umland.parquet (rund 40 km um die Stadt, BBOX_UMLAND), sonst nur das Stadtnetz.
Das Netz ist so groß, dass keine Grenze und keine Zeitstufe an seinen Rand stößt (wird geprüft und ausgegeben).
Alles ist eine Schätzung und wird in der App so gekennzeichnet.
"""
import collections
import heapq
import json
import os

import pyarrow.parquet as pq
import shapely
import shapely.affinity
import shapely.ops
from shapely import wkb
from shapely.geometry import Point, shape
from shapely.strtree import STRtree

from config import BBOX_UMLAND
from build import BBOX, CACHE, OUT, MX, MY, feat, m2d, maxspeed, oneway

# TÜV-SÜD-Stellen in und um München. "b" sagt, wie gut belegt ist, dass dort praktische Prüfungen starten.
# In Bayern nimmt nur TÜV SÜD (Technische Prüfstelle) Fahrprüfungen ab. Laut Fahrschulen startet die erste Prüfung
# des Tages an einer TÜV-Stelle, die folgenden oft an der Fahrschule. Deshalb rechnen wir auch ab jeder Fahrschule.
STARTS = [
    {"id": "ruedesheimer", "n": "TÜV SÜD Fahrerlaubniszentrale, Rüdesheimer Str. 7", "c": [11.523015, 48.132296], "b": 2,
     "bt": "Treffpunkt von Fahrlehrern, Schülern und Prüfern (Presse 2015, keine neuere Quelle)",
     "src": "https://www.autohaus.de/nachrichten/schadenbusiness/standort-bekenntnis-tuev-sued-errichtet-in-muenchen-drei-neue-pruefstellen-2775225"},
    {"id": "unterhaching", "n": "TÜV SÜD Service-Center Unterhaching, Grünwalder Weg 38", "c": [11.6112, 48.0575], "b": 2,
     "bt": "Eine Münchner Fahrschule: erste Prüfung des Tages startet hier (Lage ungefähr)",
     "src": "https://www.fahrschule-schwaegerl.de/pruefung"},
    {"id": "garching", "n": "TÜV SÜD Service-Center Garching, Schleißheimer Str. 126a", "c": [11.6044, 48.2498], "b": 1,
     "bt": "Von einer Fahrschule als TÜV-Stelle genannt", "src": ""},
    {"id": "ost", "n": "TÜV SÜD Service-Center München Ost, Wasserburger Landstr. 56", "c": [11.67852, 48.1189], "b": 1,
     "bt": "Eine Fahrschule nennt den „Prüfort München Ost“, Adresse vermutet", "src": ""},
    {"id": "west", "n": "TÜV SÜD Service-Center München West, Bodenseestr. 141", "c": [11.43566, 48.14414], "b": 0,
     "bt": "Service-Center, Fahrprüfungen dort nicht belegt", "src": ""},
    {"id": "nord", "n": "TÜV SÜD Service-Center München Nord, Moosacher Str. 36a", "c": [11.55577, 48.18681], "b": 0,
     "bt": "Service-Center, Fahrprüfungen dort nicht belegt", "src": ""},
    {"id": "perlach", "n": "TÜV SÜD Service-Center Perlach, Ottobrunner Str. 116", "c": [11.62496, 48.10272], "b": 0,
     "bt": "Service-Center, Fahrprüfungen dort nicht belegt", "src": ""},
]
# typisches Tempo in km/h am Tag, mit Verkehr und Abbiegen
KMH = {"motorway": 75, "trunk": 45, "primary": 30, "secondary": 27, "tertiary": 24,
       "unclassified": 22, "residential": 18, "living_street": 7}
SIGNAL_S = 12
STUFE = 3  # Minuten je Farbstufe
GRENZEN = [15, 22.5]  # Minuten Hinweg (30 bzw. 45 Minuten Fahrt)
MAXMIN = 30  # zwei Stufen über die 45-Minuten-Grenze hinaus (24–27 und 27–30), damit „24+“ in der Karte auftaucht
VEREINFACHT_M = 6  # Straßenlinien vereinfachen (Meter)
# Stufen ab der 45-Minuten-Grenze zeigen nur Hauptstraßen, sonst wird die Datei zu groß (Wohnstraßen sind dort viele)
NUR_HAUPT_AB = 24
HAUPT = {"motorway", "trunk", "primary", "secondary", "tertiary"}


def meters(g):
    return shapely.affinity.scale(g, 1 / MX, 1 / MY, origin=(0, 0)).length


def load_graph(mit_klasse=False):
    """Straßengraph. pieces: (von, nach, Geometrie, Sekunden), mit_klasse=True hängt die Straßenart an."""
    suf = "_umland" if os.path.exists(os.path.join(CACHE, "segment_umland.parquet")) else ""
    box = BBOX_UMLAND if suf else BBOX
    segs = pq.read_table(os.path.join(CACHE, f"segment{suf}.parquet"),
                         columns=["subtype", "class", "connectors", "speed_limits", "access_restrictions", "geometry"]).to_pylist()
    con = {r["id"]: wkb.loads(r["geometry"]) for r in pq.read_table(os.path.join(CACHE, f"connector{suf}.parquet"), columns=["id", "geometry"]).to_pylist()}
    with open(os.path.join(CACHE, "city_ampeln.json"), encoding="utf-8") as fh:
        amp = [shape(f["geometry"]) for f in json.load(fh)["features"]]
    amp_tree = STRtree(amp)
    adj = collections.defaultdict(list)
    pieces = []
    for r in segs:
        if r["subtype"] != "road" or r["class"] not in KMH:
            continue
        g = wkb.loads(r["geometry"])
        cs = sorted(r["connectors"] or [], key=lambda c: c["at"])
        v = KMH[r["class"]]
        ms = maxspeed(r)
        if ms:
            v = min(v, ms * 0.85)
        ow = oneway(r)
        for c1, c2 in zip(cs, cs[1:]):
            if c2["at"] <= c1["at"]:
                continue
            part = shapely.ops.substring(g, c1["at"], c2["at"], normalized=True)
            sec = meters(part) / (v / 3.6)
            i = len(pieces)
            pieces.append((c1["connector_id"], c2["connector_id"], part, sec) + ((r["class"],) if mit_klasse else ()))
            if ow >= 0:
                adj[c1["connector_id"]].append((c2["connector_id"], sec))
            if ow <= 0:
                adj[c2["connector_id"]].append((c1["connector_id"], sec))
    nodes = [n for n in adj if n in con]
    sig = {n for n in nodes if any(amp[i].distance(con[n]) < m2d(20) for i in amp_tree.query(con[n].buffer(m2d(20))))}
    print(f"Graph{suf}: {len(nodes)} Knoten, {len(pieces)} Kanten, {len(sig)} mit Ampel", flush=True)
    return adj, pieces, con, nodes, sig, box


def dijkstra(adj, sig, s, lim):
    t = {s: 0.0}
    h = [(0.0, s)]
    while h:
        d, u = heapq.heappop(h)
        if d > t[u] or d > lim:
            continue
        for w, sec in adj[u]:
            nd = d + sec + (SIGNAL_S if w in sig else 0)
            if nd < t.get(w, 1e18):
                t[w] = nd
                heapq.heappush(h, (nd, w))
    return t


def outline(gs, box, p0):
    """Fläche um die erreichbaren Straßen, ohne Löcher. None, wenn nichts übrig bleibt."""
    area = shapely.union_all([x.buffer(m2d(120), quad_segs=2) for x in gs]).buffer(-m2d(60)).simplify(m2d(40))
    polys = [p for p in getattr(area, "geoms", [area]) if p.geom_type == "Polygon" and not p.is_empty]
    big = [p for p in polys if p.area > m2d(300) ** 2] or sorted(polys, key=lambda p: p.area)[-1:]
    if not big:
        return None, None, None
    area = shapely.MultiPolygon([shapely.Polygon(p.exterior) for p in big]) if len(big) > 1 else shapely.Polygon(big[0].exterior)
    km = max(meters(shapely.LineString([p0, Point(c)])) for c in shapely.get_coordinates(area)) / 1000
    return area, round(km, 1), am_rand(area, box)


def am_rand(g, box):
    """True, wenn die Geometrie bis auf 500 m an den Rand des Straßennetzes reicht (dann ist sie abgeschnitten)."""
    x0, y0, x1, y1 = g.bounds
    return min(x0 - box[0], y0 - box[1], box[2] - x1, box[3] - y1) < m2d(500)


def fahrschulen():
    t = pq.read_table(os.path.join(CACHE, "place.parquet"), columns=["names", "taxonomy", "operating_status", "addresses", "geometry"]).to_pylist()
    out, seen = [], []
    for r in t:
        if (r["taxonomy"] or {}).get("primary") != "driving_school" or r["operating_status"] not in (None, "open"):
            continue
        g = wkb.loads(r["geometry"])
        if not (BBOX[0] <= g.x <= BBOX[2] and BBOX[1] <= g.y <= BBOX[3]) or any(g.distance(o) < m2d(30) for o in seen):
            continue
        seen.append(g)
        a = (r["addresses"] or [{}])[0] or {}
        out.append({"n": (r["names"] or {}).get("primary") or "Fahrschule", "a": a.get("freeform") or "", "c": [round(g.x, 5), round(g.y, 5)]})
    return sorted(out, key=lambda f: f["n"].lower())


def main():
    adj, pieces, con, nodes, sig, box = load_graph(mit_klasse=True)
    node_tree = STRtree([con[n] for n in nodes])
    lim = MAXMIN * 60
    os.makedirs(os.path.join(OUT, "pg"), exist_ok=True)
    idx = {"modell": {"kmh": KMH, "ampel_s": SIGNAL_S, "grenzen_min": GRENZEN, "stufe_min": STUFE, "max_min": MAXMIN, "netz": list(box),
                      "quelle_dauer": "FeV Anlage 7: Klasse B mindestens 55 Minuten Prüfung, davon mindestens 30 Minuten Fahrzeit"},
           "starts": [], "fahrschulen": []}
    for st in STARTS:
        p0 = Point(st["c"])
        t = dijkstra(adj, sig, nodes[node_tree.nearest(p0)], lim)
        bins = collections.defaultdict(list)
        reach = {g: [] for g in GRENZEN}
        for a, b, geom, sec, cls in pieces:
            ts = [x for x in (t.get(a), t.get(b)) if x is not None]
            if not ts:
                continue
            tm = min(ts) + sec / 2
            if tm > lim:
                continue
            k = int(tm // (STUFE * 60))
            if k * STUFE < NUR_HAUPT_AB or cls in HAUPT:
                bins[k].append(geom)
            for g in GRENZEN:
                if tm <= g * 60:
                    reach[g].append(geom)
        feats = []
        for k, gs in sorted(bins.items()):
            u = shapely.ops.linemerge(shapely.union_all(gs)) if len(gs) > 1 else gs[0]
            feats.append(feat(u.simplify(m2d(VEREINFACHT_M)), k="zeit", m=k * STUFE))
            if am_rand(u, box):
                print(f"{st['id']}: Stufe {k * STUFE} Min stößt an den Netzrand", flush=True)
        info = {k: v for k, v in st.items()}
        for g, gs in reach.items():
            area, km, rand = outline(gs, box, p0) if gs else (None, None, None)
            if area is None:
                continue
            feats.append(feat(area, k="grenze", m=g, km=km, rand=1 if rand else None))
            info[f"km{g}"] = km
            print(f"{st['id']}: {g} Min → bis {km} km Luftlinie{' (Netzrand)' if rand else ''}", flush=True)
        with open(os.path.join(OUT, "pg", st["id"] + ".json"), "w", encoding="utf-8") as fh:
            json.dump({"type": "FeatureCollection", "features": feats}, fh, separators=(",", ":"), ensure_ascii=False)
        idx["starts"].append(info)
    # Fahrschulen: nur die beiden Grenzen, aus den erreichbaren Knoten (schneller als über die Straßen)
    fs_feats = []
    for i, f in enumerate(fahrschulen()):
        p0 = Point(f["c"])
        t = dijkstra(adj, sig, nodes[node_tree.nearest(p0)], GRENZEN[-1] * 60)
        f["i"] = i
        for g in GRENZEN:
            pts = shapely.MultiPoint([con[n] for n, x in t.items() if x <= g * 60 and n in con])
            if len(pts.geoms) < 10:
                continue
            hull = shapely.concave_hull(pts, ratio=0.04).buffer(m2d(80)).simplify(m2d(60))
            if hull.geom_type == "Polygon":
                fs_feats.append(feat(hull, k="grenze", m=g, i=i, rand=1 if am_rand(hull, box) else None))
                if am_rand(hull, box):
                    print(f"Fahrschule {f['n']}: {g} Min stößt an den Netzrand", flush=True)
        idx["fahrschulen"].append(f)
    with open(os.path.join(OUT, "pg", "fahrschulen.json"), "w", encoding="utf-8") as fh:
        json.dump({"type": "FeatureCollection", "features": fs_feats}, fh, separators=(",", ":"), ensure_ascii=False)
    with open(os.path.join(OUT, "pruefgebiet.json"), "w", encoding="utf-8") as fh:
        json.dump(idx, fh, separators=(",", ":"), ensure_ascii=False)
    sizes = {n: os.path.getsize(os.path.join(OUT, "pg", n)) // 1024 for n in os.listdir(os.path.join(OUT, "pg"))}
    print(f"{len(idx['fahrschulen'])} Fahrschulen; Dateien KB: {sizes}")


if __name__ == "__main__":
    main()
