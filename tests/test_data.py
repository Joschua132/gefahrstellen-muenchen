"""Plausibilitätstests für die gebauten Datendateien (web/data)."""
import json
import os

import pytest

DATA = os.path.join(os.path.dirname(__file__), "..", "web", "data")
BBOX = (11.2, 47.98, 11.9, 48.33)


def load(name):
    with open(os.path.join(DATA, name), encoding="utf-8") as fh:
        return json.load(fh)


@pytest.fixture(scope="module")
def hz():
    return load("hazards.json")["features"]


@pytest.fixture(scope="module")
def meta():
    return load("meta.json")


# Mindestanzahl je Kategorie: fällt eine Quelle aus, schlägt der Test an
MIN = {"rvl": 5000, "spiel": 500, "zebra": 300, "ampel": 2000, "tramstr": 100, "bue": 100,
       "schule": 200, "kita": 1000, "bau": 300, "beleg": 40, "fahrrad": 50, "t30zone": 200,
       "kreisel": 10, "minikreisel": 5, "uschwer": 50, "busspur": 10, "beruhigung": 50,
       "stop": 200, "vfa": 2000, "vfs": 1000, "kinderschild": 300, "engstelle": 50,
       "rvl_bestaetigt": 400, "tempo_foto": 40,
       "gruenpfeil": 3, "abbiegen": 1000}


@pytest.mark.parametrize("cat,minimum", MIN.items())
def test_mindestanzahl(meta, cat, minimum):
    assert meta["anzahl"].get(cat, 0) >= minimum, f"{cat}: nur {meta['anzahl'].get(cat, 0)}"


def test_koordinaten_in_muenchen(hz):
    for f in hz:
        if f["properties"]["k"] == "abau":  # Autobahn-Baustellen reichen über die Stadtgrenze
            continue
        g = f["geometry"]
        c = g["coordinates"]
        while isinstance(c[0], list):
            c = c[0]
        assert BBOX[0] <= c[0] <= BBOX[2] and BBOX[1] <= c[1] <= BBOX[3], f["properties"]


def test_jede_gefahrstelle_hat_kategorie_und_bezirk(hz):
    for f in hz:
        assert f["properties"].get("k")
        assert "z" in f["properties"]


def test_stadtbezirke(meta):
    assert len(meta["bezirke"]) == 25


def test_unfaelle():
    u = load("unfaelle.json")
    assert len(u["rows"]) > 15000
    assert {r[2] for r in u["rows"]} >= {2021, 2025}


def test_belegte_stellen_haben_quelle(hz):
    for f in hz:
        if f["properties"]["k"] in ("beleg", "fsunfall"):
            assert f["properties"].get("src", "").startswith("https://")


def test_osm_rohdaten_vorhanden():
    path = os.path.join(os.path.dirname(__file__), "..", "pipeline", "osm", "osm_muenchen.json")
    with open(path, encoding="utf-8") as fh:
        osm = json.load(fh)
    assert len(osm["ways"]) >= 30 and len(osm["nodes"]) >= 300
    # Grünpfeil (in München nur wenige erfasst), Abbiegestreifen, Bushalte für bus_bay-Auswertung
    assert len(osm["gruen"]) >= 3 and len(osm["abbiegen"]) >= 1500 and len(osm["bushalt"]) >= 300
    assert "busfahrbahn" in osm and "busbucht" in osm
    for a in osm["abbiegen"]:
        assert len(a["l"].split("|")) >= 2 and a["c"]


def test_mapillary_rohdaten_vorhanden():
    path = os.path.join(os.path.dirname(__file__), "..", "pipeline", "mapillary", "schilder_muenchen.json")
    with open(path, encoding="utf-8") as fh:
        mly = json.load(fh)
    assert "CC BY-SA" in mly["quelle"]
    typen = {s["v"] for s in mly["signs"]}
    assert {"stop", "vorfahrt_achten", "vorfahrtstrasse", "kinder"} <= typen
    assert sum(s["v"] == "stop" for s in mly["signs"]) >= 300


def test_stoppschilder_nicht_doppelt(hz):
    """Von Fotos erkannte Stoppschilder doppeln keinen anderen Stopp-Punkt (10 m)."""
    from shapely.geometry import shape
    from shapely.strtree import STRtree
    pts = [shape(f["geometry"]) for f in hz if f["properties"]["k"] == "stop"]
    tree, d = STRtree(pts), 10 / 111000
    foto = [shape(f["geometry"]) for f in hz if f["properties"]["k"] == "stop" and f["properties"].get("q") == "foto"]
    assert foto
    assert all(len([j for j in tree.query(p.buffer(d)) if pts[j].distance(p) < d]) == 1 for p in foto)


def test_unfallschwerpunkte_plausibel(hz):
    u = [f["properties"] for f in hz if f["properties"]["k"] == "uschwer"]
    assert all(p["u"] >= 15 and 0 <= p["us"] <= p["u"] for p in u)


def test_pruefgebiet_plausibel():
    from shapely.geometry import Point, shape
    base = os.path.join(os.path.dirname(__file__), "..", "web", "data")
    with open(os.path.join(base, "pruefgebiet.json"), encoding="utf-8") as fh:
        pg = json.load(fh)
    assert "FeV Anlage 7" in pg["modell"]["quelle_dauer"]
    ids = [s["id"] for s in pg["starts"]]
    assert "ruedesheimer" in ids and len(ids) >= 5
    assert all(s["b"] in (0, 1, 2) and s["bt"] for s in pg["starts"])
    assert all(s["src"].startswith("https://") for s in pg["starts"] if s["b"] == 2)  # „belegt“ nur mit Quelle
    for st in pg["starts"]:
        with open(os.path.join(base, "pg", st["id"] + ".json"), encoding="utf-8") as fh:
            f = json.load(fh)["features"]
        gr = {x["properties"]["m"]: shape(x["geometry"]) for x in f if x["properties"]["k"] == "grenze"}
        assert set(gr) == {15, 22.5}, st["id"]
        assert gr[15].buffer(0.003).contains(Point(st["c"])) and gr[22.5].area > gr[15].area * 1.3, st["id"]
    assert len(pg["fahrschulen"]) >= 100
    with open(os.path.join(base, "pg", "fahrschulen.json"), encoding="utf-8") as fh:
        fs = json.load(fh)["features"]
    assert len({x["properties"]["i"] for x in fs}) >= 100


def test_tempo_aus_schildern(meta):
    """#20: Tempo-Schilder (Mapillary) ergänzen Straßen ohne Tempo in Overture."""
    a = meta["tempo_anteil"]
    assert a["nachher"] > a["vorher"], a
    assert a["nachher"] >= 85, a
    roads = load("roads.json")["features"]
    foto = [f["properties"] for f in roads if f["properties"].get("vs")]
    assert len(foto) == meta["anzahl"]["tempo_foto"]
    assert all(p["vs"] == 1 and p["v"] in (20, 30, 40, 50, 60, 70, 80, 100, 120) for p in foto)
    assert not any(p["c"] in (0, 7) for p in foto)  # keine Autobahn, keine Spielstraße


def test_rvl_durch_zeichen_102_bestaetigt(hz, meta):
    """#21: Zeichen 102 in 10–120 m bestätigt die geschätzte Rechts-vor-links-Kreuzung."""
    b = [f["properties"] for f in hz if f["properties"].get("b")]
    assert all(p["k"] == "rvl" for p in b)
    assert len(b) == meta["anzahl"]["rvl_bestaetigt"]
    assert all(p["b"] == 1 for p in b)
    assert len(b) < meta["anzahl"]["rvl"]


def test_pruefdichte_plausibel():
    from shapely.geometry import Point, shape
    path = os.path.join(os.path.dirname(__file__), "..", "web", "data", "pruefdichte.json")
    assert os.path.getsize(path) < 1.5 * 1024 * 1024, "pruefdichte.json zu groß"
    with open(path, encoding="utf-8") as fh:
        d = json.load(fh)
    stufen = {f["properties"]["s"]: shape(f["geometry"]) for f in d["features"] if f["properties"]["k"] == "dichte"}
    assert set(stufen) == set(range(1, 7))
    assert d["modell"]["starts"] >= 100
    # rund um die Rüdesheimer Str. (Haupt-Prüfstelle) liegen Straßen der höchsten Stufen
    hoch = max(s for s, g in stufen.items() if g.intersects(Point(11.523015, 48.132296).buffer(0.002)))
    assert hoch >= 5


def test_mvv_takt_rohdaten():
    path = os.path.join(os.path.dirname(__file__), "..", "pipeline", "gtfs", "takt_muenchen.json")
    with open(path, encoding="utf-8") as fh:
        takt = json.load(fh)
    assert "CC BY 4.0" in takt["quelle"] and "MVV" in takt["quelle"]
    assert len(takt["bus"]) >= 2000 and len(takt["tram"]) >= 200
    for r in takt["bus"] + takt["tram"]:
        assert 11.36 <= r[0] <= 11.73 and 48.06 <= r[1] <= 48.25 and 0 < r[2] < 80
    assert not any(l.startswith(("S", "U")) and l[1:2].isdigit() for r in takt["tram"] for l in r[3].split(","))


def test_mvv_takt_zugeordnet(meta, hz):
    """Mindestanzahl: Bus- und Tram-Halte mit Takt (Zuordnung ≤ 40 m zum MVV-Fahrplan)."""
    assert meta["takt"].get("bus", 0) >= 1500 and meta["takt"].get("tramhalt", 0) >= 20
    assert all(f["properties"]["k"] in ("bus", "tramhalt") for f in hz if "tph" in f["properties"])
