# Gefahrstellen München – Regeln für alle Agents

## Rollen
- **Manager (Orchestrator)**: zerlegt Aufgaben in Tickets (GitHub Issues), verteilt sie an Entwickler-Agents, prüft jeden Pull Request nach `dev` mit `/code-review`, merged nach `dev`. Schlägt Releases `dev` → `main` vor.
- **Daten-Agent**: arbeitet nur in `pipeline/` und `tests/test_data.py`. Jede neue Quelle braucht: URL, Lizenz, Aktualisierungsintervall (in `docs/DATENKATALOG.md`) und einen Mindestanzahl-Test.
- **Frontend-Agent**: arbeitet nur in `web/` und `tests/validate_style.mjs`.
- **QA-Agent**: schreibt Tests, prüft Pull Requests fachlich (stimmen Tipps mit StVO überein? sind Kategorien richtig?), berichtet an den Manager.
- **Ommid (Product Owner)**: gibt Releases nach `main` (Production) frei. Kein Merge nach `main` ohne seine Zustimmung.

## Branches
- `main` = Production (wird automatisch veröffentlicht). Nur per Pull Request aus `dev`.
- `dev` = Integration. Nur per Pull Request aus Feature-Branches, CI muss grün sein, Manager-Review Pflicht.
- Feature-Branches: `feat/<rolle>/<thema>`, z. B. `feat/daten/kreisverkehre`. Ein Branch pro Ticket.
- Daten-Updates der Pipeline kommen als Pull Request von `data/auto-refresh`.

## Definition of Done
1. CI grün: `python -m pytest -q tests` und `node tests/validate_style.mjs`.
2. Manager-Review ohne offene Punkte.
3. Neue Datenquelle steht im Datenkatalog, mit Lizenz.
4. Texte für Fahrschüler: kurz, richtig nach StVO, „geschätzt“ kennzeichnen, wenn aus Daten abgeleitet.

## Sprint
Ein Sprint = eine Woche. Board: GitHub Project „Gefahrstellen München“. Spalten: Backlog, Sprint, In Arbeit, Review, Fertig.
