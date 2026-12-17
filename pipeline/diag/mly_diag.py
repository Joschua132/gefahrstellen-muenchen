"""Diagnose (temporär): Mapillary-Kachel-Eigenschaften, Blickrichtung über Graph-API, Umland-Dichte."""
import json, os, sys, time, collections, urllib.request, urllib.error, concurrent.futures as cf
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import fetch_mapillary as M
import mapbox_vector_tile

T = os.environ["MAPILLARY_TOKEN"].strip()

def get(url):
    try:
        with urllib.request.urlopen(url, timeout=60) as r:
            return r.read()
    except urllib.error.HTTPError as e:
        return ("HTTP %d %s" % (e.code, e.read()[:300])).encode()

x, y = M.tile(11.5755, 48.1374)
data = get(M.URL.format(z=14, x=x, y=y, t=T))
layers = mapbox_vector_tile.decode(data, default_options={"y_coord_down": True})
ids = []
for name, layer in layers.items():
    print("LAYER", name, len(layer["features"]), "keys", sorted({k for f in layer["features"] for k in f.get("properties", {})}))
    for f in layer["features"][:3]:
        print("  sample", f["properties"], f["geometry"]["type"])
    for f in layer["features"]:
        if M.kurz(f["properties"].get("value", "")) in ("stop", "vorfahrt_achten", "kreisverkehr"):
            ids.append(f["properties"].get("id") or f.get("id"))
print("ids", len(ids))
for fid in ids[:8]:
    r = get(f"https://graph.mapillary.com/{fid}?access_token={T}&fields=id,object_value,aligned_direction,geometry,first_seen_at,last_seen_at")
    print("FEATURE", r[:400])
# Bbox-Abfrage
t0 = time.time()
r = get(f"https://graph.mapillary.com/map_features?access_token={T}&fields=id,object_value,aligned_direction,geometry&bbox=11.55,48.13,11.58,48.15&object_values=regulatory--stop--g1,regulatory--yield--g1")
j = json.loads(r) if r[:1] == b"{" else {"raw": r[:300].decode(errors="replace")}
d = j.get("data", [])
print("BBOX", time.time() - t0, "s", len(d), "mit Richtung", sum(1 for e in d if e.get("aligned_direction") is not None), "paging", "paging" in j, j.get("raw"))
print("BBOX samples", d[:3])
# Umland-Dichte: Stichprobe von 60 Kacheln
x0, y0 = M.tile(10.85, 48.60); x1, y1 = M.tile(12.25, 47.75)
print("Umland-Kacheln", (x1 - x0 + 1) * (y1 - y0 + 1))
import random
random.seed(1)
tiles = [(random.randint(x0, x1), random.randint(y0, y1)) for _ in range(60)]
def one(xy):
    d = get(M.URL.format(z=14, x=xy[0], y=xy[1], t=T))
    if not d or d.startswith(b"HTTP"):
        return collections.Counter()
    c = collections.Counter()
    for name, layer in mapbox_vector_tile.decode(d, default_options={"y_coord_down": True}).items():
        for f in layer["features"]:
            c[M.kurz(f["properties"].get("value", "")) or "-"] += 1
    return c
t0 = time.time()
tot = collections.Counter()
with cf.ThreadPoolExecutor(8) as ex:
    for c in ex.map(one, tiles):
        tot.update(c)
print("UMLAND 60 Kacheln", round(time.time() - t0, 1), "s", tot.most_common(40))
