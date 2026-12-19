"""Plausibilitätstests für die gebauten Datendateien (web/data)."""
import json
import os

import pytest

DATA = os.path.join(os.path.dirname(__file__), "..", "web", "data")
BBOX = (11.2, 47.98, 11.9, 48.33)


def load(name):
    with open(os.path.join(DATA, name), encoding="utf-8") as fh:
        return json.load(fh)


def all_hz():
    """Alle Gefahrstellen: je Kategorie eine Datei data/hz/<kategorie>.json (Liste in meta.json „teile“)."""
    return [f for k in load("meta.json")["teile"] for f in load(f"hz/{k}.json")["features"]]


def all_roads():
    """Straßennetz: Hauptstraßen (roads.json) und Wohnstraßen (roads_wohn.json, lädt die App bei Bedarf)."""
    return load("roads.json")["features"] + load("roads_wohn.json")["features"]


@pytest.fixture(scope="module")
def hz():
    return all_hz()


@pytest.fixture(scope="module")
def meta():
    return load("meta.json")


# Mindestanzahl je Kategorie: fällt eine Quelle aus, schlägt der Test an
MIN = {"rvl": 5000, "spiel": 500, "zebra": 300, "ampel": 1200, "tramstr": 100, "bue": 100,
       "schule": 200, "kita": 1000, "bau": 300, "beleg": 40, "fahrrad": 50, "t30zone": 200,
       "kreisel": 250, "minikreisel": 30, "uschwer": 50, "busspur": 10, "beruhigung": 50,
       "stop": 150, "vfa": 2000, "vfs": 1000, "kinderschild": 300, "engstelle": 50,
       "rvl_bestaetigt": 400, "tempo_foto": 40,
       "gruenpfeil": 3, "abbiegen": 1000, "rundplatz": 3}


@pytest.mark.parametrize("cat,minimum", MIN.items())
def test_mindestanzahl(meta, cat, minimum):
    assert meta["anzahl"].get(cat, 0) >= minimum, f"{cat}: nur {meta['anzahl'].get(cat, 0)}"


def _bbox_umland():
    import sys
    sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "pipeline"))
    from config import BBOX_UMLAND
    return BBOX_UMLAND


UMLAND_KATS = ("kreisel", "minikreisel", "stop")  # gibt es auch fürs Umland (BBOX_UMLAND)


def test_koordinaten_in_muenchen(hz):
    ub = _bbox_umland()
    for f in hz:
        if f["properties"]["k"] == "abau":  # Autobahn-Baustellen reichen über die Stadtgrenze
            continue
        if f["properties"]["k"] in UMLAND_KATS:
            from shapely.geometry import shape
            c = shape(f["geometry"]).centroid
            assert ub[0] <= c.x <= ub[2] and ub[1] <= c.y <= ub[3], f["properties"]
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
    assert len(osm["gruen"]) >= 3 and len(osm["abbiegen"]) >= 1500
    # Bushalte: Knoten und Flächen (in München ist die Mehrheit als Fläche erfasst)
    assert len(osm["bushalt"]) >= 2000 and sum(1 for h in osm["bushalt"] if h.get("w")) >= 1000
    assert len(osm["stop_umland"]) >= 300  # Stoppschilder im Umland-Rechteck
    assert "busfahrbahn" in osm and "busbucht" in osm
    # Kreisel Stadt + Umland (eigene bbox-Abfrage)
    ku = osm["kreisel_umland"]
    assert len(ku["ways"]) >= 500 and len(ku["nodes"]) >= 20 and len(ku["bbox"]) == 4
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
    # Umland: nur Stopp und Kreisverkehr
    um = mly["umland"]
    assert {s["v"] for s in um} == {"stop", "kreisverkehr"}
    assert sum(s["v"] == "stop" for s in um) >= 500 and sum(s["v"] == "kreisverkehr" for s in um) >= 500
    # Blickrichtung (Grad) für fast alle Stopp- und Vorfahrt-achten-Schilder
    st = [s for s in mly["signs"] + um if s["v"] in ("stop", "vorfahrt_achten")]
    assert sum(1 for s in st if 0 <= s.get("d", -1) < 360) >= 0.9 * len(st)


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
    fids = [f["id"] for f in pg["modell"]["fenster"]]
    st_min = pg["modell"]["stufe_min"]
    for st in pg["starts"]:
        p = os.path.join(base, "pg", st["id"] + ".json")
        with open(p, encoding="utf-8") as fh:
            f = json.load(fh)["features"]
        # Straßen und Grenzen, die nur abends/am Wochenende gelten, liegen in <id>_ruhig.json
        with open(os.path.join(base, "pg", st["id"] + "_ruhig.json"), encoding="utf-8") as fh:
            f_ruhig = json.load(fh)["features"]
        ri = [fids.index(x) for x in pg["modell"]["ruhig_fenster"]]
        assert all(all(x["properties"]["z"][i] == "-" for i in range(len(fids)) if i not in ri)
                   for x in f_ruhig if x["properties"]["k"] == "zeit"), st["id"]
        assert not any(x["properties"].get("f") in pg["modell"]["ruhig_fenster"] for x in f), st["id"]
        f = f + f_ruhig
        zeit = [x["properties"]["z"] for x in f if x["properties"]["k"] == "zeit"]
        assert zeit and all(len(z) == len(fids) for z in zeit), st["id"]
        for i, fid in enumerate(fids):
            gr = {x["properties"]["m"]: shape(x["geometry"]) for x in f if x["properties"]["k"] == "grenze" and x["properties"]["f"] == fid}
            assert set(gr) == {15, 22.5}, (st["id"], fid)
            assert gr[15].buffer(0.003).contains(Point(st["c"])) and gr[22.5].area > gr[15].area * 1.3, (st["id"], fid)
            # gelbe Stufe „24+ Min“ muss es bei jedem Start und in jedem Fenster geben (#Prüfgebiet ohne Gelb)
            stufen = {(ord(z[i]) - 48) * st_min for z in zeit if z[i] != "-"}
            assert max(stufen) >= 24 and {0, 9, 15, 21} <= stufen, (st["id"], fid, stufen)
        # Grenzen dürfen nicht am Rand des Straßennetzes abgeschnitten sein (BBOX_UMLAND groß genug)
        assert not any(x["properties"].get("rand") for x in f if x["properties"]["k"] == "grenze"), st["id"]
        # Linien nur einmal für alle Fenster: zu Prüfungszeiten (nur Hauptdatei) etwa so groß wie früher eine Uhrzeit
        assert os.path.getsize(p) < 1.1 * 1024 * 1024, st["id"]
    assert pg["modell"]["max_min"] >= 27
    assert len(pg["fahrschulen"]) >= 100
    fs_ok, fs_kb = 0, 0
    for f in pg["fahrschulen"]:
        p = os.path.join(base, "pg", "fs", f"{f['i']}.json")
        with open(p, encoding="utf-8") as fh:
            fs = json.load(fh)["features"]
        fs_kb += os.path.getsize(p) / 1024
        assert not any(x["properties"].get("rand") for x in fs), f["n"]
        assert all(x["properties"]["f"] in fids and x["properties"]["km"] > 0 for x in fs), f["n"]
        fs_ok += {x["properties"]["f"] for x in fs} == set(fids)
    assert fs_ok >= 100
    assert fs_kb < 6000  # alle Fahrschulen zusammen (eine Datei je Fahrschule, lädt die App einzeln)


def test_pruefgebiet_uhrzeit():
    """Sprint 7: Reichweite je Zeitfenster. In der Spitze (16 Uhr) kommt man weniger weit als abends (21 Uhr)."""
    pg = load("pruefgebiet.json")
    m = pg["modell"]
    fids = [f["id"] for f in m["fenster"]]
    assert {"w7", "w9", "w12", "w16", "w18", "w21", "sa", "so"} <= set(fids)
    assert m["ruhig"] in fids and all(f["n"] and f["tag"] in ("werktag", "sa", "so") for f in m["fenster"])
    assert "TomTom Traffic Index" in m["zeit"]["quelle"] and "Schätzung" in m["zeit"]["quelle"]
    assert m["baustellen"]["stand"]
    for st in pg["starts"]:
        km = st["km"]
        assert set(km) == set(fids), st["id"]
        assert km["w16"]["22.5"] < km["w21"]["22.5"], (st["id"], km["w16"], km["w21"])
        assert km["w16"]["22.5"] < km["w12"]["22.5"], st["id"]
        assert km["so"]["22.5"] >= km["w16"]["22.5"], st["id"]
        assert all(km[f]["15"] < km[f]["22.5"] for f in fids), st["id"]


def _verkehrszeit():
    import sys
    sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "pipeline"))
    import verkehrszeit as V
    return V


def test_verkehrszeit_modell():
    """Profil-Faktoren: Hauptstraßen in der Spitze deutlich langsamer, Wohnstraßen kaum, Spielstraßen gar nicht;
    morgens stadteinwärts, nachmittags stadtauswärts langsamer."""
    V = _verkehrszeit()
    assert V.tempo_faktor("w16", "primary") < 0.85
    assert V.tempo_faktor("w21", "primary") > 1.15
    assert 0.9 < V.tempo_faktor("w16", "residential") < 1.0
    assert V.tempo_faktor("w16", "living_street") == 1.0
    for f in V.FIDS:
        assert V.tempo_faktor(f, "primary") <= V.tempo_faktor("w21", "primary") + 0.05 or f == "so"
    ein, aus = V.tempo_faktor("w7", "primary", -1, 8), V.tempo_faktor("w7", "primary", 1, 8)
    assert ein < aus  # morgens stadteinwärts langsamer
    ein, aus = V.tempo_faktor("w16", "primary", -1, 8), V.tempo_faktor("w16", "primary", 1, 8)
    assert aus < ein  # nachmittags stadtauswärts langsamer
    # in der Innenstadt kaum Richtungsunterschied
    assert abs(V.tempo_faktor("w7", "primary", -1, 0.2) - V.tempo_faktor("w7", "primary", 1, 0.2)) < 0.03
    # Richtung zum Marienplatz: nördlich davon nach Norden fahren = stadtauswärts
    c, km = V.richtung(11.5755, 48.16, 11.5755, 48.161)
    assert c > 0.99 and 2 < km < 3


def test_verkehrszeit_baustellen():
    """Nur Baustellen auf der Fahrbahn bremsen Autos; „Vollsperrung Gehweg“ ist keine Sperrung der Straße."""
    V = _verkehrszeit()
    assert V.stadt_art({"beeintraechtigung": "Vollsperrung"}) == "voll"
    assert V.stadt_art({"beeintraechtigung": "Vollsperrung Gehweg"}) is None
    assert V.stadt_art({"beeintraechtigung": "zeitweise Vollsperrung"}) is None
    assert V.stadt_art({"beeintraechtigung": "Fahrbahneinengung"}) == "eng"
    assert V.stadt_art({"beeintraechtigung": "Parkplätze entfallen"}) is None
    import datetime as dt
    import tempfile
    with tempfile.TemporaryDirectory() as d:
        assert V.baustellen(d, dt.date(2026, 1, 5)) == []  # ohne Dateien: keine Baustellen, kein Fehler
        with open(os.path.join(d, "city_baustellen.json"), "w", encoding="utf-8") as fh:
            sq = {"type": "Polygon", "coordinates": [[[11.5, 48.1], [11.501, 48.1], [11.501, 48.101], [11.5, 48.101], [11.5, 48.1]]]}
            json.dump({"features": [
                {"geometry": sq, "properties": {"art": "Baumaßnahme", "beeintraechtigung": "Vollsperrung",
                                                "beginn_datum_kombiniert": "01.01.2026", "ende_datum_kombiniert": "31.01.2026"}},
                {"geometry": sq, "properties": {"art": "Baumaßnahme", "beeintraechtigung": "Vollsperrung",
                                                "beginn_datum_kombiniert": "01.03.2026", "ende_datum_kombiniert": "31.03.2026"}}]}, fh)
        b = V.baustellen(d, dt.date(2026, 1, 5))
        assert len(b) == 1 and b[0][1] == "voll" and b[0][2] == 0.0
        from shapely.geometry import LineString
        stueck = [LineString([(11.5005, 48.0995), (11.5005, 48.1015)]), LineString([(11.6, 48.1), (11.601, 48.1)])]
        r = V.bau_je_stueck(stueck, ["residential", "residential"], b)
        assert r[0] is not None and r[0][1] == V.BAU_FAKTOR  # nur zur Hälfte drin: Engstelle statt Sperre
        assert r[1] is None


def test_pruefgebiet_legende_passt_zur_farbskala():
    """Jede Farbstufe in app.js (pgRamp) beginnt dort, wo die Legende .pgscale sie beschriftet."""
    import re
    web = os.path.join(os.path.dirname(__file__), "..", "web")
    with open(os.path.join(web, "app.js"), encoding="utf-8") as fh:
        ramp = re.search(r"const pgRamp = c => \[(.*?)\];", fh.read()).group(1)
    assert ramp.startswith("'step'"), ramp
    stops = [0] + [int(x) for x in re.findall(r"(\d+), c\[\d\]", ramp)]
    with open(os.path.join(web, "index.html"), encoding="utf-8") as fh:
        leg = re.search(r'class="pgscale".*?</div>', fh.read()).group(0)
    labels = [int(x) for x in re.findall(r">(\d+)\+?(?: Min)?</span>", leg)]
    assert labels == stops, (labels, stops)
    assert "24+ Min" in leg


def test_tempo_aus_schildern(meta):
    """#20: Tempo-Schilder (Mapillary) ergänzen Straßen ohne Tempo in Overture."""
    a = meta["tempo_anteil"]
    assert a["nachher"] > a["vorher"], a
    assert a["nachher"] >= 85, a
    roads = all_roads()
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


# ---------- Datenqualität (Audit Runde 3) ----------
M = (1 / (111320 * 0.6674) + 1 / 110540) / 2  # Meter in Grad, wie m2d() in pipeline/build.py (cos 48,14° ≈ 0,6674)


def _pts(hz, *kats, **filt):
    from shapely.geometry import shape
    return [shape(f["geometry"]) for f in hz if f["properties"]["k"] in kats
            and all(f["properties"].get(a) == b for a, b in filt.items())]


@pytest.fixture(scope="module")
def strassen():
    from shapely.geometry import shape
    from shapely.strtree import STRtree
    rs = all_roads()
    gs = [shape(f["geometry"]) for f in rs]
    return gs, [f["properties"] for f in rs], STRtree(gs)


def _naechste_strasse(strassen, p, rad):
    gs, props, tree = strassen
    c = [(gs[i].distance(p), i) for i in tree.query(p.buffer(rad * M))]
    c = [x for x in c if x[0] <= rad * M]
    return props[min(c)[1]] if c else None


def test_keine_rvl_neben_ampel(hz):
    """Rechts vor links gilt nicht an Ampelkreuzungen: keine geschätzte rvl-Stelle unter 20 m neben einer Ampel."""
    from shapely.strtree import STRtree
    amp = _pts(hz, "ampel")
    tree = STRtree(amp)
    zu_nah = [p for p in _pts(hz, "rvl") if any(amp[i].distance(p) < 20 * M for i in tree.query(p.buffer(20 * M)))]
    assert not zu_nah, zu_nah[:5]


def test_keine_rvl_am_kreisel(hz):
    """Im und direkt am Kreisverkehr gilt nicht rechts vor links (8 m)."""
    from shapely.strtree import STRtree
    kr = _pts(hz, "kreisel", "minikreisel")
    tree = STRtree(kr)
    assert not [p for p in _pts(hz, "rvl") if any(kr[i].distance(p) < 8 * M for i in tree.query(p.buffer(8 * M)))]


@pytest.mark.parametrize("kat,rad", [("rvl", 10), ("zebra", 10), ("stop", 10), ("vfa", 10), ("tramhalt", 10), ("ampel", 15),
                                     ("vfs", 10), ("engstelle", 10)])
def test_keine_duplikate(hz, kat, rad):
    """Innerhalb einer Ebene keine zwei Punkte unter 10 m für dieselbe Stelle."""
    from shapely.strtree import STRtree
    pts = _pts(hz, kat)
    tree = STRtree(pts)
    doppelt = [p for i, p in enumerate(pts) if any(j != i and pts[j].distance(p) < rad * M for j in tree.query(p.buffer(rad * M)))]
    assert not doppelt, (kat, len(doppelt), doppelt[:3])


def test_alle_stellen_in_muenchen(hz):
    """Jede Stelle (außer Autobahn-Baustellen und Kreiseln im Umland) liegt in einem der 25 Stadtbezirke."""
    assert all(1 <= f["properties"]["z"] <= 25 for f in hz if f["properties"]["k"] not in ("abau",) + UMLAND_KATS)


def test_zebra_auf_kfz_strasse(hz, strassen):
    """Zebrastreifen liegen auf einer Kfz-Straße (nicht auf Parkplatz, Betriebsgelände oder Weg)."""
    weg = [p for p in _pts(hz, "zebra") if _naechste_strasse(strassen, p, 12) is None]
    assert not weg, weg[:5]


@pytest.mark.parametrize("kat,filt", [("vfa", {}), ("stop", {"q": "foto"}), ("stop", {"q": None}), ("vfs", {}),
                                      ("engstelle", {})])
def test_schilder_nicht_auf_autobahn_oder_abseits(hz, strassen, kat, filt):
    """Stopp-, Vorfahrt-achten-, Vorfahrtstraße- und Engstellen-Schilder in der Stadt: Kfz-Straße höchstens 15 m entfernt,
    keine Autobahn-Fahrbahn (dort gehören sie zu einer Parallelstraße oder sind Fehlerkennungen; Rampen sind erlaubt).
    Umland-Stellen (z = 0) prüft build.py gegen das Umlandnetz, roads.json enthält nur die Stadt."""
    schlecht = []
    from shapely.geometry import shape
    for p in [shape(f["geometry"]) for f in hz if f["properties"]["k"] == kat and f["properties"]["z"] > 0
              and all(f["properties"].get(a) == b for a, b in filt.items())]:
        r = _naechste_strasse(strassen, p, 16)
        if r is None or (r["c"] == 0 and not r.get("l")):
            schlecht.append(p)
    assert not schlecht, (kat, len(schlecht), schlecht[:3])


def test_kreisel_nur_echte_kreisverkehre(hz):
    """Kreisförmige Plätze ohne Zeichen 215 (OSM junction=circular, z. B. Karolinenplatz) sind kein Kreisverkehr."""
    from shapely.geometry import LineString, shape
    path = os.path.join(os.path.dirname(__file__), "..", "pipeline", "osm", "osm_muenchen.json")
    with open(path, encoding="utf-8") as fh:
        osm = json.load(fh)
    ways = osm["ways"] + osm.get("kreisel_umland", {}).get("ways", [])
    circ = [LineString(w["c"]) for w in ways if w["t"].get("junction") == "circular" and len(w["c"]) > 1]
    assert circ
    kr = [shape(f["geometry"]) for f in hz if f["properties"]["k"] == "kreisel"
          and not {"foto", "osm215"} & set(f["properties"]["qu"].split(","))]
    assert kr
    assert not [k for k in kr for c in circ if k.distance(c.interpolate(0.5, normalized=True)) < 3 * M]


def test_kreisel_quellen(hz, meta):
    """Jeder Kreisel stammt aus OSM (junction=roundabout) oder ist ein Overture-Ring mit Zeichen 215 in 40 m."""
    kr = [f["properties"] for f in hz if f["properties"]["k"] == "kreisel"]
    for p in kr:
        q = set(p["qu"].split(","))
        assert "osm" in q or ("overture" in q and q & {"foto", "osm215"}), p
        assert 6 <= p["d"] <= 200, p
        assert p["why"].startswith(("Kreisverkehr", "Kreisförmiger Platz")), p
        if "osm" not in q:
            assert "geschätzt" in p["why"], p
    # Stichprobe aus dem PR: >90 % der Kreisel bestätigt eine zweite Quelle (Overture-Ring oder Zeichen 215)
    assert sum(1 for p in kr if set(p["qu"].split(",")) - {"osm"}) >= 0.9 * len(kr)
    assert sum(1 for p in kr if p["z"] > 0) >= 12  # Stadtgebiet: München hat wenige Kreisel
    assert sum(1 for p in kr if p["z"] == 0) >= 200  # Umland


def test_kreisel_nicht_doppelt(hz):
    """Ein Kreisel = ein Ring: keine zwei Kreisel-Mittelpunkte unter 30 m, kein Mini-Kreisel im Ring,
    keine zwei Mini-Kreisel unter 10 m."""
    from shapely.geometry import shape
    from shapely.strtree import STRtree
    kr = [shape(f["geometry"]).centroid for f in hz if f["properties"]["k"] == "kreisel"]
    mini = _pts(hz, "minikreisel")
    t = STRtree(kr)
    doppelt = [p for i, p in enumerate(kr) if any(j != i and kr[j].distance(p) < 30 * M for j in t.query(p.buffer(30 * M)))]
    assert not doppelt, doppelt[:3]
    assert not [p for p in mini if any(kr[j].distance(p) < 10 * M for j in t.query(p.buffer(10 * M)))]
    tm = STRtree(mini)
    assert not [p for i, p in enumerate(mini) if any(j != i and mini[j].distance(p) < 10 * M for j in tm.query(p.buffer(10 * M)))]


def test_rundplatz(hz):
    """Runde Plätze ohne Zeichen 215: nur Stadt, nicht zugleich Kreisel, bekannte Plätze dabei, Text ehrlich."""
    from shapely.geometry import shape
    rp = [f for f in hz if f["properties"]["k"] == "rundplatz"]
    namen = {f["properties"].get("n") for f in rp}
    assert {"Karolinenplatz", "Pariser Platz", "Effnerplatz"} <= namen, namen
    kr = [shape(f["geometry"]).centroid for f in hz if f["properties"]["k"] == "kreisel"]
    for f in rp:
        p = f["properties"]
        assert p["z"] > 0 and "Zeichen 215" in p["why"] and "kein Kreisverkehr" in p["why"], p
        c = shape(f["geometry"]).centroid
        assert not [k for k in kr if k.distance(c) < 30 * M], p


def test_minikreisel_bestaetigt_oder_gekennzeichnet(hz):
    """Mini-Kreisel ohne Zeichen 215 (Foto oder OSM) sind als „nicht bestätigt“ markiert; keiner liegt
    unbestätigt in einer Spielstraße (dort sind es Pflanzinseln, z. B. Preßburger Straße)."""
    from shapely.geometry import shape
    from shapely.strtree import STRtree
    mini = [f for f in hz if f["properties"]["k"] == "minikreisel"]
    for f in mini:
        p = f["properties"]
        bestaetigt = bool({"foto", "osm215"} & set(p["qu"].split(",")))
        assert bestaetigt != bool(p.get("nb")), p
        if p.get("nb"):
            assert "nicht bestätigt" in p["why"], p
    sp = [shape(f["geometry"]) for f in hz if f["properties"]["k"] in ("spiel", "spielf")]
    t = STRtree(sp)
    pts = [shape(f["geometry"]) for f in mini if f["properties"].get("nb") and f["properties"]["z"] > 0]
    assert not [p for p in pts if any(sp[i].distance(p) < 3 * M for i in t.query(p.buffer(3 * M)))]


# ---------- Format der aufgeteilten Daten (#3: schneller Start, Laden je Thema) ----------
WOHN = (6, 7)  # Straßenklassen residential, living_street (pipeline/build.py CAR)


def test_hazards_aufgeteilt(meta):
    """Keine große hazards.json mehr; jede Kategorie hat genau eine Datei, jede Datei nur ihre Kategorie."""
    assert not os.path.exists(os.path.join(DATA, "hazards.json"))
    dateien = sorted(f[:-5] for f in os.listdir(os.path.join(DATA, "hz")) if f.endswith(".json"))
    assert dateien == sorted(meta["teile"])
    for k in meta["teile"]:
        d = load(f"hz/{k}.json")
        assert d["type"] == "FeatureCollection" and d["erstellt"] == meta["erstellt"], k
        assert d["features"] and {f["properties"]["k"] for f in d["features"]} == {k}, k


def test_index_zaehlt_wie_daten(meta, hz):
    """Chips und „Alle Themen“ zählen aus meta.json, ohne die Kategorie zu laden: muss zu den Daten passen."""
    import collections
    n = collections.Counter((f["properties"]["k"], str(f["properties"].get("z", 0))) for f in hz)
    for k, bz in meta["anzahl_bezirk"].items():
        for z, c in bz.items():
            assert n[(k, z)] == c, (k, z, c, n[(k, z)])
    assert sum(sum(bz.values()) for bz in meta["anzahl_bezirk"].values()) == len(hz)


def test_suchindex(meta, hz):
    """suche.json: je Kategorie [Name, Anzahl] bzw. [Name, Anzahl, 1] für Linien; deckt alle Namen ab."""
    import collections
    s = load("suche.json")
    assert sorted(s) == sorted(meta["teile"])
    n = collections.Counter((f["properties"]["k"], f["properties"]["n"]) for f in hz if f["properties"].get("n"))
    for k, rows in s.items():
        assert len({r[0] for r in rows}) == len(rows), k
        for r in rows:
            assert len(r) in (2, 3) and n[(k, r[0])] == r[1], (k, r)
    assert sum(r[1] for rows in s.values() for r in rows) == sum(n.values())


def test_strassen_aufgeteilt():
    """Erstes Kartenbild nur mit Hauptstraßen; Wohnstraßen extra und ohne Überschneidung."""
    haupt, wohn = load("roads.json")["features"], load("roads_wohn.json")["features"]
    assert haupt and wohn
    assert not any(f["properties"]["c"] in WOHN for f in haupt)
    assert all(f["properties"]["c"] in WOHN for f in wohn)


def test_startdaten_klein():
    """Startdaten (ohne Kompression): Index, Hauptstraßen, Rechts vor links. Grundkarte lädt daneben."""
    mb = sum(os.path.getsize(os.path.join(DATA, f)) for f in ("meta.json", "roads.json", "hz/rvl.json")) / 1e6
    assert mb < 3, f"Startdaten {mb:.1f} MB"


def test_ampel_ein_punkt_je_kreuzung(hz, meta):
    """Ampeln: ein Punkt je Kreuzung statt je Zufahrt. Die Stadt zählt rund 1160 Ampelanlagen (WFS lsa_opendata);
    OSM hat zusätzlich Fußgängerampeln, deshalb etwas mehr, aber nicht mehr das Doppelte wie vor Sprint 6 (3384)."""
    assert 1200 <= meta["anzahl"]["ampel"] <= 2200


def test_stopp_umland(hz):
    """Stoppschilder im Umland (z = 0): aus OSM und von Fotos (mit passender Blickrichtung), im Umland-Rechteck."""
    um = [f["properties"] for f in hz if f["properties"]["k"] == "stop" and f["properties"]["z"] == 0]
    assert sum(1 for p in um if p.get("q") == "foto") >= 150
    assert sum(1 for p in um if not p.get("q")) >= 300
    stadt = [f["properties"] for f in hz if f["properties"]["k"] == "stop" and f["properties"]["z"] > 0]
    assert len(stadt) >= 100


def test_richtung_modul():
    """richtung.pruefe: Schild längs zur Straße mit Kreuzung voraus ist ok, quer oder mit Kreuzung im Rücken nicht."""
    import sys
    sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "pipeline"))
    import richtung as R
    from shapely.geometry import LineString, Point
    from shapely.strtree import STRtree
    m = R.m2d(1)
    # Straße Nord-Süd, Kreuzung 30 m nördlich des Schilds
    road = [LineString([(11.5, 48.1), (11.5, 48.1 + 100 * m)])]
    k = [Point(11.5, 48.1 + 50 * m)]
    p = Point(11.5 + 4 * m, 48.1 + 20 * m)
    rt, kt = STRtree(road), STRtree(k)
    assert R.pruefe(p, 180, road, rt, k, kt) == "ok"  # Schild zeigt nach Süden, Fahrer fährt nach Norden
    assert R.pruefe(p, 0, road, rt, k, kt) == "kreuzung_hinten"
    assert R.pruefe(p, 90, road, rt, k, kt) == "quer"
