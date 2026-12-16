"""Lädt Overture-Maps-Daten (OSM-basiert) für München direkt aus dem öffentlichen S3-Bucket.

Aufruf: python pipeline/fetch_overture.py [RELEASE] [--force]
Ohne RELEASE wird das neueste Release im Bucket genommen. Liegt dasselbe Release schon
vollständig im Cache, wird nichts neu geladen (Overture erscheint etwa monatlich); --force lädt trotzdem.
"""
import os
import sys
import urllib.request
import re
import pyarrow.dataset as ds
import pyarrow.fs as fs
import pyarrow.parquet as pq
import pyarrow.compute as pc

from config import BBOX, BBOX_UMLAND, CACHE

BUCKET = "overturemaps-us-west-2"
LAYERS = [
    ("transportation", "segment"),
    ("transportation", "connector"),
    ("base", "infrastructure"),
    ("base", "water"),
    ("base", "land_use"),
    ("places", "place"),
]


def latest_release():
    url = f"https://{BUCKET}.s3.us-west-2.amazonaws.com/?list-type=2&prefix=release/&delimiter=/"
    xml = urllib.request.urlopen(url, timeout=60).read().decode()
    rel = re.findall(r"<Prefix>release/([^<]+)/</Prefix>", xml)
    return sorted(rel)[-1]


def fetch(release, theme, typ, bbox=BBOX, suffix="", cols=None, where=None):
    xmin, ymin, xmax, ymax = bbox
    s3 = fs.S3FileSystem(anonymous=True, region="us-west-2")
    d = ds.dataset(f"{BUCKET}/release/{release}/theme={theme}/type={typ}/", filesystem=s3, format="parquet")
    f = ((pc.field("bbox", "xmin") < xmax) & (pc.field("bbox", "xmax") > xmin)
         & (pc.field("bbox", "ymin") < ymax) & (pc.field("bbox", "ymax") > ymin))
    if where is not None:
        f = f & where
    t = d.to_table(filter=f, columns=cols)
    out = os.path.join(CACHE, f"{typ}{suffix}.parquet")
    pq.write_table(t, out)
    print(f"{theme}/{typ}: {t.num_rows} Zeilen -> {out}", flush=True)


FILES = [f"{typ}.parquet" for _, typ in LAYERS] + ["segment_umland.parquet", "connector_umland.parquet"]


if __name__ == "__main__":
    os.makedirs(CACHE, exist_ok=True)
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    release = args[0] if args else latest_release()
    print("Overture-Release", release)
    rel_path = os.path.join(CACHE, "overture_release.txt")
    cached = open(rel_path).read().strip() if os.path.exists(rel_path) else ""
    if (cached == release and "--force" not in sys.argv
            and all(os.path.exists(os.path.join(CACHE, f)) for f in FILES)):
        print("Release liegt schon vollständig im Cache, nichts zu tun")
        sys.exit(0)
    for theme, typ in LAYERS:
        fetch(release, theme, typ)
    # Umland: nur Autostraßen und ihre Knoten, nur was das Routing braucht
    car = pc.field("class").isin(["motorway", "trunk", "primary", "secondary", "tertiary", "unclassified", "residential", "living_street"])
    fetch(release, "transportation", "segment", BBOX_UMLAND, "_umland",
          ["id", "subtype", "class", "connectors", "speed_limits", "access_restrictions", "geometry"], (pc.field("subtype") == "road") & car)
    fetch(release, "transportation", "connector", BBOX_UMLAND, "_umland", ["id", "geometry"])
    # Release erst nach vollständigem Abruf vermerken, damit ein abgebrochener Lauf beim nächsten Mal neu lädt
    with open(rel_path, "w") as fh:
        fh.write(release)
