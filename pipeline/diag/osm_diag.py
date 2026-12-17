"""Diagnose (temporär): zählt OSM-Merkmale über Overpass mit area- und bbox-Filter."""
import json, os, sys, collections
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import fetch_osm as F

AREA = 'area["de:amtlicher_gemeindeschluessel"="09162000"]["boundary"="administrative"]->.m;'
BB = "(48.06,11.36,48.25,11.73)"
FILTERS = {
    "bus_stop": 'node["highway"="bus_stop"]',
    "platform_bus": 'node["public_transport"="platform"]["bus"="yes"]',
    "give_way": 'node["highway"="give_way"]',
    "stop": 'node["highway"="stop"]',
    "signals": 'node["highway"="traffic_signals"]',
    "crossing_zum": 'node["highway"="crossing"]["crossing"~"^(zebra|uncontrolled|marked)$"]',
    "crossing_all": 'node["highway"="crossing"]',
    "calming": 'node["traffic_calming"]',
    "ts_node": 'node["traffic_sign"]',
    "hazard_children": 'node["hazard"="children"]',
    "prio_way": 'way["highway"]["priority_road"]',
    "roundabout": 'way["highway"]["junction"="roundabout"]',
    "busbay_way": 'way["bus_bay"]',
    "busbay_node": 'node["bus_bay"]',
    "turnlanes": 'way["highway"][~"^turn:lanes"~"."]',
    "highway_ways": 'way["highway"]',
}

def run(q):
    try:
        return F.fetch(q)
    except SystemExit as e:
        print("FEHLER", e); return {"elements": []}

r = run('[out:json][timeout:60];' + AREA.replace('->.m;', ';') + 'out ids tags;')
print("AREAS:", json.dumps([(e["id"], e.get("tags", {}).get("name"), e.get("tags", {}).get("admin_level")) for e in r["elements"]]))
print("REMARK", r.get("remark"))
for k, f in FILTERS.items():
    q = f'[out:json][timeout:200];{AREA}{f}(area.m);out count;{f}{BB};out count;'
    r = run(q)
    print("COUNT", k, [e["tags"] for e in r["elements"]], "remark:", r.get("remark"))
for k in ("priority_road", "bus_bay"):
    r = run(f'[out:json][timeout:200];{AREA}(way["{k}"](area.m);node["{k}"](area.m););out tags;')
    print("HIST", k, collections.Counter((e["type"], e["tags"].get(k), e["tags"].get("highway")) for e in r["elements"]).most_common(40))
r = run('[out:json][timeout:200];' + AREA + 'node["traffic_sign"](area.m);out tags;')
print("HIST traffic_sign", collections.Counter(e["tags"]["traffic_sign"] for e in r["elements"]).most_common(60))
# volle Abfrage wie fetch_osm
raw = run(F.QUERY)
print("FULL remark:", raw.get("remark"), "elements", len(raw["elements"]),
      collections.Counter(e["type"] for e in raw["elements"]))
c = collections.Counter()
for e in raw["elements"]:
    t = e.get("tags") or {}
    if t.get("highway") == "bus_stop": c["bus_stop"] += 1
    if t.get("highway") in ("give_way", "stop"): c[t["highway"]] += 1
    if "priority_road" in t: c["prio"] += 1
print("FULL counts", dict(c))
