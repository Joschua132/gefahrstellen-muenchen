"""Verkehr nach Uhrzeit fürs Prüfgebiet (geschätzt) und heutige Baustellen im Straßengraphen.

Es gibt keine kostenlosen, speicherbaren Live-Geschwindigkeiten je Fahrtrichtung für Münchner Stadtstraßen
(Recherche „Kreisel und Verkehrsdaten München/verkehr.md“). Deshalb ein offen gelegtes Profil-Modell:

Tempo = Tagestempo der Straßenart (pruefgebiet.KMH) × Faktor(Zeitfenster, Straßenart, Richtung).

Kalibrierung, nur zitierte Kennzahlen (TomTom Traffic Index München 2025, https://www.tomtom.com/traffic-index/munich-traffic/):
- Stau-Level im Jahresschnitt 43,7 %: Fahrzeit 1,437 × so lang wie bei freier Fahrt. Das entspricht unserem Tagestempo.
- Morgenspitze 66 % (20,4 km/h), Abendspitze 75,8 % (18,6 km/h); stärkste Stunde 16 Uhr.
Die Werte je Fenster (STAU) sind daraus abgeleitete eigene Schätzungen (Morgens etwas unter, 16 Uhr etwas über der
gemittelten Spitze, Mittag zwischen Schnitt und frei, abends und am Sonntag fast frei).
TomTom misst vor allem auf Haupt- und Schnellstraßen; Wohnstraßen sind kaum betroffen (EMPFINDLICH).
Richtung: morgens ist stadteinwärts mehr los, nachmittags stadtauswärts (Pendler). Ein Straßenstück zählt nach dem Winkel
zwischen Fahrtrichtung und Richtung zum Marienplatz (cos = 1: genau stadtauswärts).
Ampel: In der Spitze wartet man öfter mehr als eine Grünphase, abends kürzer (AMPEL_S, Schätzung).
"""
import datetime as dt
import json
import math
import os
import re

import shapely
from shapely.geometry import shape

MITTE = (11.5755, 48.1374)  # Marienplatz
# Zeitfenster. "von": ab dieser Uhrzeit (Stunde, dezimal) gilt das Fenster bei „Jetzt“ (Werktag)
FENSTER = [
    {"id": "w7", "tag": "werktag", "h": 7, "von": 5.5, "n": "Mo–Fr 7 Uhr"},
    {"id": "w9", "tag": "werktag", "h": 9, "von": 8.5, "n": "Mo–Fr 9 Uhr"},
    {"id": "w12", "tag": "werktag", "h": 12, "von": 10.5, "n": "Mo–Fr 12 Uhr"},
    {"id": "w16", "tag": "werktag", "h": 16, "von": 14.5, "n": "Mo–Fr 16 Uhr"},
    {"id": "w18", "tag": "werktag", "h": 18, "von": 17.5, "n": "Mo–Fr 18 Uhr"},
    {"id": "w21", "tag": "werktag", "h": 21, "von": 19.5, "n": "Mo–Fr 21 Uhr"},
    {"id": "sa", "tag": "sa", "h": 12, "von": 7, "n": "Samstag mittags"},
    {"id": "so", "tag": "so", "h": 12, "von": 7, "n": "Sonntag mittags"},
]
FIDS = [f["id"] for f in FENSTER]
RUHIG = "w21"  # Vergleich „ruhige Zeit“
TAGESSCHNITT = 1.437  # Fahrzeit-Faktor gegenüber freier Fahrt, Jahresschnitt (Stau-Level 43,7 %)
# Fahrzeit-Faktor gegenüber freier Fahrt auf Haupt- und Schnellstraßen (1 = frei, 1,8 = 80 % länger)
STAU = {"w7": 1.55, "w9": 1.45, "w12": 1.35, "w16": 1.80, "w18": 1.65, "w21": 1.12, "sa": 1.30, "so": 1.10}
# Wie stark die Straßenart vom Stau betroffen ist (1 = voll wie TomTom-Schnitt, 0 = gar nicht)
EMPFINDLICH = {"motorway": 0.9, "trunk": 1.0, "primary": 1.0, "secondary": 0.9, "tertiary": 0.7,
               "unclassified": 0.4, "residential": 0.2, "living_street": 0.0}
# Richtung: (Hauptrichtung, Anteil). "ein": stadteinwärts mehr Stau, "aus": stadtauswärts
RICHTUNG = {"w7": ("ein", 0.35), "w9": ("ein", 0.2), "w16": ("aus", 0.3), "w18": ("aus", 0.25)}
RICHTUNG_AB_KM = 2  # in der Innenstadt (unter 2 km zum Marienplatz) gibt es kein klares „ein/aus“
AMPEL_S = {"w7": 16, "w9": 15, "w12": 13, "w16": 18, "w18": 17, "w21": 9, "sa": 12, "so": 10}
LIMIT_ANTEIL = 0.9  # nie schneller als 90 % des Tempolimits
BAU_FAKTOR = 0.5  # Stadt-Baustelle auf der Fahrbahn: halbes Tempo
ABAU_FAKTOR = 0.6  # Autobahn-Baustelle: enge Spuren, Tempolimit
ABAU_M = 30  # Abstand Autobahn-Fahrbahn zur Baustellen-Linie
MX = 1 / (111320 * math.cos(math.radians(48.14)))
MY = 1 / 110540


def tempo_faktor(fid, cls, cos_aus=0.0, km_mitte=10.0):
    """Faktor aufs Tagestempo (1 = Tagesschnitt, < 1 langsamer). cos_aus: +1 stadtauswärts, -1 stadteinwärts."""
    s = EMPFINDLICH.get(cls, 0.5)
    m = STAU[fid]
    if fid in RICHTUNG:
        art, d = RICHTUNG[fid]
        c = cos_aus if art == "aus" else -cos_aus
        m = 1 + (m - 1) * (1 + d * c * min(1.0, km_mitte / RICHTUNG_AB_KM))
    return (1 + s * (TAGESSCHNITT - 1)) / (1 + s * (m - 1))


def richtung(x0, y0, x1, y1):
    """cos des Winkels zwischen Fahrtrichtung (x0,y0)->(x1,y1) und stadtauswärts; Abstand der Mitte zum Marienplatz in km."""
    mx, my = (x0 + x1) / 2, (y0 + y1) / 2
    rx, ry = (mx - MITTE[0]) / MX, (my - MITTE[1]) / MY
    dx, dy = (x1 - x0) / MX, (y1 - y0) / MY
    r, d = math.hypot(rx, ry), math.hypot(dx, dy)
    if r < 1 or d < 0.5:
        return 0.0, r / 1000
    return (rx * dx + ry * dy) / (r * d), r / 1000


def _datum(s):
    try:
        return dt.datetime.strptime(s.strip()[:10], "%d.%m.%Y").date()
    except (TypeError, ValueError, AttributeError):
        return None


FAHRBAHN = re.compile(r"fahrbahn|fahrspur|spur|straßensperr|halbseitig|einbahnregelung", re.I)
# Vollsperrung der Fahrbahn – aber nicht „Vollsperrung Gehweg“, nicht nur zeitweise, nicht nur einen Tag
VOLL = re.compile(r"vollsperr", re.I)
NICHT_VOLL = re.compile(r"(zeitweise|teilweise|temporäre?|bei)\s+vollsperr|arbeitstag|\b1 AT\b|"
                        r"vollsperr\w*\s+(des\s+|der\s+)?(gehweg|gehbahn|wendehammer|unterführung)", re.I)


def stadt_art(p):
    """'voll' (Fahrbahn gesperrt), 'eng' (Fahrbahn eingeengt) oder None (nur Gehweg, Parkplätze …)."""
    b = p.get("beeintraechtigung") or ""
    t = b + " " + (p.get("betroffene_bereiche") or "")
    if VOLL.search(b) and not NICHT_VOLL.search(b):
        return "voll"
    if FAHRBAHN.search(t):
        return "eng"
    return None


def baustellen(cache, heute=None):
    """Heute aktive Baustellen, die Autos bremsen: Liste (Fläche, Art, Faktor). Art: voll | eng | autobahn.
    Fehlende Dateien sind kein Fehler (dann ohne Baustellen)."""
    heute = heute or dt.date.today()
    out = []
    p = os.path.join(cache, "city_baustellen.json")
    if os.path.exists(p):
        with open(p, encoding="utf-8") as fh:
            for f in json.load(fh).get("features", []):
                pr = f.get("properties") or {}
                if pr.get("art") != "Baumaßnahme" or not f.get("geometry"):
                    continue
                a, b = _datum(pr.get("beginn_datum_kombiniert")), _datum(pr.get("ende_datum_kombiniert"))
                if (a and a > heute) or (b and b < heute):
                    continue
                art = stadt_art(pr)
                if art:
                    g = shape(f["geometry"])
                    if not g.is_empty:
                        out.append((g.buffer(0), art, 0.0 if art == "voll" else BAU_FAKTOR))
    p = os.path.join(cache, "autobahn_roadworks.json")
    if os.path.exists(p):
        with open(p, encoding="utf-8") as fh:
            for r in json.load(fh):
                # nur Dauerbaustellen, die gerade laufen (Tagesbaustellen sind oft nachts)
                if r.get("display_type") != "ROADWORKS" or r.get("future") in (True, "true"):
                    continue
                try:
                    g = shape(json.loads(r["geometry"].replace("'", '"'))) if isinstance(r["geometry"], str) else shape(r["geometry"])
                except Exception:
                    continue
                if g.is_empty:
                    continue
                gesperrt = str(r.get("isBlocked")).lower() == "true"
                out.append((g.buffer(ABAU_M * (MX + MY) / 2), "autobahn", 0.0 if gesperrt else ABAU_FAKTOR))
    return out


def bau_je_stueck(geoms, klassen, bau):
    """Je Straßenstück: (Anteil in Baustelle, Faktor) oder None. Vollsperrung nur, wenn das Stück überwiegend drin liegt;
    Autobahn-Baustellen gelten nur für Autobahn-Fahrbahnen."""
    if not bau:
        return [None] * len(geoms)
    tree = shapely.STRtree([b[0] for b in bau])
    res = [None] * len(geoms)
    pi, bi = tree.query(list(geoms), predicate="intersects")
    for i, j in zip(pi.tolist(), bi.tolist()):
        g, (area, art, fak) = geoms[i], bau[j]
        if (art == "autobahn") != (klassen[i] == "motorway"):
            continue
        L = g.length
        if L <= 0:
            continue
        anteil = min(1.0, g.intersection(area).length / L)
        if anteil < 0.05:
            continue
        if art == "voll" and anteil < 0.6:
            fak = BAU_FAKTOR  # nur am Rand berührt: eher Engstelle als Sperre
        alt = res[i]
        if alt is None or fak < alt[1] or (fak == alt[1] and anteil > alt[0]):
            res[i] = (anteil, fak)
    return res
