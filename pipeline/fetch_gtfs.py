"""Zählt aus dem MVV-Gesamt-GTFS die Abfahrten je Bus- und Tramhaltestelle an einem normalen Werktag.

Der MVV-Server ist nur aus GitHub Actions erreichbar (.github/workflows/gtfs-fetch.yml).
Ergebnis: pipeline/gtfs/takt_muenchen.json (nur Stadtgebiet, BBOX aus config.py).

Aufruf: python pipeline/fetch_gtfs.py [pfad/zu/gesamt_gtfs.zip]
Ohne Pfad wird die ZIP von GTFS_URL geladen.

Lizenz der Daten: CC BY 4.0, „Münchner Verkehrs- und Tarifverbund GmbH (MVV)“ mit Abrufdatum und Feed-Version.
"""
import collections
import csv
import datetime as dt
import io
import json
import os
import re
import sys
import tempfile
import urllib.request
import zipfile

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from config import BBOX  # noqa: E402

GTFS_URL = "https://www.mvv-muenchen.de/fileadmin/mediapool/developer/opendata/gesamt_gtfs.zip"
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "gtfs", "takt_muenchen.json")
VON, BIS = 7, 19  # Zeitfenster: 7:00 bis 18:59 Uhr, also 12 Stunden
QUELLE = "Münchner Verkehrs- und Tarifverbund GmbH (MVV), Soll-Fahrplandaten Gesamtnetz (GTFS), CC BY 4.0"


def mode(route_type):
    """GTFS-Verkehrsmittel → 'tram' / 'bus' / None (einfache und erweiterte Route-Typen)."""
    t = int(route_type)
    if t == 0 or 900 <= t <= 906:
        return "tram"
    if t in (3, 11) or 700 <= t <= 716 or t == 800:
        return "bus"
    return None


def rows(z, name):
    """Liest eine GTFS-Tabelle zeilenweise (Strom, damit stop_times nicht ganz in den Speicher muss)."""
    if name not in z.namelist():
        return
    with z.open(name) as fh:
        yield from csv.DictReader(io.TextIOWrapper(fh, encoding="utf-8-sig", newline=""))


def services(z):
    """Liefert eine Funktion: Datum → Menge aktiver service_id."""
    cal = list(rows(z, "calendar.txt"))
    exc = collections.defaultdict(dict)
    for r in rows(z, "calendar_dates.txt"):
        exc[r["date"]][r["service_id"]] = r["exception_type"].strip()
    days = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"]

    def active(d):
        ds = d.strftime("%Y%m%d")
        s = {r["service_id"] for r in cal if r["start_date"] <= ds <= r["end_date"] and r[days[d.weekday()]] == "1"}
        for sid, e in exc.get(ds, {}).items():
            if e == "1":
                s.add(sid)
            elif e == "2":
                s.discard(sid)
        return s

    dates = [r["start_date"] for r in cal] + [r["end_date"] for r in cal] + list(exc)
    lo = dt.datetime.strptime(min(dates), "%Y%m%d").date()
    hi = dt.datetime.strptime(max(dates), "%Y%m%d").date()
    return active, lo, hi


def main():
    if len(sys.argv) > 1:
        path = sys.argv[1]
    else:
        path = os.path.join(tempfile.gettempdir(), "gesamt_gtfs.zip")
        print("lade", GTFS_URL, flush=True)
        req = urllib.request.Request(GTFS_URL, headers={"User-Agent": "gefahrstellen-muenchen/1.0"})
        with urllib.request.urlopen(req, timeout=300) as r, open(path, "wb") as fh:
            while True:
                b = r.read(1 << 20)
                if not b:
                    break
                fh.write(b)
    z = zipfile.ZipFile(path)
    print("Dateien:", z.namelist(), flush=True)

    feed = next(rows(z, "feed_info.txt"), None) or {}
    routes, typen = {}, collections.defaultdict(set)
    for r in rows(z, "routes.txt"):
        ln = (r.get("route_short_name") or r.get("route_long_name") or "").strip()
        typen[r["route_type"]].add(ln)
        m = mode(r["route_type"])
        # S-Bahn und U-Bahn sind im Feed teils als Straßenbahn-Typ eingetragen: am Liniennamen aussortieren
        if m and not re.match(r"^[SU]\d", ln):
            routes[r["route_id"]] = (m, ln)
    for t, ls in sorted(typen.items()):
        print(f"route_type {t} ({mode(t)}): {len(ls)} Linien, z. B. {sorted(ls)[:12]}", flush=True)
    trips = {}
    for r in rows(z, "trips.txt"):
        if r["route_id"] in routes:
            trips[r["trip_id"]] = (r["route_id"], r["service_id"])
    print(f"{len(routes)} Bus-/Tramlinien, {len(trips)} Fahrten im Feed", flush=True)

    # Repräsentativer Werktag: Di/Mi/Do in den nächsten 10 Wochen (ab Feed-Beginn) mit den meisten Fahrten.
    # So fallen Feiertage und Schulferien (ausgedünnter Ferienfahrplan) von selbst heraus.
    active, lo, hi = services(z)
    per_service = collections.Counter(s for _, s in trips.values())
    start = max(lo, dt.date.today())
    cands = [start + dt.timedelta(days=i) for i in range(70)]
    cands = [d for d in cands if d.weekday() in (1, 2, 3) and d <= hi] or [lo + dt.timedelta(days=i) for i in range(7) if (lo + dt.timedelta(days=i)).weekday() in (1, 2, 3)]
    score = {d: sum(per_service[s] for s in active(d)) for d in cands}
    tag = max(cands, key=lambda d: (score[d], -d.toordinal()))
    print("Werktag:", tag, "Fahrten:", score[tag], flush=True)
    heute, gestern = active(tag), active(tag - dt.timedelta(days=1))

    # Fahrten, die am Stichtag im Fenster liegen können: Zeiten von heute, oder vom Vortag über 24 Uhr hinaus
    shift = {}
    for tid, (_, sid) in trips.items():
        if sid in heute:
            shift[tid] = 0
        elif sid in gestern:
            shift[tid] = 24 * 3600

    def secs(t):
        h, m, s = t.strip().split(":")
        return int(h) * 3600 + int(m) * 60 + int(s)

    # Erst sammeln, dann je Fahrt den Endhalt weglassen: dort kommt der Wagen nur an (sonst zählen Endstellen doppelt)
    hits = collections.defaultdict(list)  # trip_id → [(stop_sequence, stop_id)]
    last = {}  # trip_id → höchste stop_sequence der Fahrt
    n = 0
    for r in rows(z, "stop_times.txt"):
        n += 1
        tid = r["trip_id"]
        if tid not in shift:
            continue
        seq = int(r["stop_sequence"])
        if seq > last.get(tid, -1):
            last[tid] = seq
        if (r.get("pickup_type") or "0").strip() == "1":
            continue
        t = r.get("departure_time") or r.get("arrival_time")
        if not t or not t.strip():
            continue
        if VON * 3600 <= secs(t) - shift[tid] < BIS * 3600:
            hits[tid].append((seq, r["stop_id"]))
    dep = collections.defaultdict(collections.Counter)  # stop_id → Counter(mode)
    lines = collections.defaultdict(set)  # (stop_id, mode) → Linien
    for tid, hs in hits.items():
        m, ln = routes[trips[tid][0]]
        for sid in {sid for seq, sid in hs if seq != last[tid]}:
            dep[sid][m] += 1
            if ln:
                lines[(sid, m)].add(ln)
    print(f"{n} stop_times gelesen, {len(dep)} Haltepunkte mit Abfahrten", flush=True)
    if "frequencies.txt" in z.namelist():
        print("Warnung: frequencies.txt wird nicht ausgewertet", flush=True)

    def sortkey(x):
        return (len(x), x) if x.isdigit() else (99, x)

    out = {"bus": [], "tram": []}
    stops = {r["stop_id"]: r for r in rows(z, "stops.txt")}
    for sid, cnt in dep.items():
        st = stops.get(sid)
        if not st or not st.get("stop_lat"):
            continue
        lon, lat = float(st["stop_lon"]), float(st["stop_lat"])
        if not (BBOX[0] <= lon <= BBOX[2] and BBOX[1] <= lat <= BBOX[3]):
            continue
        for m, c in cnt.items():
            out[m].append([round(lon, 5), round(lat, 5), round(c / (BIS - VON), 1),
                           ",".join(sorted(lines[(sid, m)], key=sortkey)), (st.get("stop_name") or "").strip()])
    for m in out:
        out[m].sort()
    res = {
        "quelle": QUELLE,
        "url": GTFS_URL,
        "abruf": dt.date.today().isoformat(),
        "feed_version": feed.get("feed_version", ""),
        "feed_gueltig": [lo.isoformat(), hi.isoformat()],
        "werktag": tag.isoformat(),
        "fenster": [VON, BIS],
        "spalten": ["lon", "lat", "tph", "linien", "name"],
        "bus": out["bus"],
        "tram": out["tram"],
    }
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    with open(OUT, "w", encoding="utf-8") as fh:
        json.dump(res, fh, ensure_ascii=False, separators=(",", ":"))
    print(f"Bus: {len(out['bus'])} Haltepunkte, Tram: {len(out['tram'])} Haltepunkte, {os.path.getsize(OUT) // 1024} KB")


if __name__ == "__main__":
    main()
