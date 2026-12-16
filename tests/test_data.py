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
       "kreisel": 10, "minikreisel": 5, "uschwer": 50, "busspur": 10, "beruhigung": 50}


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


def test_unfallschwerpunkte_plausibel(hz):
    u = [f["properties"] for f in hz if f["properties"]["k"] == "uschwer"]
    assert all(p["u"] >= 15 and 0 <= p["us"] <= p["u"] for p in u)
