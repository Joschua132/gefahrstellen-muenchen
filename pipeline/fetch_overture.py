"""Lädt Overture-Maps-Daten (OSM-basiert) für München direkt aus dem öffentlichen S3-Bucket.

Aufruf: python pipeline/fetch_overture.py [RELEASE]
Ohne RELEASE wird das neueste Release im Bucket genommen.
"""
import os
import sys
import urllib.request
import re
import pyarrow.dataset as ds
import pyarrow.fs as fs
import pyarrow.parquet as pq
import pyarrow.compute as pc

from config import BBOX, CACHE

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


def fetch(release, theme, typ):
    xmin, ymin, xmax, ymax = BBOX
    s3 = fs.S3FileSystem(anonymous=True, region="us-west-2")
    d = ds.dataset(f"{BUCKET}/release/{release}/theme={theme}/type={typ}/", filesystem=s3, format="parquet")
    f = ((pc.field("bbox", "xmin") < xmax) & (pc.field("bbox", "xmax") > xmin)
         & (pc.field("bbox", "ymin") < ymax) & (pc.field("bbox", "ymax") > ymin))
    t = d.to_table(filter=f)
    out = os.path.join(CACHE, f"{typ}.parquet")
    pq.write_table(t, out)
    print(f"{theme}/{typ}: {t.num_rows} Zeilen -> {out}", flush=True)


if __name__ == "__main__":
    os.makedirs(CACHE, exist_ok=True)
    release = sys.argv[1] if len(sys.argv) > 1 else latest_release()
    print("Overture-Release", release)
    with open(os.path.join(CACHE, "overture_release.txt"), "w") as fh:
        fh.write(release)
    for theme, typ in LAYERS:
        fetch(release, theme, typ)
