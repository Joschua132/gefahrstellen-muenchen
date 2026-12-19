"""Prüfgebiet: Welche Straßen schafft eine Prüfungsfahrt ab der Prüfstelle, hin und zurück – je nach Uhrzeit?

Modell (bewusst einfach und offen gelegt):
- Fahrzeit der Prüfung: mindestens 30 Minuten (FeV Anlage 7, Klasse B), in der Praxis eher 45.
  Weil die Fahrt an der Prüfstelle endet, reicht sie höchstens halb so weit: 15 bzw. 22,5 Minuten Hinweg.
- Straßennetz: Overture-Segmente (Autos), Knoten = Connectoren, gerichteter Graph (Einbahnstraßen).
- Tempo je Straßenart als typischer Tagesschnitt in München mit Verkehr (KMH, höchstens 85 % des Limits),
  dazu ein Faktor je Zeitfenster, Straßenart und Richtung und eine Ampelwartezeit je Fenster (verkehrszeit.py, geschätzt).
- Heute aktive Baustellen bremsen oder sperren Straßenstücke (verkehrszeit.baustellen); der tägliche Lauf rechnet neu.
Ergebnis: web/data/pruefgebiet.json (Übersicht, Modell, Reichweite je Fenster), web/data/pg/<id>.json je TÜV-Stelle
(Straßen einmal, je Straße ein Zeichen je Fenster für die 3-Minuten-Stufe bis 30 Minuten, dazu die Grenzen je Fenster)
und web/data/pg/fs/<i>.json je Fahrschule (nur Grenzen je Fenster; die App lädt sie einzeln).
Straßennetz: segment_umland.parquet (rund 40 km um die Stadt, BBOX_UMLAND), sonst nur das Stadtnetz.
Das Netz ist so groß, dass keine Grenze und keine Zeitstufe an seinen Rand stößt (wird geprüft und ausgegeben).
Alles ist eine Schätzung und wird in der App so gekennzeichnet.
"""
import collections
import datetime as dt
import heapq
import json
import os
import time
from zoneinfo import ZoneInfo

import pyarrow.parquet as pq
import shapely
import shapely.affinity
import shapely.ops
from shapely import wkb
from shapely.geometry import Point, shape
from shapely.strtree import STRtree

import verkehrszeit as V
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
VEREINFACHT_M = 10  # Straßenlinien vereinfachen (Meter)
FS_VEREINFACHT_M = 150  # Grenzen ab Fahrschulen vereinfachen (Meter)
FS_GLATT_M = 300  # und vorher glätten (Meter)
# Stufen ab der 45-Minuten-Grenze zeigen nur Hauptstraßen, sonst wird die Datei zu groß (Wohnstraßen sind dort viele)
NUR_HAUPT_AB = 24
# Wohnstraßen zeigt die Karte nur, wo man sie auch zur Spitzenzeit in NUR_HAUPT_AB Minuten erreicht; in ruhigen Fenstern
# reicht die Fahrt weiter, dort sind draußen nur Hauptstraßen eingefärbt (sonst wird jede Datei fast doppelt so groß)
WOHN_FENSTER = "w16"
# Straßen, die man nur in ruhigen Fenstern (abends, Wochenende) schafft, und die Grenzen dieser Fenster liegen in einer
# zweiten Datei <id>_ruhig.json.
# Die App lädt sie nur für diese Fenster; zu Prüfungszeiten (Mo–Fr 7–18 Uhr) ist eine Ansicht so nicht größer als früher.
RUHIG_FENSTER = ["w21", "sa", "so"]
GRENZE_VEREINFACHT_M = 100  # Grenzen ab TÜV-Stellen vereinfachen (Meter)
HAUPT = {"motorway", "trunk", "primary", "secondary", "tertiary"}
NUR_STARTS = os.environ.get("GFM_PG_NUR_STARTS") == "1"  # zum Ausprobieren: ohne Fahrschulen (schneller)


def meters(g):
    return shapely.affinity.scale(g, 1 / MX, 1 / MY, origin=(0, 0)).length


def stuecke():
    """Straßenstücke zwischen zwei Knoten: (von, nach, Geometrie, Meter, Tagestempo km/h, Limit, Einbahn, Straßenart)."""
    suf = "_umland" if os.path.exists(os.path.join(CACHE, "segment_umland.parquet")) else ""
    box = BBOX_UMLAND if suf else BBOX
    segs = pq.read_table(os.path.join(CACHE, f"segment{suf}.parquet"),
                         columns=["subtype", "class", "connectors", "speed_limits", "access_restrictions", "geometry"]).to_pylist()
    con = {r["id"]: wkb.loads(r["geometry"]) for r in pq.read_table(os.path.join(CACHE, f"connector{suf}.parquet"), columns=["id", "geometry"]).to_pylist()}
    out = []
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
            out.append((c1["connector_id"], c2["connector_id"], part, meters(part), v, ms, ow, r["class"]))
    return out, con, box, suf


def ampel_knoten(con, nodes):
    with open(os.path.join(CACHE, "city_ampeln.json"), encoding="utf-8") as fh:
        amp = [shape(f["geometry"]) for f in json.load(fh)["features"]]
    amp_tree = STRtree(amp)
    return {n for n in nodes if any(amp[i].distance(con[n]) < m2d(20) for i in amp_tree.query(con[n].buffer(m2d(20))))}


def load_graph(mit_klasse=False):
    """Straßengraph mit Tagestempo (ohne Uhrzeit, ohne Baustellen; nutzt auch pruefdichte.py).
    pieces: (von, nach, Geometrie, Sekunden), mit_klasse=True hängt die Straßenart an."""
    st, con, box, suf = stuecke()
    adj = collections.defaultdict(list)
    pieces = []
    for c1, c2, part, m, v, ms, ow, cls in st:
        sec = m / (v / 3.6)
        pieces.append((c1, c2, part, sec) + ((cls,) if mit_klasse else ()))
        if ow >= 0:
            adj[c1].append((c2, sec))
        if ow <= 0:
            adj[c2].append((c1, sec))
    nodes = [n for n in adj if n in con]
    sig = ampel_knoten(con, nodes)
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
    area = shapely.union_all([x.buffer(m2d(120), quad_segs=2) for x in gs]).buffer(-m2d(60)).simplify(m2d(GRENZE_VEREINFACHT_M))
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


def graph_fenster(st, idx, sig_i, n, fid, bau):
    """Gerichteter Graph (Knotennummern) für ein Zeitfenster: Tempo nach Uhrzeit, Richtung, Ampelwartezeit, Baustellen.
    Liefert adj und je Stück die mittlere Fahrzeit (None = gesperrt)."""
    adj = [[] for _ in range(n)]
    ampel = V.AMPEL_S[fid]
    sec_mittel = [None] * len(st)
    for i, (c1, c2, part, m, v, ms, ow, cls) in enumerate(st):
        a, b = idx.get(c1), idx.get(c2)
        if a is None or b is None:
            continue
        bf = bau[i]
        if bf and bf[1] == 0 and bf[0] >= 0.6:
            continue  # Vollsperrung
        cs = part.coords
        cos, km = V.richtung(cs[0][0], cs[0][1], cs[-1][0], cs[-1][1])
        cap = ms * V.LIMIT_ANTEIL if ms else 1e9
        zeiten = []
        for richt, (u, w) in ((1, (a, b)), (-1, (b, a))):
            if (richt == 1 and ow < 0) or (richt == -1 and ow > 0):
                continue
            kmh = min(v * V.tempo_faktor(fid, cls, cos * richt, km), cap)
            sec = m / (kmh / 3.6)
            if bf and bf[1] > 0:
                sec = sec * (1 - bf[0]) + sec * bf[0] / bf[1]
            zeiten.append(sec)
            adj[u].append((w, sec + (ampel if w in sig_i else 0)))
        sec_mittel[i] = sum(zeiten) / len(zeiten)
    return adj, sec_mittel


def dijkstra_i(adj, s, lim):
    """Dijkstra auf Knotennummern; Ampelzeit steckt schon im Kantengewicht."""
    t = {s: 0.0}
    h = [(0.0, s)]
    while h:
        d, u = heapq.heappop(h)
        if d > t[u] or d > lim:
            continue
        for w, sec in adj[u]:
            nd = d + sec
            if nd < t.get(w, 1e18):
                t[w] = nd
                heapq.heappush(h, (nd, w))
    return t


def stufen_code(st, idx, sec_mittel, t, lim, wohn=None):
    """Je Stück ein Zeichen: '0'–'9' = Beginn der 3-Minuten-Stufe / 3, '-' = nicht erreicht oder ausgeblendet.
    Dazu je Stück die Ankunftszeit in der Mitte (Sekunden, None = nicht erreicht) für die Grenzen.
    wohn: je Stück 1, wenn Wohnstraßen dort überhaupt gezeigt werden (None = überall)."""
    out = bytearray(b"-" * len(st))
    tms = [None] * len(st)
    kmax = MAXMIN // STUFE - 1
    for i, x in enumerate(st):
        sm = sec_mittel[i]
        if sm is None:
            continue
        ta, tb = t.get(idx.get(x[0])), t.get(idx.get(x[1]))
        if ta is None and tb is None:
            continue
        tm = min(y for y in (ta, tb) if y is not None) + sm / 2
        if tm > lim:
            continue
        tms[i] = tm
        k = min(int(tm // (STUFE * 60)), kmax)
        if x[7] in HAUPT or (k * STUFE < NUR_HAUPT_AB and (wohn is None or wohn[i])):
            out[i] = 48 + k
    return out, tms


def grob(f, n=4):
    """Koordinaten auf n Nachkommastellen (4 = rund 10 m; reicht für vereinfachte Grenzen ab Fahrschulen)."""
    def r(c):
        return [round(c[0], n), round(c[1], n)] if isinstance(c[0], float) else [r(x) for x in c]
    f["geometry"]["coordinates"] = r(f["geometry"]["coordinates"])
    return f


def fs_huellen(t, pts_xy, grenzen):
    res = {}
    for g in grenzen:
        pts = shapely.MultiPoint([pts_xy[n] for n, x in t.items() if x <= g * 60])
        if len(pts.geoms) < 10:
            continue
        # Rand glätten (Zacken der Hülle sind Scheingenauigkeit) und vereinfachen: 8 Fenster × 2 Grenzen je Fahrschule
        hull = (shapely.concave_hull(pts, ratio=0.04).buffer(m2d(80 + FS_GLATT_M), quad_segs=2).buffer(-m2d(FS_GLATT_M), quad_segs=2)
                .simplify(m2d(FS_VEREINFACHT_M)))
        if hull.geom_type == "Polygon":
            res[g] = hull
    return res


def main():
    t0 = time.time()
    heute = dt.datetime.now(ZoneInfo("Europe/Berlin")).date()
    st, con, box, suf = stuecke()
    nodes = sorted({x for p in st for x in p[:2] if x in con})
    idx = {nd: i for i, nd in enumerate(nodes)}
    sig_i = {idx[x] for x in ampel_knoten(con, nodes)}
    pts_xy = [con[nd] for nd in nodes]
    node_tree = STRtree(pts_xy)
    geoms = [p[2] for p in st]
    bau_liste = V.baustellen(CACHE, heute)
    bau = V.bau_je_stueck(geoms, [p[7] for p in st], bau_liste)
    bau_n = collections.Counter()
    for b in bau:
        if b:
            bau_n["gesperrt" if b[1] == 0 and b[0] >= 0.6 else "langsamer"] += 1
    print(f"Graph{suf}: {len(nodes)} Knoten, {len(st)} Stücke, {len(sig_i)} mit Ampel; Baustellen heute "
          f"{dict(collections.Counter(b[1] for b in bau_liste))}, Straßenstücke {dict(bau_n)} ({time.time() - t0:.0f} s)", flush=True)
    lim = MAXMIN * 60
    os.makedirs(os.path.join(OUT, "pg", "fs"), exist_ok=True)
    fsl = fahrschulen()
    start_i = [idx[nodes[node_tree.nearest(Point(s["c"]))]] for s in STARTS]
    fs_i = [idx[nodes[node_tree.nearest(Point(f["c"]))]] for f in fsl]
    codes = {s["id"]: {} for s in STARTS}  # Start -> Fenster -> Zeichen je Stück
    grenzen = {s["id"]: [] for s in STARTS}  # Features der Grenzen
    km = {s["id"]: {} for s in STARTS}
    fs_feats = [[] for _ in fsl]
    wohn = {}  # Start -> je Stück 1, wenn zur Spitzenzeit unter NUR_HAUPT_AB Minuten erreicht
    for fid in [WOHN_FENSTER] + [f for f in V.FIDS if f != WOHN_FENSTER]:
        t1 = time.time()
        adj, sec_mittel = graph_fenster(st, idx, sig_i, len(nodes), fid, bau)
        for s, si in zip(STARTS, start_i):
            t = dijkstra_i(adj, si, lim)
            c, tms = stufen_code(st, idx, sec_mittel, t, lim, wohn.get(s["id"]))
            codes[s["id"]][fid] = c
            if fid == WOHN_FENSTER:
                wohn[s["id"]] = bytes(1 if tm is not None and tm < NUR_HAUPT_AB * 60 else 0 for tm in tms)
            p0 = Point(s["c"])
            km[s["id"]][fid] = {}
            for g in GRENZEN:
                gs = [geoms[i] for i, tm in enumerate(tms) if tm is not None and tm <= g * 60]
                area, kmv, rand = outline(gs, box, p0) if gs else (None, None, None)
                if area is None:
                    continue
                grenzen[s["id"]].append(grob(feat(area, k="grenze", m=g, f=fid, km=kmv, rand=1 if rand else None)))
                km[s["id"]][fid][str(g)] = kmv
                if rand:
                    print(f"{s['id']} {fid}: {g} Min stößt an den Netzrand", flush=True)
        for j, si in enumerate(fs_i if not NUR_STARTS else []):
            t = dijkstra_i(adj, si, GRENZEN[-1] * 60)
            p0 = Point(fsl[j]["c"])
            for g, hull in fs_huellen(t, pts_xy, GRENZEN).items():
                kmv = round(max(meters(shapely.LineString([p0, Point(c)])) for c in shapely.get_coordinates(hull)) / 1000, 1)
                fs_feats[j].append(grob(feat(hull, k="grenze", m=g, f=fid, km=kmv, rand=1 if am_rand(hull, box) else None)))
                if am_rand(hull, box):
                    print(f"Fahrschule {fsl[j]['n']} {fid}: {g} Min stößt an den Netzrand", flush=True)
        print(f"{fid}: " + ", ".join(f"{s['id']} {km[s['id']][fid].get('22.5')} km" for s in STARTS) +
              f" ({time.time() - t1:.0f} s)", flush=True)
    index = {"modell": {"kmh": KMH, "ampel_s": SIGNAL_S, "grenzen_min": GRENZEN, "stufe_min": STUFE, "max_min": MAXMIN, "netz": list(box),
                        "quelle_dauer": "FeV Anlage 7: Klasse B mindestens 55 Minuten Prüfung, davon mindestens 30 Minuten Fahrzeit",
                        "fenster": V.FENSTER, "ruhig": V.RUHIG, "wohn_fenster": WOHN_FENSTER, "ruhig_fenster": RUHIG_FENSTER, "nur_haupt_ab": NUR_HAUPT_AB,
                        "zeit": {"stau": V.STAU, "tagesschnitt": V.TAGESSCHNITT, "empfindlich": V.EMPFINDLICH,
                                 "richtung": {k: list(v) for k, v in V.RICHTUNG.items()}, "ampel_s": V.AMPEL_S,
                                 "quelle": "TomTom Traffic Index München 2025 (Kennzahlen: Stau-Level 43,7 %, Morgenspitze 20,4 km/h, "
                                           "Abendspitze 18,6 km/h, stärkste Stunde 16 Uhr), eigene Schätzung je Fenster"},
                        "baustellen": {"stand": heute.isoformat(), **dict(collections.Counter(b[1] for b in bau_liste)),
                                       "stuecke_langsamer": bau_n["langsamer"], "stuecke_gesperrt": bau_n["gesperrt"]}},
             "starts": [], "fahrschulen": []}
    for s in STARTS:
        sid = s["id"]
        # Straßen einmal speichern, gruppiert nach ihren Stufen in allen Fenstern: z = ein Zeichen je Fenster
        gruppen = collections.defaultdict(list)
        cs = [codes[sid][fid] for fid in V.FIDS]
        for i in range(len(st)):
            z = bytes(c[i] for c in cs)
            if z != b"-" * len(cs):
                gruppen[z.decode()].append(geoms[i])
        ruhig_i = [V.FIDS.index(f) for f in RUHIG_FENSTER]
        haupt, ruhig = [], []
        for z, gs in sorted(gruppen.items()):
            u = shapely.ops.linemerge(shapely.union_all(gs)) if len(gs) > 1 else gs[0]
            u = u.simplify(m2d(VEREINFACHT_M))
            if not u.is_empty:
                nur_ruhig = all(z[i] == "-" for i in range(len(z)) if i not in ruhig_i)
                (ruhig if nur_ruhig else haupt).append(feat(u, k="zeit", z=z))
        gr_ruhig = [x for x in grenzen[sid] if x["properties"]["f"] in RUHIG_FENSTER]
        gr_haupt = [x for x in grenzen[sid] if x["properties"]["f"] not in RUHIG_FENSTER]
        for name, feats in ((sid, haupt + gr_haupt), (sid + "_ruhig", ruhig + gr_ruhig)):
            with open(os.path.join(OUT, "pg", name + ".json"), "w", encoding="utf-8") as fh:
                json.dump({"type": "FeatureCollection", "features": feats}, fh, separators=(",", ":"), ensure_ascii=False)
        info = dict(s)
        info["km"] = km[sid]
        info["km15"], info["km22.5"] = km[sid]["w12"].get("15"), km[sid]["w12"].get("22.5")
        index["starts"].append(info)
    if not NUR_STARTS:
        for n in os.listdir(os.path.join(OUT, "pg", "fs")):
            os.remove(os.path.join(OUT, "pg", "fs", n))
    for j, f in enumerate(fsl):
        f["i"] = j
        if not NUR_STARTS:
            with open(os.path.join(OUT, "pg", "fs", f"{j}.json"), "w", encoding="utf-8") as fh:
                json.dump({"type": "FeatureCollection", "features": fs_feats[j]}, fh, separators=(",", ":"), ensure_ascii=False)
        index["fahrschulen"].append(f)
    alt = os.path.join(OUT, "pg", "fahrschulen.json")
    if os.path.exists(alt):
        os.remove(alt)  # alte Sammeldatei (vor den Zeitfenstern)
    with open(os.path.join(OUT, "pruefgebiet.json"), "w", encoding="utf-8") as fh:
        json.dump(index, fh, separators=(",", ":"), ensure_ascii=False)
    kb = lambda p: os.path.getsize(p) // 1024
    sizes = {n: kb(os.path.join(OUT, "pg", n)) for n in os.listdir(os.path.join(OUT, "pg")) if n.endswith(".json")}
    fs_kb = sum(kb(os.path.join(OUT, "pg", "fs", n)) for n in os.listdir(os.path.join(OUT, "pg", "fs")))
    print(f"{len(fsl)} Fahrschulen ({fs_kb} KB zusammen); Dateien KB: {sizes}; Rechenzeit {time.time() - t0:.0f} s")


if __name__ == "__main__":
    main()
