"""Lädt von Mapillary erkannte Verkehrszeichen im Raum München.

Mapillary erkennt Schilder automatisch auf Straßenfotos (Crowdsourcing). Wir holen die
Vektor-Kacheln der Ebene "mly_map_feature_traffic_sign" (Zoom 14) für die Stadt und
behalten nur Schilder, die für Fahrschüler wichtig sind (Stopp, Vorfahrt, Zebrastreifen,
Kinder, Tempolimits, Spielstraße, Engstellen).

Braucht den Zugangsschlüssel in der Umgebungsvariable MAPILLARY_TOKEN (Repo-Secret).
Läuft nur in GitHub Actions, weil Mapillary aus dem Agent-Container gesperrt ist.

Ergebnis: pipeline/mapillary/schilder_muenchen.json
  {stand, quelle, n, signs: [{v: kurzer Typ, c: [lon, lat], s: zuletzt gesehen (YYYY-MM)}]}
Lizenz: CC BY-SA 4.0, „© Mapillary“.
"""
import datetime as dt
import json
import math
import os
import re
import sys
import time
import urllib.error
import urllib.request

import mapbox_vector_tile

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "mapillary", "schilder_muenchen.json")
BBOX = (11.355, 48.060, 11.725, 48.250)  # Stadtgebiet München mit Rand; build.py schneidet auf die Stadtgrenze zu
Z = 14
URL = "https://tiles.mapillary.com/maps/vtp/mly_map_feature_traffic_sign/2/{z}/{x}/{y}?access_token={t}"

# Mapillary-Werte → kurzer Typ. Reihenfolge zählt: der erste Treffer gewinnt.
TYPES = [
    (r"^regulatory--stop--", "stop"),
    (r"^regulatory--yield--", "vorfahrt_achten"),
    (r"^regulatory--end-of-priority-road--", "ende_vorfahrtstrasse"),
    (r"^regulatory--priority-road--", "vorfahrtstrasse"),
    (r"^warning--junction-with-a-side-road|^regulatory--priority-over-", "vorfahrt_einmal"),
    (r"^regulatory--give-way-to-oncoming-traffic--", "gegenverkehr_vorrang"),
    (r"^warning--road-narrows", "engstelle"),
    (r"^(information|warning)--pedestrians-crossing--", "fussgaengerueberweg"),
    (r"^warning--children--", "kinder"),
    (r"^warning--school-zone|^information--school", "schule"),
    (r"^information--end-of-living-street--", "ende_spielstrasse"),
    (r"^information--living-street--", "spielstrasse"),
    (r"^regulatory--end-of-maximum-speed-limit-zone|^regulatory--end-of-speed-limit-zone", "ende_tempozone"),
    (r"^regulatory--maximum-speed-limit-zone-(\d+)--", "tempozone_{0}"),
    (r"^regulatory--speed-limit-zone--", "tempozone"),
    (r"^warning--crossroads--", "kreuzung_rechts_vor_links"),  # Zeichen 102
    (r"^regulatory--maximum-speed-limit-(\d+)--", "tempo_{0}"),
    (r"^warning--roundabout|^regulatory--roundabout--", "kreisverkehr"),
    (r"^warning--trams-crossing|^warning--tram", "tram"),
    (r"^warning--railroad-crossing", "bahnuebergang"),
    (r"^regulatory--one-way-", "einbahn"),
    (r"^regulatory--no-entry--", "einfahrt_verboten"),
]
TYPES = [(re.compile(p), t) for p, t in TYPES]


def kurz(value):
    for rx, t in TYPES:
        m = rx.search(value)
        if m:
            return t.format(*m.groups())
    return None


def tile(lon, lat):
    n = 2 ** Z
    x = int((lon + 180) / 360 * n)
    y = int((1 - math.asinh(math.tan(math.radians(lat))) / math.pi) / 2 * n)
    return x, y


def lonlat(x, y, px, py, extent):
    n = 2 ** Z
    lon = (x + px / extent) / n * 360 - 180
    lat = math.degrees(math.atan(math.sinh(math.pi * (1 - 2 * (y + py / extent) / n))))
    return round(lon, 6), round(lat, 6)


def get(url):
    for i in range(5):
        try:
            with urllib.request.urlopen(url, timeout=60) as r:
                return r.read()
        except urllib.error.HTTPError as e:
            if e.code in (401, 403):
                sys.exit(f"Mapillary lehnt den Schlüssel ab (HTTP {e.code}). Ist das Secret MAPILLARY_TOKEN richtig gesetzt?")
            if e.code == 404:
                return b""
            err = e
        except Exception as e:  # Netzwerk
            err = e
        time.sleep(2 * (i + 1))
    raise SystemExit(f"Abruf fehlgeschlagen: {type(err).__name__}")  # keine URL ausgeben (enthält den Schlüssel)


def main():
    token = os.environ.get("MAPILLARY_TOKEN", "").strip()
    if not token:
        sys.exit("MAPILLARY_TOKEN fehlt")
    x0, y0 = tile(BBOX[0], BBOX[3])
    x1, y1 = tile(BBOX[2], BBOX[1])
    signs, seen, roh, werte = [], set(), 0, {}
    for x in range(x0, x1 + 1):
        for y in range(y0, y1 + 1):
            data = get(URL.format(z=Z, x=x, y=y, t=token))
            if not data:
                continue
            layers = mapbox_vector_tile.decode(data, default_options={"y_coord_down": True})
            for name, layer in layers.items():
                ext = layer.get("extent", 4096)
                for f in layer["features"]:
                    roh += 1
                    pr = f.get("properties", {})
                    v = pr.get("value", "")
                    werte[v] = werte.get(v, 0) + 1
                    t = kurz(v)
                    fid = pr.get("id") or f.get("id")
                    if not t or fid in seen or f["geometry"]["type"] != "Point":
                        continue
                    seen.add(fid)
                    px, py = f["geometry"]["coordinates"]
                    lon, lat = lonlat(x, y, px, py, ext)
                    if not (BBOX[0] <= lon <= BBOX[2] and BBOX[1] <= lat <= BBOX[3]):
                        continue
                    s = pr.get("last_seen_at")
                    if isinstance(s, (int, float)) and s > 0:
                        s = dt.datetime.fromtimestamp(s / 1000, dt.timezone.utc).strftime("%Y-%m")
                    else:
                        s = None
                    signs.append({"v": t, "c": [lon, lat], **({"s": s} if s else {})})
    count = {}
    for s in signs:
        count[s["v"]] = count.get(s["v"], 0) + 1
    print(f"Kacheln {(x1 - x0 + 1) * (y1 - y0 + 1)}, Schilder roh {roh}, behalten {len(signs)}")
    print("Behalten je Typ:", json.dumps(dict(sorted(count.items(), key=lambda kv: -kv[1])), ensure_ascii=False))
    print("Häufigste Rohwerte:", json.dumps(sorted(werte.items(), key=lambda kv: -kv[1])[:60]))
    if count.get("stop", 0) < 50 or len(signs) < 1000:
        sys.exit("Zu wenige Schilder, Ergebnis wird nicht gespeichert")
    signs.sort(key=lambda s: (s["v"], s["c"]))
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    with open(OUT, "w") as fh:
        json.dump({"stand": dt.date.today().isoformat(), "quelle": "Mapillary, CC BY-SA 4.0",
                   "n": len(signs), "signs": signs}, fh, separators=(",", ":"), ensure_ascii=False)


if __name__ == "__main__":
    main()
