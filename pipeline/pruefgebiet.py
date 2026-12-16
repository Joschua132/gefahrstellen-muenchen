"""Prüfgebiet: Welche Straßen schafft eine Prüfungsfahrt ab der Prüfstelle, hin und zurück?

Modell (bewusst einfach und offen gelegt):
- Fahrzeit der Prüfung: mindestens 30 Minuten (FeV Anlage 7, Klasse B), in der Praxis eher 45.
  Weil die Fahrt an der Prüfstelle endet, reicht sie höchstens halb so weit: 15 bzw. 22,5 Minuten Hinweg.
- Straßennetz: Overture-Segmente (Autos), Knoten = Connectoren, Einbahnstraßen beachtet.
- Tempo je Straßenart als typischer Tagesschnitt in München mit Verkehr (nicht das Tempolimit),
  höchstens 85 % des Limits. Jede Ampel kostet im Schnitt 12 Sekunden.
Ergebnis: web/data/pruefgebiet.json mit Straßen je 3-Minuten-Stufe und den zwei Gebietsumrissen.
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

from build import BBOX, CACHE, OUT, MX, MY, feat, m2d, maxspeed, oneway

# Prüfstellen. Nur belegte Orte, mit Quelle.
STARTS = [
    {"id": "ruedesheimer", "n": "TÜV SÜD Fahrerlaubnis, Rüdesheimer Str. 7", "c": [11.523015, 48.132296],
     "src": "https://www.autohaus.de/nachrichten/schadenbusiness/standort-bekenntnis-tuev-sued-errichtet-in-muenchen-drei-neue-pruefstellen-2775225"},
]
# typisches Tempo in km/h am Tag, mit Verkehr und Abbiegen
KMH = {"motorway": 75, "trunk": 45, "primary": 30, "secondary": 27, "tertiary": 24,
       "unclassified": 22, "residential": 18, "living_street": 7}
SIGNAL_S = 12
STUFE = 3  # Minuten je Farbstufe
GRENZEN = [15, 22.5]  # Minuten Hinweg (30 bzw. 45 Minuten Fahrt)
MAXMIN = 24


def meters(g):
    return shapely.affinity.scale(g, 1 / MX, 1 / MY, origin=(0, 0)).length


def main():
    segs = pq.read_table(os.path.join(CACHE, "segment.parquet"),
                         columns=["subtype", "class", "connectors", "speed_limits", "access_restrictions", "road_flags", "geometry"]).to_pylist()
    con = {r["id"]: wkb.loads(r["geometry"]) for r in pq.read_table(os.path.join(CACHE, "connector.parquet"), columns=["id", "geometry"]).to_pylist()}
    with open(os.path.join(CACHE, "city_ampeln.json"), encoding="utf-8") as fh:
        amp = [shape(f["geometry"]) for f in json.load(fh)["features"]]
    amp_tree = STRtree(amp)

    adj = collections.defaultdict(list)
    pieces = []  # (a, b, geom, sekunden)
    for r in segs:
        if r["subtype"] != "road" or r["class"] not in KMH:
            continue
        g = wkb.loads(r["geometry"])
        cs = sorted(r["connectors"] or [], key=lambda c: c["at"])
        if len(cs) < 2:
            continue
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
            pieces.append((c1["connector_id"], c2["connector_id"], part, sec))
            if ow >= 0:
                adj[c1["connector_id"]].append((c2["connector_id"], sec, i))
            if ow <= 0:
                adj[c2["connector_id"]].append((c1["connector_id"], sec, i))
    nodes = [n for n in adj if n in con]
    sig = set()
    for n in nodes:
        p = con[n]
        if any(amp[i].distance(p) < m2d(20) for i in amp_tree.query(p.buffer(m2d(20)))):
            sig.add(n)
    node_tree = STRtree([con[n] for n in nodes])
    print(f"Graph: {len(nodes)} Knoten, {len(pieces)} Kanten, {len(sig)} mit Ampel")

    out = {"modell": {"kmh": KMH, "ampel_s": SIGNAL_S, "grenzen_min": GRENZEN, "stufe_min": STUFE,
                      "quelle_dauer": "FeV Anlage 7: Klasse B mindestens 55 Minuten Prüfung, davon mindestens 30 Minuten Fahrzeit"},
           "starts": []}
    for st in STARTS:
        p0 = Point(st["c"])
        s = nodes[node_tree.nearest(p0)]
        t = {s: 0.0}
        pq_ = [(0.0, s)]
        lim = MAXMIN * 60
        while pq_:
            d, u = heapq.heappop(pq_)
            if d > t.get(u, 1e18) or d > lim:
                continue
            for w, sec, _ in adj[u]:
                nd = d + sec + (SIGNAL_S if w in sig else 0)
                if nd < t.get(w, 1e18):
                    t[w] = nd
                    heapq.heappush(pq_, (nd, w))
        bins = collections.defaultdict(list)
        reach = {g: [] for g in GRENZEN}
        for a, b, geom, sec in pieces:
            ta, tb = t.get(a), t.get(b)
            if ta is None and tb is None:
                continue
            tm = min(x for x in (ta, tb) if x is not None) + sec / 2
            if tm > lim:
                continue
            bins[int(tm // (STUFE * 60))].append(geom)
            for g in GRENZEN:
                if tm <= g * 60:
                    reach[g].append(geom)
        feats = []
        for k, gs in sorted(bins.items()):
            u = shapely.ops.linemerge(shapely.union_all(gs)) if len(gs) > 1 else gs[0]
            feats.append(feat(u.simplify(m2d(4)), k="zeit", m=k * STUFE))
        for g, gs in reach.items():
            area = shapely.union_all([x.buffer(m2d(120), quad_segs=2) for x in gs]).buffer(-m2d(60)).simplify(m2d(40))
            polys = [p for p in getattr(area, "geoms", [area]) if p.geom_type == "Polygon" and not p.is_empty]
            big = [p for p in polys if p.area > m2d(300) ** 2] or sorted(polys, key=lambda p: p.area)[-1:]
            if not big:
                print(f"{st['id']}: {g} Min → kein Gebiet, Grenze ausgelassen")
                continue
            area = shapely.MultiPolygon([shapely.Polygon(p.exterior) for p in big]) if len(big) > 1 else shapely.Polygon(big[0].exterior)
            km = max(meters(shapely.LineString([p0, Point(c)])) for c in shapely.get_coordinates(area)) / 1000
            x0, y0, x1, y1 = area.bounds
            rand = min(x0 - BBOX[0], y0 - BBOX[1], BBOX[2] - x1, BBOX[3] - y1) < m2d(500)  # stößt ans Ende unseres Netzes
            feats.append(feat(area, k="grenze", m=g, km=round(km, 1), rand=1 if rand else None))
            print(f"{st['id']}: {g} Min → bis {km:.1f} km Luftlinie")
        out["starts"].append({**st, "f": feats})
    path = os.path.join(OUT, "pruefgebiet.json")
    with open(path, "w", encoding="utf-8") as fh:
        json.dump(out, fh, separators=(",", ":"), ensure_ascii=False)
    print(f"pruefgebiet.json {os.path.getsize(path) // 1024} KB")


if __name__ == "__main__":
    main()
