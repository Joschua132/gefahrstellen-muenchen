"""Blickrichtung von Verkehrszeichen (Mapillary aligned_direction) gegen das Straßennetz prüfen.

aligned_direction ist die Kompassrichtung (0 = Nord, im Uhrzeigersinn), in die die Vorderseite des Schilds
zeigt, also zum ankommenden Verkehr hin. Wer das Schild liest, fährt in Richtung d + 180°.

Ein Stopp- oder Vorfahrt-achten-Schild passt zum Straßennetz, wenn
1. eine Kfz-Straße in der Nähe ungefähr in Blickrichtung verläuft (das Schild steht längs zu ihr), und
2. in Fahrtrichtung (d + 180° − 15°, ± KEGEL) eine Kreuzung folgt, oder eine Kreuzung direkt am Schild liegt.
Schilder quer zur Straße gehören meist zu einer Grundstücks- oder Parkplatzausfahrt, Schilder mit der
Kreuzung im Rücken zur Gegenrichtung einer anderen Straße oder sind falsch verortet.
"""
import math

MX_M = 111320 * math.cos(math.radians(48.14))  # Meter je Grad Länge (München)
MY_M = 110540  # Meter je Grad Breite
LAENGS = 35  # Straße höchstens so viel Grad von der Blickrichtung (oder Gegenrichtung) abweichend
KEGEL = 75  # Kreuzung höchstens so viel Grad neben der Fahrtrichtung (Mitte: VERSATZ)
VERSATZ = -15  # Schilder stehen rechts, die Kreuzungsmitte liegt deshalb etwas links voraus (Mapillary-Auswertung)
DIREKT = 10  # Kreuzung so nah (m): Richtung egal


def m2d(m):
    return m * (1 / MX_M + 1 / MY_M) / 2


def peilung(a, b):
    """Kompassrichtung von Punkt a nach Punkt b in Grad."""
    return math.degrees(math.atan2((b.x - a.x) * MX_M, (b.y - a.y) * MY_M)) % 360


def abweichung(a, b):
    """Kleinster Winkel zwischen zwei Richtungen (0–180)."""
    return abs((a - b + 180) % 360 - 180)


def strassen_richtung(line, p):
    """Richtung einer Linie an der Stelle, die p am nächsten liegt (0–360, Richtung der Digitalisierung)."""
    t = line.project(p)
    a = line.interpolate(max(0.0, t - m2d(4)))
    b = line.interpolate(min(line.length, t + m2d(4)))
    if a.equals(b):
        return None
    return peilung(a, b)


def pruefe(p, d, geoms, tree, jct, jct_tree, rad_str=15, rad_kr=35):
    """'ok', 'quer' (keine Straße längs zur Blickrichtung) oder 'kreuzung_hinten' (keine Kreuzung voraus).

    geoms/tree: Kfz-Straßen, jct/jct_tree: Kreuzungspunkte (≥ 3 Arme)."""
    laengs = False
    for i in tree.query(p.buffer(m2d(rad_str))):
        g = geoms[i]
        if g.distance(p) > m2d(rad_str):
            continue
        r = strassen_richtung(g, p)
        if r is not None and min(abweichung(r, d), abweichung(r, d + 180)) <= LAENGS:
            laengs = True
            break
    if not laengs:
        return "quer"
    fahrt = (d + 180 + VERSATZ) % 360
    for i in jct_tree.query(p.buffer(m2d(rad_kr))):
        k = jct[i]
        dist = k.distance(p)
        if dist > m2d(rad_kr):
            continue
        if dist <= m2d(DIREKT) or abweichung(peilung(p, k), fahrt) <= KEGEL:
            return "ok"
    return "kreuzung_hinten"
