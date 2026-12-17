# Gefahrstellen München

Straßenkarte von ganz München für Fahrschüler: Schwachstelle wählen (Rechts vor links, Spielstraßen, Einbahnstraßen, Tempo, Tram, Kinder, Baustellen, Unfälle …) und alle passenden Stellen im Netz sehen, dazu das geschätzte Prüfgebiet rund um die Prüfstellen.

> Kein Ersatz für die Fahrschule. Angaben ohne Gewähr; was mit „geschätzt“ oder „lückenhaft“ markiert ist, wurde aus offenen Daten berechnet. Verbindlich sind StVO und die Schilder vor Ort.

## Loslegen

```bash
pip install -r requirements.txt && npm ci
cd pipeline && python fetch_overture.py && python fetch_open.py && python build.py && cd ..
python -m pytest -q tests && node tests/validate_style.mjs
npm run serve   # http://localhost:8080
```

Die App ist eine statische Seite (`web/`): kein Server, kein Konto, kein Tracking. Production ist `main` und wird automatisch auf GitHub Pages veröffentlicht.

## Dokumentation

- Architektur: `docs/ARCHITEKTUR.md`
- Datenquellen, Aktualität, Lücken: `docs/DATENKATALOG.md`
- Lizenzpflichten und ODbL-Share-Alike: `docs/LIZENZEN.md`
- Release-Plan und Checkliste: `docs/RELEASE.md`
- Regeln für Agents und Branches: `CLAUDE.md`
- Quellen, Datenschutz, Impressum in der App: `web/info.html`

## Lizenz

- Programmcode: MIT, siehe `LICENSE`.
- Aufbereitete Daten (`web/data/`, `pipeline/osm/`, `pipeline/mapillary/`, `pipeline/gtfs/`): enthalten Daten aus OpenStreetMap und stehen als abgeleitete Datenbank unter der ODbL 1.0; Mapillary-Anteile unter CC BY-SA 4.0. Namensnennungen der Quellen siehe `docs/LIZENZEN.md`.
- Mitgelieferte Fremdsoftware: MapLibre GL JS (BSD 3-Clause, `web/vendor/LICENSE-maplibre-gl.txt`), Schrift Noto Sans (SIL OFL 1.1, `web/fonts/OFL.txt`).

Kartendaten © OpenStreetMap-Mitwirkende, Overture Maps Foundation, © Mapillary, Landeshauptstadt München, Statistische Ämter des Bundes und der Länder, MVV, Die Autobahn GmbH des Bundes, OpenHolidays API.
