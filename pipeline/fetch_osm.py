"""Lädt OSM-Merkmale, die Overture nicht enthält, über die Overpass API.

Kreisverkehre, Mini-Kreisel, Vorfahrtstraßen (Zeichen 306) und Vorfahrt-/Stopp-Schilder
im Stadtgebiet München. Ergebnis: pipeline/osm/osm_muenchen.json (kompakt, im Repo),
damit build.py auch dort läuft, wo Overpass nicht erreichbar ist.

Schlüssel der Ausgabe:
- ways, nodes: wie bisher (Kreisel, Vorfahrt, Busspuren, Schilder, Zebras, Schwellen).
  Die Auswahl dafür ist unten in OLD_WAY/OLD_NODE nachgebaut, damit neue Abfragen
  diese Listen nicht verändern.
- gruen: Ampeln mit Grünpfeil für Kfz (Zeichen 720). Knoten mit
  red_turn:right=yes oder red_turn:right:forward/backward=yes, oder traffic_sign mit DE:720.
  Nur-Rad-Grünpfeil (red_turn:right:bicycle, Zeichen 721) zählt nicht.
- abbiegen: Fahrtrichtungen mit Abbiegestreifen. Aus turn:lanes, turn:lanes:forward und
  turn:lanes:backward an Kfz-Straßen. Gespeichert wird je Richtung nur die Pfeilfolge (l),
  der Startpunkt (s) und die letzten ~40 m bis zur Kreuzung (c, Kreuzungsende zuerst).
  Behalten nur bei mindestens 2 Fahrstreifen, von denen einer links oder rechts abbiegt.
- busfahrbahn: Bushalte ohne Busbucht. highway=bus_stop oder public_transport=platform mit
  bus=yes, jeweils mit bus_bay=no (in OSM: „Bus hält auf der Fahrbahn“). Stellen ohne
  bus_bay-Angabe sind unbekannt und fehlen, die Liste ist also lückenhaft.
- priority_road: designated, yes_unposted und yes (yes ist kein Standardwert, wird in München aber
  für 11 Wege genutzt und meint dieselbe Vorfahrtstraße).
- bushalt, busbucht: In München ist rund die Hälfte der Bushalte als Fläche (Weg) erfasst, nicht als
  Knoten. Deshalb werden auch Wege mit highway=bus_stop bzw. public_transport=platform+bus=yes
  geholt (Mittelpunkt als c). bus_bay steht in OSM oft nicht am Haltestellen-Knoten, sondern am
  Straßenabschnitt (bus_bay=no|right|left|both). Deshalb alle Bushalte-Knoten (c, n) und alle
  Straßenabschnitte mit bus_bay (v = Wert, c = Geometrie). build.py ordnet Halte innerhalb
  von 15 m einem Abschnitt mit bus_bay=no zu.
- kreisel_umland: Kreisverkehre für Stadt und Umland aus einer eigenen, kleinen Abfrage per
  Rechteck (BBOX_UMLAND aus config.py, wird bei jedem Lauf neu gelesen): Wege mit
  junction=roundabout|circular (ways: id, t, c, a = Namen der Zufahrten) und Knoten
  highway=mini_roundabout (nodes, ebenfalls mit a), dazu Knoten mit traffic_sign DE:215 (z215).
  Schlägt nur diese Abfrage fehl, bleibt der vorige Stand in der Datei.
- stop_umland: Stoppschilder im Umland-Rechteck (Knoten highway=stop oder traffic_sign mit DE:206),
  je [lon, lat]. Eigene kleine Abfrage; schlägt sie fehl, bleibt der vorige Stand.

Aufruf: python pipeline/fetch_osm.py
Lizenz: ODbL, „© OpenStreetMap-Mitwirkende“.
"""
import collections
import json
import math
import os
import re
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
  way["highway"]["priority_road"~"^(designated|yes_unposted|yes)$"](area.m);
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
  node[~"^red_turn:right"~"."](area.m);
  node[~"^traffic_sign"~"720"](area.m);
  node["highway"="bus_stop"](area.m);
  node["public_transport"="platform"]["bus"="yes"](area.m);
);
out qt;
(
  way["highway"~"^(motorway_link|trunk|trunk_link|primary|primary_link|secondary|secondary_link|tertiary|tertiary_link|unclassified|residential)$"][~"^turn:lanes(:forward|:backward)?$"~"."](area.m);
  way["highway"]["bus_bay"](area.m);
);
out tags geom qt;
(
  way["highway"="bus_stop"](area.m);
  way["public_transport"="platform"]["bus"="yes"](area.m);
);
out tags center qt;
"""


def umland_query():
    """Kreisel im Umland-Rechteck. BBOX_UMLAND (xmin, ymin, xmax, ymax) wird dynamisch gelesen."""
    sys.path.insert(0, HERE)
    import importlib
    import config
    importlib.reload(config)
    x0, y0, x1, y1 = config.BBOX_UMLAND
    bb = f"({y0},{x0},{y1},{x1})"  # Overpass: Süd, West, Nord, Ost
    return f"""[out:json][timeout:180];
way["highway"]["junction"~"^(roundabout|circular)$"]{bb}->.kr;
node["highway"="mini_roundabout"]{bb}->.mn;
.kr out body geom qt;
.mn out qt;
node["traffic_sign"~"DE:215"]{bb};
out qt;
node(w.kr)->.kn;
(way(bn.kn)["highway"]["name"][!"junction"]; way(bn.mn)["highway"]["name"];);
out body qt;
""", config.BBOX_UMLAND


KEEP = ("highway", "junction", "priority_road", "name", "ref", "traffic_sign", "direction", "oneway", "maxspeed",
        "crossing", "crossing_ref", "crossing:markings", "hazard", "traffic_calming",
        "busway", "busway:left", "busway:right", "busway:both", "lanes:bus", "lanes:psv")

TURN = {"left", "slight_left", "sharp_left", "right", "slight_right", "sharp_right"}
TAIL_M = 40  # so viel Geometrie vor dem Kreuzungsende wird für Abbiegestellen gespeichert


def old_way(t):
    """Auswahl der bisherigen Wege-Abfrage (unverändert)."""
    return "highway" in t and (
        re.search("^(roundabout|circular)$", t.get("junction", "")) is not None
        or re.search("^(designated|yes_unposted|yes)$", t.get("priority_road", "")) is not None
        or any(re.search("^busway(:left|:right|:both)?$", k) and re.search("^lane$", v) for k, v in t.items())
        or "lanes:bus" in t or "lanes:psv" in t)


def old_node(t):
    """Auswahl der bisherigen Knoten-Abfrage (unverändert)."""
    return (t.get("highway") == "mini_roundabout"
            or re.search("^(give_way|stop)$", t.get("highway", "")) is not None
            or re.search("DE:(205|206|301|306|136)", t.get("traffic_sign", "")) is not None
            or t.get("hazard") == "children"
            or (t.get("highway") == "crossing" and re.search("^(zebra|uncontrolled|marked)$", t.get("crossing", "")) is not None)
            or "traffic_calming" in t)


def gruen(t):
    """Grünpfeil für Kfz: red_turn:right(=yes, auch :forward/:backward) oder Zeichen 720 im traffic_sign."""
    if any(re.fullmatch(r"red_turn:right(:forward|:backward)?", k) and v == "yes" for k, v in t.items()):
        return True
    return any(re.fullmatch(r"traffic_sign(:forward|:backward)?", k) and re.search(r"(DE:|[,;] ?)720(?!\d)", v)
               for k, v in t.items())


def ist_bushalt(t):
    return t.get("highway") == "bus_stop" or (t.get("public_transport") == "platform" and t.get("bus") == "yes")


def bus_ohne_bucht(t):
    return t.get("bus_bay") == "no" and ist_bushalt(t)


def dist_m(a, b):
    return math.hypot((a[0] - b[0]) * 74000, (a[1] - b[1]) * 111200)  # München: 1° Länge ≈ 74 km


def abbiege_richtungen(e):
    """Je Fahrtrichtung mit Abbiegestreifen: Pfeilfolge, Startpunkt, Geometrie vor dem Kreuzungsende."""
    t = e.get("tags") or {}
    pts = [[round(p["lon"], 6), round(p["lat"], 6)] for p in e["geometry"]]
    rev = t.get("oneway") == "-1"
    out = []
    for key, backward in (("turn:lanes", rev), ("turn:lanes:forward", False), ("turn:lanes:backward", True)):
        val = t.get(key)
        if not val:
            continue
        lanes = val.split("|")
        if len(lanes) < 2 or not any(TURN & set(x.split(";")) for x in lanes):
            continue
        seq = pts[::-1] if not backward else pts  # Kreuzungsende zuerst
        tail, d = [seq[0]], 0.0
        for p in seq[1:]:
            d += dist_m(tail[-1], p)
            tail.append(p)
            if d >= TAIL_M:
                break
        out.append({"id": e["id"], "l": val, "s": seq[-1], "c": tail})
    return out


# GitHub-Runner haben oft keine IPv6-Route: nur IPv4-Adressen verwenden
_gai = socket.getaddrinfo
socket.getaddrinfo = lambda host, port, family=0, *a, **k: _gai(host, port, socket.AF_INET, *a, **k)


def fetch(query=QUERY):
    data = urllib.parse.urlencode({"data": query}).encode()
    last = None
    for url in ENDPOINTS:
        for attempt in range(3):
            try:
                req = urllib.request.Request(url, data=data, headers={"User-Agent": "gefahrstellen-muenchen (github.com/Joschua132/gefahrstellen-muenchen)"})
                with urllib.request.urlopen(req, timeout=360) as r:
                    res = json.load(r)
                # Overpass liefert bei Zeit- oder Speicherüberschreitung HTTP 200 mit einem Teilergebnis und
                # einer Bemerkung ("remark: runtime error ..."). Das ist ein Verlust, kein Ergebnis.
                if "runtime error" in (res.get("remark") or "") or "timed out" in (res.get("remark") or ""):
                    raise RuntimeError(f"Teilergebnis: {res['remark'][:200]}")
                return res
            except Exception as e:  # noqa: BLE001 – nächster Versuch / nächster Server
                last = e
                print(f"{url} Versuch {attempt + 1}: {e}", file=sys.stderr)
                time.sleep(10 * (attempt + 1))
    raise SystemExit(f"Overpass nicht erreichbar: {last}")


def kreisel_umland():
    """Eigene Abfrage per Rechteck; bei Fehler None (dann bleibt der vorige Stand)."""
    query, bbox = umland_query()
    try:
        raw = fetch(query)
    except SystemExit as e:
        print(f"Umland-Kreisel: {e}", file=sys.stderr)
        return None
    ways, nodes, z215 = [], [], []
    ring_of, arms = {}, []  # Knoten-ID -> Kreisel (Weg oder Mini-Kreisel); Zufahrten mit Namen
    for e in raw["elements"]:
        t = e.get("tags") or {}
        tags = {k: v for k, v in t.items() if k in KEEP}
        if e["type"] == "way" and e.get("geometry"):
            ways.append({"id": e["id"], "t": tags, "c": [[round(p["lon"], 6), round(p["lat"], 6)] for p in e["geometry"]]})
            for nd in e.get("nodes", []):
                ring_of.setdefault(nd, []).append(ways[-1])
        elif e["type"] == "way" and "nodes" in e:
            arms.append(e)
        elif e["type"] == "node" and t.get("highway") == "mini_roundabout":
            nodes.append({"id": e["id"], "t": tags, "c": [round(e["lon"], 6), round(e["lat"], 6)]})
            ring_of.setdefault(e["id"], []).append(nodes[-1])
        elif e["type"] == "node" and "215" in t.get("traffic_sign", ""):
            z215.append([round(e["lon"], 6), round(e["lat"], 6)])
    # Namen der Zufahrten (a): Straßen, die einen Knoten mit dem Kreisel teilen
    for e in arms:
        nm = (e.get("tags") or {}).get("name")
        for nd in e["nodes"]:
            for r in ring_of.get(nd, []):
                if nm not in r.setdefault("a", []):
                    r["a"].append(nm)
    if len(ways) < 100:
        print(f"Umland-Kreisel: nur {len(ways)} Wege, vorheriger Stand bleibt", file=sys.stderr)
        return None
    print(f"Umland-Kreisel {bbox}: {len(ways)} Wege ({sum('a' in w for w in ways)} mit Zufahrtsnamen), "
          f"{len(nodes)} Mini-Kreisel, {len(z215)} Knoten mit Zeichen 215")
    return {"bbox": list(bbox), "stand": raw.get("osm3s", {}).get("timestamp_osm_base"), "ways": ways, "nodes": nodes,
            "z215": z215}


def stop_umland():
    """Stoppschilder (highway=stop, traffic_sign DE:206) im Umland-Rechteck; bei Fehler None."""
    sys.path.insert(0, HERE)
    import importlib
    import config
    importlib.reload(config)
    x0, y0, x1, y1 = config.BBOX_UMLAND
    bb = f"({y0},{x0},{y1},{x1})"
    try:
        raw = fetch(f'[out:json][timeout:180];(node["highway"="stop"]{bb};node["traffic_sign"~"DE:206"]{bb};);out qt;')
    except SystemExit as e:
        print(f"Umland-Stopp: {e}", file=sys.stderr)
        return None
    pts = sorted({(round(e["lon"], 6), round(e["lat"], 6)) for e in raw["elements"] if e["type"] == "node"})
    if len(pts) < 100:
        print(f"Umland-Stopp: nur {len(pts)} Knoten, vorheriger Stand bleibt", file=sys.stderr)
        return None
    print(f"Umland-Stopp {config.BBOX_UMLAND}: {len(pts)} Knoten")
    return [list(p) for p in pts]


def main():
    raw = fetch()
    ways, nodes, gr, ab, bus, halt, bucht = [], [], [], [], [], [], []
    seen = set()
    turn_ways = 0
    stat = collections.Counter()
    for e in raw["elements"]:
        key = (e["type"], e["id"])
        if key in seen:  # Wege können in beiden Wege-Abfragen vorkommen
            continue
        seen.add(key)
        full = e.get("tags") or {}
        tags = {k: v for k, v in full.items() if k in KEEP}
        if e["type"] == "way" and ist_bushalt(full) and ("center" in e or e.get("geometry")):
            if "center" in e:
                c = [round(e["center"]["lon"], 6), round(e["center"]["lat"], 6)]
            else:
                g = e["geometry"]
                c = [round(sum(p["lon"] for p in g) / len(g), 6), round(sum(p["lat"] for p in g) / len(g), 6)]
            stat["Halt (Fläche) bus_bay=" + full.get("bus_bay", "(fehlt)")] += 1
            halt.append({"id": e["id"], "w": 1, "c": c, **({"n": full["name"]} if full.get("name") else {})})
            if bus_ohne_bucht(full):
                bus.append({"id": e["id"], "c": c, **({"n": full["name"]} if full.get("name") else {})})
            if not e.get("geometry"):
                continue
        if e["type"] == "way" and e.get("geometry"):
            if old_way(full):
                ways.append({"id": e["id"], "t": tags, "c": [[round(p["lon"], 6), round(p["lat"], 6)] for p in e["geometry"]]})
            if "bus_bay" in full:
                stat["Weg bus_bay=" + full["bus_bay"]] += 1
                bucht.append({"id": e["id"], "v": full["bus_bay"], "c": [[round(p["lon"], 6), round(p["lat"], 6)] for p in e["geometry"]]})
            if any(k.startswith("turn:lanes") for k in full) and len(e["geometry"]) >= 2:
                turn_ways += 1
                ab.extend(abbiege_richtungen(e))
        elif e["type"] == "node":
            c = [round(e["lon"], 6), round(e["lat"], 6)]
            if old_node(full):
                nodes.append({"id": e["id"], "t": tags, "c": c})
            if gruen(full):
                gr.append({"id": e["id"], "c": c})
            if ist_bushalt(full):
                stat["Halt bus_bay=" + full.get("bus_bay", "(fehlt)")] += 1
                halt.append({"id": e["id"], "c": c, **({"n": full["name"]} if full.get("name") else {})})
            for k, v in full.items():
                if k.startswith("red_turn:right") or (k.startswith("traffic_sign") and "720" in v):
                    stat[f"{k}={v}"] += 1
            if bus_ohne_bucht(full):
                bus.append({"id": e["id"], "c": c, **({"n": full["name"]} if full.get("name") else {})})
    if len(ways) < 30:
        raise SystemExit(f"Zu wenige Wege von Overpass ({len(ways)}), Datei bleibt unverändert")
    ku, su = kreisel_umland(), stop_umland()
    if (ku is None or su is None) and os.path.exists(OUT):
        with open(OUT, encoding="utf-8") as fh:
            alt = json.load(fh)
        ku = ku if ku is not None else alt.get("kreisel_umland")
        su = su if su is not None else alt.get("stop_umland")
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    with open(OUT, "w", encoding="utf-8") as fh:
        json.dump({"stand": raw.get("osm3s", {}).get("timestamp_osm_base"), "ways": ways, "nodes": nodes,
                   "gruen": gr, "abbiegen": ab, "busfahrbahn": bus,
                   "bushalt": halt, "busbucht": bucht, **({"kreisel_umland": ku} if ku else {}),
                   **({"stop_umland": su} if su else {})}, fh, ensure_ascii=False, separators=(",", ":"))
    print(f"{len(ways)} Wege, {len(nodes)} Knoten, {len(gr)} Grünpfeile, {len(ab)} Abbiege-Richtungen "
          f"(aus {turn_ways} Wegen mit turn:lanes), {len(bus)} Bushalte mit bus_bay=no, "
          f"{len(halt)} Bushalte gesamt ({sum('w' in h for h in halt)} als Fläche), {len(bucht)} Abschnitte mit bus_bay -> {OUT} "
          f"({os.path.getsize(OUT) // 1024} KB)")
    print("Tag-Statistik:", dict(stat.most_common(30)))


if __name__ == "__main__":
    main()
