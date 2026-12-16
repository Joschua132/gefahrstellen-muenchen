"""Lädt offene Daten: Stadt München (WFS, Kitas), Unfallatlas, Autobahn-Baustellen, Schulferien Bayern.

Aufruf: python pipeline/fetch_open.py [--fast] [QUELLE ...]
--fast: nur tagesaktuelle Quellen; Kitas und Unfallatlas nur, wenn sie im Cache fehlen.
QUELLE (city, autobahn, ferien, kitas, unfallatlas): nur diese laden, z. B. damit eine
ausgefallene Quelle die anderen nicht mitreißt.
"""
import csv
import datetime as dt
import glob
import io
import json
import os
import sys
import urllib.request
import zipfile

from config import CACHE, GEOPORTAL, CITY_LAYERS, KITAS_CSV, UNFALLATLAS, UNFALL_YEARS, AUTOBAHNEN, AUTOBAHN_API, FERIEN_API

UA = {"User-Agent": "gefahrstellen-muenchen-pipeline/1.0"}


def get(url, timeout=180):
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return r.read()


def save(name, data):
    p = os.path.join(CACHE, name)
    with open(p, "wb") as fh:
        fh.write(data)
    print(f"{name}: {len(data)//1024} KB", flush=True)


def city():
    for name, (ws, layer) in CITY_LAYERS.items():
        save(f"city_{name}.json", get(GEOPORTAL.format(ws=ws, layer=layer)))


def kitas():
    save("kitas.csv", get(KITAS_CSV))


def autobahn():
    out = []
    for a in AUTOBAHNEN:
        try:
            out += json.loads(get(AUTOBAHN_API.format(road=a), 60)).get("roadworks", [])
        except Exception as e:  # einzelne Autobahn darf ausfallen
            print("Autobahn", a, "Fehler:", e)
    save("autobahn_roadworks.json", json.dumps(out).encode())


def ferien():
    today = dt.date.today()
    a, b = today.replace(month=1, day=1), today.replace(year=today.year + 1, month=12, day=31)
    save("ferien.json", get(FERIEN_API.format(a=a, b=b)))


def unfallatlas():
    """Nur Unfälle in der Stadt München (AGS 09 1 62 000) behalten."""
    rows = []
    for y in UNFALL_YEARS:
        z = zipfile.ZipFile(io.BytesIO(get(UNFALLATLAS.format(year=y), 600)))
        name = [n for n in z.namelist() if n.lower().endswith((".csv", ".txt"))][0]
        raw = z.read(name)
        try:
            txt = raw.decode("utf-8-sig")
        except UnicodeDecodeError:
            txt = raw.decode("latin-1")
        n = 0
        for d in csv.DictReader(io.StringIO(txt), delimiter=";"):
            d = {k.strip().upper(): v for k, v in d.items() if k}
            if d.get("ULAND") != "09" or d.get("UREGBEZ") != "1" or d.get("UKREIS") != "62":
                continue
            num = lambda k: int(d.get(k) or 0)
            rows.append([
                round(float(d["XGCSWGS84"].replace(",", ".")), 5), round(float(d["YGCSWGS84"].replace(",", ".")), 5),
                num("UJAHR"), num("UMONAT"), num("USTUNDE"), num("UWOCHENTAG"), num("UKATEGORIE"), num("UART"), num("UTYP1"),
                num("ISTRAD"), num("ISTPKW"), num("ISTFUSS"), num("ISTKRAD"), num("ISTGKFZ")])
            n += 1
        print("Unfallatlas", y, n, flush=True)
    cols = ["lon", "lat", "jahr", "monat", "stunde", "wochentag", "kategorie", "art", "typ", "rad", "pkw", "fuss", "krad", "gkfz"]
    save("unfaelle.json", json.dumps({"cols": cols, "rows": rows}, separators=(",", ":")).encode())


QUELLEN = {"city": city, "autobahn": autobahn, "ferien": ferien, "kitas": kitas, "unfallatlas": unfallatlas}

if __name__ == "__main__":
    os.makedirs(CACHE, exist_ok=True)
    namen = [a for a in sys.argv[1:] if not a.startswith("--")]
    if namen:
        for n in namen:
            QUELLEN[n]()
        sys.exit(0)
    city(); autobahn(); ferien()
    fast = "--fast" in sys.argv
    if not fast or not os.path.exists(os.path.join(CACHE, "kitas.csv")):
        kitas()
    if not fast or not os.path.exists(os.path.join(CACHE, "unfaelle.json")):
        unfallatlas()
