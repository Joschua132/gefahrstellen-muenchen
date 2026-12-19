"""Kreisverkehre für Stadt und Umland aus drei Quellen.

A  OpenStreetMap: Wege mit junction=roundabout (Stadt-Abfrage und Umland-Rechteck aus fetch_osm.py),
   zusammenhängende Teilstücke werden zu einem Ring verbunden. junction=circular (kreisförmiger Platz
   ohne Zeichen 215, z. B. Karolinenplatz) zählt nur, wenn ein Zeichen 215 in 40 m steht.
B  Overture-Geometrie: Overture markiert Kreisverkehre nicht (keine road_flags, subclass oder
   Einbahn-Angabe dafür). Erkannt werden sie geometrisch: Flächen zwischen Kfz-Straßen
   (polygonize), fast kreisrund (4πA/U² ≥ 0,95), Radius 6–40 m, mindestens 3 Zufahrten.
   service/parking_aisle sind im Kfz-Netz nicht enthalten. Allein reicht das nicht
   (kreisrunde Plätze und Grünflächen sehen gleich aus): ohne OSM nur mit Zeichen 215.
C  Zeichen 215: Mapillary-Erkennungen (Stadt und Umland, BBOX_UMLAND) und OSM-Knoten mit traffic_sign DE:215.
   Bestätigung, wenn höchstens 40 m vom Ring entfernt.

Ein Kreisel = ein Ring (LineString) mit Mittelpunkt; Ringe mit Mittelpunkten unter 30 m werden
zusammengefasst. Mini-Kreisel (OSM highway=mini_roundabout) bleiben getrennt.

Runde Plätze (kein Kreisverkehr): Die Fahrbahn führt im Kreis um eine Mitte, aber es steht kein Zeichen 215.
Dort gelten Ampel, Schilder oder rechts vor links, nicht die Kreisverkehrsregeln. Quellen: OSM junction=circular
ohne Zeichen 215 in 40 m und RUNDPLATZ_EXTRA (per Luftbild geprüfte Plätze, die OSM nicht als circular führt).
"""
import collections
import math

import shapely
import shapely.ops
from shapely.geometry import LineString, Point
from shapely.strtree import STRtree

MX = 1 / (111320 * math.cos(math.radians(48.14)))
MY = 1 / 110540

SKIP_HW = {"footway", "cycleway", "path", "service", "proposed", "construction", "pedestrian", "track", "bridleway",
           "steps", "platform", "raceway"}
CIRC_MIN, R_MIN, R_MAX, ARMS_MIN = 0.95, 6, 40, 3  # Overture-Ring: Rundheit, Radius (m), Zufahrten
Z215_RAD = 40  # Zeichen 215 höchstens so weit vom Ring (m)
DEDUP = 30  # Kreisel-Mittelpunkte näher als das sind derselbe Kreisel (m)

# Runde Plätze, die OSM nicht als junction=circular führt. Jeder Eintrag per Luftbild der Stadt München
# (geoportal.muenchen.de, gsm:g_luftbild, Stand 12/2026) geprüft: Kfz-Fahrbahn im Kreis um eine Mittelinsel,
# kein Zeichen 215 auf Straßenfotos. Geometrie: Rand der Flächen zwischen den Overture-Straßen um den Mittelpunkt.
# Geprüft und verworfen (keine Fahrbahn rund um eine Mitte): Königsplatz, Kurfürstenplatz, Siegestor,
# Kaiser-Ludwig-Platz, Rondell Neuwittelsbach (Straße quert die Mitte), Bunzlauer Platz (Tram-Wendeschleife),
# Feldafinger und Genfer Platz (Wendeschleifen), Therese-Danner-Platz (kein Kfz).
RUNDPLATZ_EXTRA = [
    {"n": "Effnerplatz", "c": (11.61432, 48.15258), "r": 30},
]


def m2d(m):
    return m * (MX + MY) / 2


def _merge(gs):
    u = shapely.union_all(gs)
    return shapely.ops.linemerge(u) if u.geom_type == "MultiLineString" else u


def osm_ringe(osm):
    """OSM-Kreisel: Liste von dict(line, c, r, n, a, typ) für roundabout und circular."""
    ways = {}
    for w in osm.get("ways", []) + (osm.get("kreisel_umland") or {}).get("ways", []):
        t = w["t"]
        if t.get("junction") in ("roundabout", "circular") and t.get("highway") not in SKIP_HW and len(w["c"]) > 1:
            if w["id"] not in ways or "a" in w:
                ways[w["id"]] = w
    out = []
    for typ in ("roundabout", "circular"):
        ws = [(LineString(w["c"]), w) for w in ways.values() if w["t"]["junction"] == typ]
        if not ws:
            continue
        u = shapely.union_all([g.buffer(m2d(2)) for g, _ in ws])
        for comp in getattr(u, "geoms", [u]):
            parts = [(g, w) for g, w in ws if g.intersects(comp)]
            line = _merge([g for g, _ in parts])
            nm = next((w["t"]["name"] for _, w in parts if w["t"].get("name")), None)
            arms = []
            for _, w in parts:
                arms += [a for a in w.get("a", []) if a not in arms]
            out.append({"line": line, "c": shapely.minimum_bounding_circle(line).centroid,
                        "r": shapely.minimum_bounding_radius(line) / m2d(1), "n": nm, "a": arms, "typ": typ})
    return out


def overture_ringe(geoms):
    """Kreisrunde Flächen zwischen Kfz-Straßen: Liste von dict(line, c, r, circ, arms)."""
    geoms = [g for g in geoms if g is not None and not g.is_empty]
    tree = STRtree(geoms)
    polys = shapely.get_parts(shapely.polygonize(shapely.get_parts(shapely.union_all(geoms))))
    out = []
    for p in polys:
        a = p.area / (MX * MY)
        per = p.exterior.length / m2d(1)
        r = math.sqrt(a / math.pi)
        if per == 0 or not (2 <= r <= R_MAX + 10):
            continue
        circ = 4 * math.pi * a / per ** 2
        if circ < 0.75:
            continue
        ring = LineString(p.exterior.coords)  # LinearRing kann build.q() nicht ausgeben
        buf = ring.buffer(m2d(1.5))
        arms = sum(1 for i in tree.query(buf) if geoms[i].difference(buf).length >= m2d(1))
        out.append({"line": ring, "c": p.centroid, "r": r, "circ": circ, "arms": arms})
    return out


def zeichen215(mly, osm):
    """Standorte von Zeichen 215: Mapillary-Erkennungen und OSM-Schildknoten."""
    m = mly or {}
    pts = [Point(s["c"]) for s in m.get("signs", []) + m.get("umland", []) if s["v"] == "kreisverkehr"]
    osm_pts = [Point(c) for c in (osm.get("kreisel_umland") or {}).get("z215", [])]
    return pts, osm_pts


def cluster70(pts):
    """Mapillary-Erkennungen in 70 m zusammenfassen (nur für die Statistik)."""
    par = list(range(len(pts)))

    def f(i):
        while par[i] != i:
            par[i] = par[par[i]]
            i = par[i]
        return i
    t = STRtree(pts) if pts else None
    for i, p in enumerate(pts):
        for j in t.query(p.buffer(m2d(70))):
            if pts[j].distance(p) < m2d(70):
                par[f(i)] = f(j)
    cl = collections.defaultdict(list)
    for i in range(len(pts)):
        cl[f(i)].append(i)
    return list(cl.values())


def _near(tree, geoms, g, rad):
    return tree is not None and any(geoms[i].distance(g) <= m2d(rad) for i in tree.query(g.buffer(m2d(rad))))


def kreisel(osm, mly, road_geoms):
    """Führt die Quellen zusammen.

    Rückgabe: (kreisel, mini, ausschluss, stat)
      kreisel: Liste dict(line, c, d, n, a, qu)  – qu = Menge aus {"osm", "overture", "foto", "osm215"}
      mini:    Liste dict(c, n, a, qu)
      ausschluss: kreisförmige Plätze ohne Zeichen 215 (OSM junction=circular), dict wie bei kreisel;
                  keine Rechts-vor-links-Schätzung, in build.py als „Runder Platz“ (siehe rund_plaetze)
    """
    stat = collections.Counter()
    om = osm_ringe(osm)
    ov = overture_ringe(road_geoms)
    mp, op = zeichen215(mly, osm)
    zs = mp + op
    z_tree = STRtree(zs) if zs else None
    mp_tree = STRtree(mp) if mp else None
    ov_c = [o["c"] for o in ov]
    ov_tree = STRtree(ov_c) if ov_c else None

    def foto(line):
        q = set()
        if _near(mp_tree, mp, line, Z215_RAD):
            q.add("foto")
        if op and any(p.distance(line) <= m2d(Z215_RAD) for p in op):
            q.add("osm215")
        return q

    def ov_match(c, r):
        rad = max(10, 0.5 * r)
        return [j for j in (ov_tree.query(c.buffer(m2d(rad))) if ov_tree is not None else [])
                if ov_c[j].distance(c) < m2d(rad) and ov[j]["circ"] >= 0.9]

    kr, excl, used_ov = [], [], set()
    for o in om:
        js = ov_match(o["c"], o["r"])
        used_ov.update(js)
        q = foto(o["line"])
        if o["typ"] == "circular" and not q:
            excl.append({"line": o["line"], "c": o["c"], "d": round(2 * o["r"]), "n": o["n"], "a": o["a"],
                         "qu": {"osm_circular"}})
            stat["osm_circular_ohne_215"] += 1
            continue
        q.add("osm" if o["typ"] == "roundabout" else "osm_circular")
        if js:
            q.add("overture")
        kr.append({"line": o["line"], "c": o["c"], "d": round(2 * o["r"]), "n": o["n"], "a": o["a"], "qu": q})
    # Overture-Ringe ohne OSM: nur mit Zeichen 215, nie an kreisförmigen Plätzen
    for j, o in enumerate(ov):
        if j in used_ov or o["circ"] < 0.9 or not (R_MIN <= o["r"] <= R_MAX) or o["arms"] < ARMS_MIN:
            continue
        if any(e["line"].distance(o["c"]) < m2d(o["r"] + 10) for e in excl):
            continue
        if o["circ"] >= CIRC_MIN:
            stat["overture_ring_ohne_osm"] += 1
        q = foto(o["line"])
        if not q:
            continue
        kr.append({"line": o["line"], "c": o["c"], "d": round(2 * o["r"]), "n": None, "a": [], "qu": q | {"overture"}})
    # Doppelte (Mittelpunkte < 30 m): OSM zuerst, dann mehr Quellen
    kr.sort(key=lambda k: (("osm" not in k["qu"]), -len(k["qu"])))
    keep = []
    for k in kr:
        if any(k["c"].distance(x["c"]) < m2d(DEDUP) for x in keep):
            stat["doppelt"] += 1
            continue
        keep.append(k)
    # Mini-Kreisel (OSM-Knoten), nicht doppelt zu einem Ring
    nodes = {}
    for nd in osm.get("nodes", []) + (osm.get("kreisel_umland") or {}).get("nodes", []):
        if nd["t"].get("highway") == "mini_roundabout" and (nd["id"] not in nodes or "a" in nd):
            nodes[nd["id"]] = nd
    mini = []
    for nd in nodes.values():
        c = Point(nd["c"])
        if any(c.distance(k["c"]) < m2d(k["d"] / 2 + 10) for k in keep):
            stat["mini_im_ring"] += 1
            continue
        if any(c.distance(x["c"]) < m2d(10) for x in mini):
            continue
        q = {"osm"} | foto(c)  # Zeichen 215 auf Fotos oder in OSM höchstens 40 m entfernt
        mini.append({"c": c, "n": nd["t"].get("name"), "a": nd.get("a", []), "qu": q})
    # Statistik Zeichen 215 (Mapillary-Cluster)
    cl = cluster70(mp)
    lines = [k["line"] for k in keep] + [Point(x["c"]).buffer(m2d(1)) for x in mini]
    lt = STRtree(lines) if lines else None
    for c in cl:
        hit = any(_near(lt, lines, mp[i], Z215_RAD) for i in c)
        stat["215_cluster_mit_kreisel" if hit else "215_cluster_ohne_kreisel"] += 1
    stat["osm_ringe"] = sum(1 for o in om if o["typ"] == "roundabout")
    stat["overture_ringe"] = sum(1 for o in ov if o["circ"] >= CIRC_MIN and R_MIN <= o["r"] <= R_MAX and o["arms"] >= ARMS_MIN)
    for k in keep:
        stat["quelle_" + "+".join(sorted(k["qu"]))] += 1
    return keep, mini, excl, stat


def rund_plaetze(excl, road_geoms, extra=RUNDPLATZ_EXTRA):
    """Runde Plätze ohne Zeichen 215: OSM junction=circular (excl aus kreisel()) und RUNDPLATZ_EXTRA.

    Für die Zusatz-Plätze wird der Ring aus Overture gebildet: alle Flächen zwischen Kfz-Straßen, deren
    Mittelpunkt höchstens r vom Platzmittelpunkt liegt, zusammengefasst; ihr Rand ist die Fahrbahn um die Mitte.
    Rückgabe: Liste dict(line, c, d, n, a, qu).
    """
    out = list(excl)
    geoms = [g for g in road_geoms if g is not None and not g.is_empty]
    tree = STRtree(geoms) if geoms else None
    for e in extra:
        c = Point(e["c"])
        if any(x["line"].distance(c) < m2d(e["r"]) for x in out) or tree is None:
            continue
        near = [geoms[i] for i in tree.query(c.buffer(m2d(e["r"] * 4)))]
        polys = [p for p in shapely.get_parts(shapely.polygonize(shapely.get_parts(shapely.union_all(near))))
                 if p.centroid.distance(c) < m2d(e["r"])]
        if not polys:
            continue
        u = shapely.union_all(polys)
        if u.geom_type != "Polygon":
            continue
        ring = LineString(u.exterior.coords)
        out.append({"line": ring, "c": u.centroid, "d": round(2 * math.sqrt(u.area / (MX * MY) / math.pi)),
                    "n": e["n"], "a": [], "qu": {"overture", "luftbild"}})
    return out
