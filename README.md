# Gefahrstellen München

Straßenkarte von ganz München für Fahrschüler: Schwachstelle wählen (Rechts vor links, Spielstraßen, Einbahnstraßen, Tempo, Tram, Kinder, Baustellen, Unfälle …) und alle passenden Stellen im Netz sehen.

```bash
pip install -r requirements.txt && npm install
cd pipeline && python fetch_overture.py && python fetch_open.py && python build.py && cd ..
python -m pytest -q tests && node tests/validate_style.mjs
npm run serve   # http://localhost:8080
```

Architektur: `docs/ARCHITEKTUR.md` · Regeln für Agents und Branches: `CLAUDE.md`
