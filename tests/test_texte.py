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
