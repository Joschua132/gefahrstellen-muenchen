"""Lädt von Mapillary erkannte Verkehrszeichen im Raum München.

Mapillary erkennt Schilder automatisch auf Straßenfotos (Crowdsourcing). Wir holen die
Vektor-Kacheln der Ebene "mly_map_feature_traffic_sign" (Zoom 14) für die Stadt und
behalten nur Schilder, die für Fahrschüler wichtig sind (Stopp, Vorfahrt, Zebrastreifen,
Kinder, Tempolimits, Spielstraße, Engstellen).

Braucht den Zugangsschlüssel in der Umgebungsvariable MAPILLARY_TOKEN (Repo-Secret).
Läuft nur in GitHub Actions, weil Mapillary aus dem Agent-Container gesperrt ist.

Außerhalb der Stadt (BBOX_UMLAND aus config.py) nur Stopp (206) und Kreisverkehr (215): für die
Stopp-Ebene im Umland und als Bestätigung der Umland-Kreisel (kreisel.py).

Blickrichtung: Für Stopp und Vorfahrt achten wird je Schild aligned_direction über die Graph-API
geholt (Kompassrichtung, in die die Schildvorderseite zeigt, also zum ankommenden Verkehr hin).
Die Vektor-Kacheln enthalten sie nicht. Fehlt sie, hat das Schild kein d.

Ergebnis: pipeline/mapillary/schilder_muenchen.json
  {stand, quelle, n, signs: [{v: kurzer Typ, c: [lon, lat], s: zuletzt gesehen (YYYY-MM), d: Blickrichtung (Grad)}],
   bbox_umland, umland: [gleich aufgebaut, nur stop und kreisverkehr]}
Lizenz: CC BY-SA 4.0, „© Mapillary“.
"""
import concurrent.futures as cf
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
sys.path.insert(0, HERE)
from config import BBOX_UMLAND  # noqa: E402  (Umland: rund 40 km um die Stadt)

UMLAND_TYPEN = {"stop", "kreisverkehr"}  # außerhalb der Stadt nur für Stopp-Ebene und Kreisel-Bestätigung
RICHTUNG_TYPEN = {"stop", "vorfahrt_achten"}  # Blickrichtung über die Graph-API (nicht in den Kacheln)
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


def richtungen(ids, token):
    """Blickrichtung (aligned_direction, Grad, 0 = Nord, im Uhrzeigersinn) je Schild-ID über die Graph-API.

    Die Vektor-Kacheln enthalten sie nicht. Fehler sind nicht schlimm: das Schild bleibt dann ohne d.
    """
    def one(fid):
        url = f"https://graph.mapillary.com/{fid}?access_token={token}&fields=aligned_direction"
        for i in range(3):
            try:
                with urllib.request.urlopen(url, timeout=30) as r:
                    a = json.load(r).get("aligned_direction")
                    return fid, (round(a) % 360 if isinstance(a, (int, float)) else None)
            except urllib.error.HTTPError as e:
                if e.code in (400, 404):
                    return fid, None
            except Exception:  # noqa: BLE001 – Netzwerk, nächster Versuch
                pass
            time.sleep(1 + i)
        return fid, None
    out = {}
    with cf.ThreadPoolExecutor(16) as ex:
        for fid, a in ex.map(one, ids):
            if a is not None:
                out[fid] = a
    return out


def kacheln(bbox):
    x0, y0 = tile(bbox[0], bbox[3])
    x1, y1 = tile(bbox[2], bbox[1])
    return [(x, y) for x in range(x0, x1 + 1) for y in range(y0, y1 + 1)]


def main():
    token = os.environ.get("MAPILLARY_TOKEN", "").strip()
    if not token:
        sys.exit("MAPILLARY_TOKEN fehlt")
    tiles = kacheln(BBOX_UMLAND)  # enthält die Stadt-Kacheln

    def lade(xy):
        return xy, get(URL.format(z=Z, x=xy[0], y=xy[1], t=token))

    signs, umland, seen, roh, werte = [], [], set(), 0, {}
    with cf.ThreadPoolExecutor(8) as ex:
        for (x, y), data in ex.map(lade, tiles):
            if not data:
                continue
            layers = mapbox_vector_tile.decode(data, default_options={"y_coord_down": True})
            for name, layer in layers.items():
                ext = layer.get("extent", 4096)
                for f in layer["features"]:
                    roh += 1
                    pr = f.get("properties", {})
                    v = pr.get("value", "")
                    t = kurz(v)
                    fid = pr.get("id") or f.get("id")
                    if not t or fid in seen or f["geometry"]["type"] != "Point":
                        continue
                    seen.add(fid)
                    px, py = f["geometry"]["coordinates"]
                    lon, lat = lonlat(x, y, px, py, ext)
                    stadt = BBOX[0] <= lon <= BBOX[2] and BBOX[1] <= lat <= BBOX[3]
                    if stadt:
                        werte[v] = werte.get(v, 0) + 1
                    elif t not in UMLAND_TYPEN or not (BBOX_UMLAND[0] <= lon <= BBOX_UMLAND[2]
                                                       and BBOX_UMLAND[1] <= lat <= BBOX_UMLAND[3]):
                        continue
                    s = pr.get("last_seen_at")
                    if isinstance(s, (int, float)) and s > 0:
                        s = dt.datetime.fromtimestamp(s / 1000, dt.timezone.utc).strftime("%Y-%m")
                    else:
                        s = None
                    (signs if stadt else umland).append({"v": t, "c": [lon, lat], **({"s": s} if s else {}), "_id": fid})
    # Blickrichtung für die Schilder, bei denen sie Fehler trennt (Stopp, Vorfahrt achten)
    frag = [s["_id"] for s in signs + umland if s["v"] in RICHTUNG_TYPEN]
    t0 = time.time()
    d = richtungen(frag, token)
    print(f"Blickrichtung: {len(d)} von {len(frag)} Schildern ({time.time() - t0:.0f} s)")
    for s in signs + umland:
        if s["_id"] in d:
            s["d"] = d[s["_id"]]
        del s["_id"]
    count, cu = {}, {}
    for s in signs:
        count[s["v"]] = count.get(s["v"], 0) + 1
    for s in umland:
        cu[s["v"]] = cu.get(s["v"], 0) + 1
    print(f"Kacheln {len(tiles)}, Schilder roh {roh}, Stadt behalten {len(signs)}, Umland behalten {len(umland)}")
    print("Stadt je Typ:", json.dumps(dict(sorted(count.items(), key=lambda kv: -kv[1])), ensure_ascii=False))
    print("Umland je Typ:", json.dumps(cu, ensure_ascii=False))
    print("Häufigste Rohwerte (Stadt):", json.dumps(sorted(werte.items(), key=lambda kv: -kv[1])[:60]))
    if count.get("stop", 0) < 50 or len(signs) < 1000:
        sys.exit("Zu wenige Schilder, Ergebnis wird nicht gespeichert")
    if cu.get("stop", 0) < 100 or cu.get("kreisverkehr", 0) < 100:
        print("Umland: zu wenige Schilder, vorheriger Stand bleibt", file=sys.stderr)
        alt = {}
        if os.path.exists(OUT):
            with open(OUT, encoding="utf-8") as fh:
                alt = json.load(fh)
        umland = alt.get("umland", [])
    signs.sort(key=lambda s: (s["v"], s["c"]))
    umland.sort(key=lambda s: (s["v"], s["c"]))
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    with open(OUT, "w") as fh:
        json.dump({"stand": dt.date.today().isoformat(), "quelle": "Mapillary, CC BY-SA 4.0",
                   "n": len(signs), "signs": signs, "bbox_umland": list(BBOX_UMLAND), "umland": umland},
                  fh, separators=(",", ":"), ensure_ascii=False)


if __name__ == "__main__":
    main()
