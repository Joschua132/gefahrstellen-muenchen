"""Lädt OSM-Merkmale, die Overture nicht enthält, über die Overpass API.

Kreisverkehre, Mini-Kreisel, Vorfahrtstraßen (Zeichen 306) und Vorfahrt-/Stopp-Schilder
im Stadtgebiet München. Ergebnis: pipeline/osm/osm_muenchen.json (kompakt, im Repo),
damit build.py auch dort läuft, wo Overpass nicht erreichbar ist.

Aufruf: python pipeline/fetch_osm.py
Lizenz: ODbL, „© OpenStreetMap-Mitwirkende“.
"""
import json
import os
import socket
import sys
import time
import urllib.parse
import urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "osm", "osm_muenchen.json")
ENDPOINTS = [
    "https://overpass-api.de/api/interpreter",
    "https://overpass.private.coffee/api/interpreter",
    "https://maps.mail.ru/osm/tools/overpass/api/interpreter",
]
QUERY = """[out:json][timeout:300];
area["de:amtlicher_gemeindeschluessel"="09162000"]["boundary"="administrative"]->.m;
(
  way["highway"]["junction"~"^(roundabout|circular)$"](area.m);
  way["highway"]["priority_road"~"^(designated|yes_unposted)$"](area.m);
  way["highway"][~"^busway(:left|:right|:both)?$"~"^lane$"](area.m);
  way["highway"]["lanes:bus"](area.m);
  way["highway"]["lanes:psv"](area.m);
);
out tags geom qt;
(
  node["highway"="mini_roundabout"](area.m);
  node["highway"~"^(give_way|stop)$"](area.m);
  node["traffic_sign"~"DE:(205|206|301|306|136)"](area.m);
  node["hazard"="children"](area.m);
  node["highway"="crossing"]["crossing"~"^(zebra|uncontrolled|marked)$"](area.m);
  node["traffic_calming"](area.m);
);
out qt;
"""
KEEP = ("highway", "junction", "priority_road", "name", "ref", "traffic_sign", "direction", "oneway", "maxspeed",
        "crossing", "crossing_ref", "crossing:markings", "hazard", "traffic_calming",
        "busway", "busway:left", "busway:right", "busway:both", "lanes:bus", "lanes:psv")


# GitHub-Runner haben oft keine IPv6-Route: nur IPv4-Adressen verwenden
_gai = socket.getaddrinfo
socket.getaddrinfo = lambda host, port, family=0, *a, **k: _gai(host, port, socket.AF_INET, *a, **k)


def fetch():
    data = urllib.parse.urlencode({"data": QUERY}).encode()
    last = None
    for url in ENDPOINTS:
        for attempt in range(3):
            try:
                req = urllib.request.Request(url, data=data, headers={"User-Agent": "gefahrstellen-muenchen (github.com/Joschua132/gefahrstellen-muenchen)"})
                with urllib.request.urlopen(req, timeout=360) as r:
                    return json.load(r)
            except Exception as e:  # noqa: BLE001 – nächster Versuch / nächster Server
                last = e
                print(f"{url} Versuch {attempt + 1}: {e}", file=sys.stderr)
                time.sleep(10 * (attempt + 1))
    raise SystemExit(f"Overpass nicht erreichbar: {last}")


def main():
    raw = fetch()
    ways, nodes = [], []
    for e in raw["elements"]:
        tags = {k: v for k, v in (e.get("tags") or {}).items() if k in KEEP}
        if e["type"] == "way" and e.get("geometry"):
            ways.append({"id": e["id"], "t": tags, "c": [[round(p["lon"], 6), round(p["lat"], 6)] for p in e["geometry"]]})
        elif e["type"] == "node":
            nodes.append({"id": e["id"], "t": tags, "c": [round(e["lon"], 6), round(e["lat"], 6)]})
    if len(ways) < 30:
        raise SystemExit(f"Zu wenige Wege von Overpass ({len(ways)}), Datei bleibt unverändert")
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    with open(OUT, "w", encoding="utf-8") as fh:
        json.dump({"stand": raw.get("osm3s", {}).get("timestamp_osm_base"), "ways": ways, "nodes": nodes}, fh, ensure_ascii=False, separators=(",", ":"))
    print(f"{len(ways)} Wege, {len(nodes)} Knoten -> {OUT}")


if __name__ == "__main__":
    main()
