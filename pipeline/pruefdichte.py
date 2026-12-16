"""Prüfungsdichte: Auf welchen Straßen sind Prüfungsfahrten am wahrscheinlichsten? (geschätzt)

Modell (bewusst einfach und offen gelegt), aufbauend auf pruefgebiet.py:
- Startpunkte: die TÜV-SÜD-Stellen aus STARTS und alle Fahrschulen (Overture Places).
- Gewicht je Startpunkt: TÜV belegt (b=2) → 3, von Fahrschulen genannt (b=1) → 2, nicht belegt (b=0) → 1,
  Fahrschule → 1.
- Je Straßenstück: Summe über alle Startpunkte von Gewicht × max(0, 1 − t / 15 Minuten),
  t = Fahrzeit ab dem Startpunkt (Tagestempo, Ampeln, Einbahnstraßen wie im Prüfgebiet).
  Nah am Start zählt voll, nach 15 Minuten Hinweg (Wendepunkt einer 30-Minuten-Prüfung) nichts mehr.
- Normiert auf das 99. Perzentil und in 6 Stufen gebündelt (1 = selten, 6 = sehr häufig).
  Straßen unter 3 % des Normwerts fallen weg (kaum Prüfungsfahrten, spart Platz).
Ergebnis: web/data/pruefdichte.json, nur Straßen bis RADIUS_KM um den Marienplatz.
"""
import collections
import json
import math
import os

import shapely
import shapely.ops
from shapely.geometry import Point
from shapely.strtree import STRtree

from build import OUT, MX, MY, feat, m2d
from pruefgebiet import STARTS, GRENZEN, dijkstra, fahrschulen, load_graph

T_MIN = GRENZEN[0]  # 15 Minuten
GEWICHT_TUEV = {2: 3, 1: 2, 0: 1}
GEWICHT_FS = 1
STUFEN = 6
MITTE = (11.5755, 48.1374)  # Marienplatz
RADIUS_KM = 15
NORM_PCT = 0.99
MIN_ANTEIL = 0.03  # kaum befahrene Straßen (unter 3 % des Normwerts) weglassen, hält die Datei klein


def km_von_mitte(g):
    c = g.centroid
    return math.hypot((c.x - MITTE[0]) / MX, (c.y - MITTE[1]) / MY) / 1000


def main():
    adj, pieces, con, nodes, sig, box = load_graph()
    node_tree = STRtree([con[n] for n in nodes])
    lim = T_MIN * 60
    starts = [(st["c"], GEWICHT_TUEV[st["b"]]) for st in STARTS] + [(f["c"], GEWICHT_FS) for f in fahrschulen()]
    # nur Straßen im Ausgabekreis bewerten
    keep = [i for i, p in enumerate(pieces) if km_von_mitte(p[2]) <= RADIUS_KM]
    score = collections.defaultdict(float)
    for n, (c, w) in enumerate(starts):
        t = dijkstra(adj, sig, nodes[node_tree.nearest(Point(c))], lim)
        for i in keep:
            a, b, _, sec = pieces[i]
            ts = [x for x in (t.get(a), t.get(b)) if x is not None]
            if not ts:
                continue
            tm = min(ts) + sec / 2
            if tm < lim:
                score[i] += w * (1 - tm / lim)
        if n % 20 == 0:
            print(f"Start {n + 1}/{len(starts)}", flush=True)
    vals = sorted(score.values())
    norm = vals[int(len(vals) * NORM_PCT)]
    bins = collections.defaultdict(list)
    for i, s in score.items():
        if s < norm * MIN_ANTEIL:
            continue
        bins[min(STUFEN, 1 + int(min(1.0, s / norm) * STUFEN))].append(pieces[i][2])
    feats = []
    for k in sorted(bins):
        gs = bins[k]
        u = shapely.ops.linemerge(shapely.union_all(gs)) if len(gs) > 1 else gs[0]
        feats.append(feat(u.simplify(m2d(12)), k="dichte", s=k))
        print(f"Stufe {k}: {len(gs)} Straßenstücke", flush=True)
    out = {"type": "FeatureCollection", "features": feats,
           "modell": {"gewicht_tuev": GEWICHT_TUEV, "gewicht_fahrschule": GEWICHT_FS, "t_min": T_MIN, "stufen": STUFEN,
                      "norm": round(norm, 3), "min_anteil": MIN_ANTEIL, "radius_km": RADIUS_KM, "starts": len(starts)}}
    path = os.path.join(OUT, "pruefdichte.json")
    with open(path, "w", encoding="utf-8") as fh:
        json.dump(out, fh, separators=(",", ":"), ensure_ascii=False)
    print(f"{len(starts)} Startpunkte, {len(score)} Straßenstücke, {os.path.getsize(path) // 1024} KB")


if __name__ == "__main__":
    main()
