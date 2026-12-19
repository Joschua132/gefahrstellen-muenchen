"""QA: Erklärtexte für Fahrschüler (web/app.js, Objekt C).

Prüft die Definition of Done aus CLAUDE.md: aus Daten abgeleitete Ebenen sind als
„geschätzt“ bzw. „lückenhaft“ gekennzeichnet, jede Verkehrs-Kategorie hat einen Tipp,
Paragraphen sind einheitlich zitiert, und bekannte Fehlaussagen tauchen nicht wieder auf.
"""
import os
import re

import pytest

APP = os.path.join(os.path.dirname(__file__), "..", "web", "app.js")
ENTRY = re.compile(r"^\s*(\w+):\{t:'([^']*)',c:'[^']*',why:'([^']*)',tip:'([^']*)'", re.M)

# Ebenen, die nicht direkt gemessen, sondern aus Daten abgeleitet werden
ABGELEITET = {"rvl": "geschätzt", "tramhalt": "geschätzt", "vorfahrt": "lückenhaft", "zeit": "geschätzt", "grenze": "geschätzt", "gruenpfeil": "lückenhaft", "abbiegen": "lückenhaft", "dichte": "geschätzt"}
# Kategorien ohne festen Tipp (Text kommt aus der Quelle oder dem Einzelfall)
OHNE_TIPP = {"unfall", "beleg", "fsunfall", "tuev"}


@pytest.fixture(scope="module")
def cats():
    with open(APP, encoding="utf-8") as fh:
        src = fh.read()
    block = src[src.index("const C = {"):src.index("};", src.index("const C = {"))]
    found = {m[1]: {"t": m[2], "why": m[3], "tip": m[4]} for m in ENTRY.finditer(block)}
    assert len(found) >= 25, "Kategorien in app.js nicht gefunden"
    return found


@pytest.mark.parametrize("cat,wort", ABGELEITET.items())
def test_abgeleitet_gekennzeichnet(cats, cat, wort):
    assert wort in cats[cat]["t"], f"{cat}: Titel muss „{wort}“ enthalten"


def test_jede_kategorie_hat_tipp(cats):
    leer = [k for k, v in cats.items() if k not in OHNE_TIPP and not v["tip"].strip()]
    assert not leer, f"ohne Tipp: {leer}"


def test_paragraphen_einheitlich(cats):
    for k, v in cats.items():
        for txt in (v["why"], v["tip"]):
            for m in re.finditer(r"§\S", txt):
                pytest.fail(f"{k}: Paragraph ohne Leerzeichen: {txt[max(0, m.start() - 10):m.end() + 10]}")
            assert "StVo" not in txt, f"{k}: Schreibweise StVO"


def test_tram_hat_nicht_pauschal_vorrang(cats):
    # Straßenbahnen haben an Kreuzungen keinen generellen Vorrang (nur § 19, § 9 Abs. 3)
    assert not cats["tramx"]["tip"].startswith("Tram hat Vorrang")
    assert "§ 19" in cats["tramx"]["tip"] and "§ 9 Abs. 3" in cats["tramx"]["tip"]


def test_kreisel_kein_blinken_beim_einfahren(cats):
    assert "Einfahren nicht blinken" in cats["kreisel"]["tip"]


def test_schrittgeschwindigkeit_an_haltendem_bus(cats):
    assert "Schrittgeschwindigkeit" in cats["bus"]["tip"] and "Gegenverkehr" in cats["bus"]["tip"]


# --- QA-Runde 2 (feat/qa/stvo-texte): Paragraphen und Zeichen gegen StVO 2013 geprüft ---

@pytest.fixture(scope="module")
def src():
    with open(APP, encoding="utf-8") as fh:
        return fh.read()


def test_kein_paragraph_9a(src):
    # § 9a gibt es in der StVO 2013 nicht mehr; Kreisverkehr: § 8 Abs. 1a und Zeichen 215
    assert "§ 9a" not in src


def test_kreisel_paragraph_und_zeichen(cats):
    assert "§ 8 Abs. 1a" in cats["kreisel"]["tip"] and "Zeichen 215" in cats["kreisel"]["tip"]
    assert "Zeichen 215" in cats["minikreisel"]["tip"]


def test_tunnel_zeichen_327(cats):
    # Abblendlicht und Wendeverbot im Tunnel stehen bei Zeichen 327, nicht in § 17
    tip = cats["tunnel"]["tip"]
    assert "Zeichen 327" in tip and "§ 17" not in tip and "wenden" in tip


@pytest.mark.parametrize("cat", ["vorfahrt", "vfs"])
def test_vorfahrtstrasse_endet_auch_an_205_206(cats, cat):
    assert "205, 206 oder 307" in cats[cat]["tip"]


def test_vorfahrt_abknickend_nicht_paragraph_9(cats):
    assert "§ 9 Abs. 1" not in cats["vorfahrt"]["tip"] and "Zeichen 306" in cats["vorfahrt"]["tip"]


def test_ampel_gruenpfeil_schild_nicht_lichtpfeil(cats):
    tip = cats["ampel"]["tip"]
    assert "Grünpfeil-Schild" in tip and "leuchtender grüner Pfeil" in tip and "§ 37 Abs. 2 Nr. 1" in tip


def test_gruenpfeil_nur_rechter_fahrstreifen(cats):
    tip = cats["gruenpfeil"]["tip"]
    assert "rechten Fahrstreifen" in tip and "Haltlinie" in tip and "§ 37 Abs. 2 Nr. 1" in tip


@pytest.mark.parametrize("cat", ["bus", "busfahrbahn", "schule"])
def test_bus_warnblinker_gegenverkehr_derselben_fahrbahn(cats, cat):
    tip = cats[cat]["tip"]
    assert "Schrittgeschwindigkeit" in tip and "Gegenverkehr auf derselben Fahrbahn" in tip
    assert "innerorts" not in tip  # § 20 Abs. 5 gilt nicht nur innerorts


def test_bus_paragraph_mit_absatz(cats):
    assert "§ 20 Abs. 3 bis 5" in cats["bus"]["tip"]
    assert "§ 20 Abs. 2" in cats["tramhalt"]["tip"]


def test_vorfahrt_gewaehren_wortlaut_paragraph_8(cats):
    tip = cats["vfa"]["tip"]
    assert "wesentlich behindert" in tip and "§ 8 Abs. 2" in tip
    assert "weder warten noch bremsen" not in tip
    assert "Zeichen 205" in cats["vfa"]["why"]


def test_stoppschild_ohne_haltlinie(cats):
    tip = cats["stop"]["tip"]
    assert "Zeichen 206" in tip and "ohne Haltlinie" in tip


def test_fahrradstrasse(cats):
    tip = cats["fahrrad"]["tip"]
    assert "Zeichen 244.1" in tip and "30 km/h" in tip and "1,5 m" in tip
    assert "Vorfahrt" in tip  # Fahrradstraße hat ohne Schild keine Vorfahrt
    assert "Tempo bestimmt" not in tip


def test_bahnuebergang_gelb_und_ueberholverbot(cats):
    tip = cats["bue"]["tip"]
    assert "Gelb" in tip and "nicht überholen" in tip and "§ 19" in tip


def test_zebrastreifen_paragraph_26(cats):
    tip = cats["zebra"]["tip"]
    assert "§ 26" in tip and "Fußgänger" in tip and "Nicht überholen" in tip
    assert not tip.startswith("Wer erkennbar")


def test_tempo30zone_paragraph_45(cats):
    assert "§ 45 Abs. 1c" in cats["t30zone"]["tip"] and "Zeichen 274.1" in cats["t30zone"]["tip"]
    assert "§ 45 Abs. 1c" in cats["tempo"]["tip"] and "§ 3 Abs. 3" in cats["tempo"]["tip"]


@pytest.mark.parametrize("cat", ["spiel", "spielf"])
def test_spielstrasse_zeichen_325_1(cats, cat):
    assert "Zeichen 325.1" in cats[cat]["tip"] and "§ 10" in cats[cat]["tip"]


def test_fussgaengerzone_zeichen_242_1(cats):
    assert "Zeichen 242.1" in cats["fuzo"]["tip"]


def test_engstelle_zeichen_208(cats):
    tip = cats["engstelle"]["tip"]
    assert "Zeichen 208" in tip and "Fahrtrichtung" in tip and "§ 6" in tip


def test_tram_laengsverkehr(cats):
    tip = cats["tramstr"]["tip"]
    assert "§ 2 Abs. 3" in tip and "§ 9 Abs. 1" in tip


def test_pruefgebiet_keine_ueberzogene_aussage(cats):
    assert "fast jeder" not in cats["zeit"]["tip"]


# --- QA-Runde 3 (feat/qa/release-vorbereitung) ---

def test_minikreisel_ohne_schild_rechts_vor_links(cats):
    # Mini-Kreisel in OSM sind nicht immer mit Zeichen 215/205 beschildert; dann gilt § 8 Abs. 1
    tip = cats["minikreisel"]["tip"]
    assert "rechts vor links" in tip and "Zeichen 215" in tip


def test_bahnuebergang_geschlossene_schranke(cats):
    assert "geschlossener Schranke" in cats["bue"]["tip"]


def test_rvl_von_links_vorlassen(cats):
    assert "muss dich lassen" not in cats["rvl"]["tip"]


def test_tram_einordnen_auf_gleisen_kein_widerspruch(cats):
    # § 9 Abs. 1 erlaubt das Einordnen auf Schienen, wenn keine Tram behindert wird: kein pauschales „Nie anhalten“
    tip = cats["tramstr"]["tip"]
    assert "Nie auf den Gleisen" not in tip and "durchfahren lassen" in tip


def test_minikreisel_paragraphen(cats):
    tip = cats["minikreisel"]["tip"]
    assert "§ 8 Abs. 1a" in tip and "§ 8 Abs. 1 StVO" in tip


def test_fussgaengerzone_wortlaut(cats):
    # Zeichen 242.1: Fußgänger weder gefährden noch behindern
    assert "weder gefährden noch behindern" in cats["fuzo"]["tip"]


# --- Runde Plätze ohne Zeichen 215 (feat/daten/kreisel-plaetze) ---

def test_rundplatz_kein_kreisverkehr(cats):
    # Ohne Zeichen 215 gelten nicht die Kreisverkehrsregeln, sondern Ampel, Schilder oder rechts vor links
    c = cats["rundplatz"]
    assert "kein Kreisverkehr" in c["t"] and "Zeichen 215" in c["why"]
    assert "§ 8 Abs. 1a" in c["tip"] and "rechts vor links" in c["tip"] and "§ 8 Abs. 1 StVO" in c["tip"]
    assert "Einfahren nicht blinken" not in c["tip"] and "§ 9 Abs. 1" in c["tip"]
    assert "§ 9a" not in c["tip"]  # gibt es in der StVO nicht
