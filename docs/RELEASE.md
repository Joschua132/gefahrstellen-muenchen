# Release-Plan und Checkliste

Stand 20.12.2026. `main` = Production: jeder Merge nach `main` veröffentlicht `web/` über `.github/workflows/deploy.yml` auf GitHub Pages. Release 1 (#45) liegt bereits auf `main`, noch ohne Quellen-Seite, Datenschutz und Impressum. Diese Punkte gehen mit dem nächsten Release nach `main`; bis dahin die Pages-Adresse nicht öffentlich bewerben.

## Umgebungen

| Umgebung | Branch | Adresse | Zweck |
|---|---|---|---|
| Lokal / Vorschau | Feature-Branch | `python3 -m http.server` in `web/`, Claude-Vorschau | Entwickeln, ohne geheime Schlüssel |
| **Staging** (Test) | `dev` | https://joschua132.github.io/gefahrstellen-muenchen/staging/ | Echter Test vor dem Release: gleiche Domain, gleiche Schlüssel wie Production, oranges Band „Test-Version“, nicht in Suchmaschinen |
| **Production** | `main` | https://joschua132.github.io/gefahrstellen-muenchen/ | Die veröffentlichte App |

Jeder Push auf `dev` oder `main` baut beide Umgebungen neu (`.github/workflows/deploy.yml`), erst nach grünen Tests. Einmalig nötig: Settings → Pages → Source „GitHub Actions“ und Settings → Environments → `github-pages` → Deployment branches: `main` und `dev`.

## Ablauf eines Releases

1. Feature-PRs nach `dev` (CI grün, Manager-Review). Danach ist die Änderung automatisch auf Staging.
2. Auf Staging testen: Handy und Desktop, Abschnitt „Nach dem Deploy“ sinngemäß, dazu alles, was Schlüssel braucht (Verkehr live).
3. Manager schlägt Release-PR `dev` → `main` vor, mit Liste der Änderungen und Datenstand (Overture-Release, Feed-Version MVV, Datum OSM).
4. Checkliste unten abhaken, Ommid (Product Owner) gibt frei, erst dann Merge.
5. Nach dem Deploy: Pages-URL auf Handy und Desktop öffnen, Abschnitt „Nach dem Deploy“ prüfen.
6. Tag setzen (siehe Versionierung).

## Checkliste vor dem Merge nach `main`

**Recht**
- [ ] Impressum und Verantwortlicher im Datenschutz ausgefüllt: `[NAME]`, `[ADRESSE]`, `[E-MAIL]` in `web/info.html` (`node tests/validate_style.mjs` meldet verbleibende Platzhalter). Eine ladungsfähige Anschrift ist nötig, kein Postfach; eine Impressum-Service-Adresse ist möglich, wenn dort Post zuverlässig ankommt.
- [ ] Rechtsgrundlage geprüft: Für ein frei zugängliches, nicht nur privates Angebot gilt § 18 Abs. 1 MStV (Name und Anschrift). § 5 DDG (Name, Anschrift, E-Mail, schnelle Kontaktmöglichkeit) gilt zusätzlich, sobald das Angebot „geschäftsmäßig“ ist, z. B. mit Werbung, Affiliate-Links, Spendenaufruf oder als Teil einer Fahrschule. Bei redaktionellen Inhalten (Blog, Nachrichten) zusätzlich ein Verantwortlicher nach § 18 Abs. 2 MStV. Im Zweifel einmal rechtlich prüfen lassen.
- [ ] Datenschutz stimmt mit dem Code überein: keine neuen externen Abrufe, Schriften oder Skripte (Test in `validate_style.mjs`); kommt ein Service Worker (PWA), Abschnitt „Gespeicherte Einstellungen“ um den Cache-Speicher ergänzen.
- [ ] Lizenz-Entscheidungen aus `docs/LIZENZEN.md` getroffen (Code-Lizenz, Mapillary-Anteile, Autobahn GmbH).
- [ ] Neue Datenquellen seit dem letzten Release stehen im Datenkatalog und auf `web/info.html`.
- [ ] TomTom-Schlüssel abgesichert: im TomTom-Developer-Portal auf die Domain `joschua132.github.io` beschränkt (der Schlüssel steht in `config.js` öffentlich lesbar); Repo-Secret `TOMTOM_KEY` gesetzt; Tageskontingent im Portal im Blick.

**Technik**
- [ ] CI grün auf `dev`: `python -m pytest -q tests` und `node tests/validate_style.mjs`.
- [ ] Datenstand aktuell (letzter `data/auto-refresh`-PR gemerged, Datum in `web/data/meta.json`).
- [ ] Datengröße geprüft: `web/data` nicht deutlich größer als im letzten Release.
- [ ] Echte Geräte: mindestens ein älteres Android (Chrome) und ein iPhone (Safari), dazu Desktop Firefox und Chrome. Prüfen: Laden über Mobilfunk, Standort-Knopf, Chips, Prüfgebiet, Dunkelmodus, Info-Dialog mit Link auf die Quellen-Seite, Karten-Attribution sichtbar.

## Nach dem Deploy
- [ ] Startseite, `info.html`, `fonts/OFL.txt`, `vendor/LICENSE-maplibre-gl.txt` erreichbar.
- [ ] Baustellen live (Stadt und Autobahn) laden, sonst Rückfall auf gespeicherten Stand.
- [ ] „Verkehr live“ im Prüfgebiet zeigt Stau-Farben auf der veröffentlichten Seite (Schlüssel aktiv, Domain-Beschränkung greift).
- [ ] Release-Notiz im GitHub-Release mit Datenstand.

## Domain
GitHub Pages läuft zuerst unter `joschua132.github.io/gefahrstellen-muenchen`. Eigene Domain (z. B. `.de`, ca. 5–15 € im Jahr) später per CNAME-Datei in `web/` und DNS-Eintrag; HTTPS über Pages einschalten.

## Feedback-Kanal
GitHub Issues mit Vorlage „Stelle falsch“ (Ort, Kategorie, was stimmt nicht, Foto optional) und eine E-Mail-Adresse für Leute ohne GitHub-Konto. Issue #29 (Lernende bestätigen Stellen) ist der spätere Ausbau. Fehler in Kartendaten möglichst an der Quelle beheben (OpenStreetMap bearbeiten), dann kommen sie über den täglichen Datenabruf zurück.

## Monitoring ohne Tracking
- Keine Analyse-Dienste, keine Zähl-Pixel. Verfügbarkeit: ein geplanter GitHub-Actions-Job (z. B. stündlich) ruft die Pages-URL und `data/meta.json` ab und öffnet bei Fehler ein Issue.
- Datenaktualität: `data-refresh.yml` schreibt Ausfälle in den PR-Text; bleibt der PR mehrere Tage aus, prüft der Manager den Lauf.
- Fehler im Browser: nur über Rückmeldungen der Nutzer. Grobe Besucherzahlen bietet GitHub Pages nicht; wenn gewünscht, später ein selbst gehostetes, cookieloses Zählwerk, dann Datenschutz anpassen.

## Datenupdates
Täglich 04:30 UTC als PR von `data/auto-refresh` nach `dev` (Details im Datenkatalog). Der Zeitplan läuft erst, wenn `data-refresh.yml` auf `main` liegt. Daten-Updates gehen gesammelt mit dem nächsten Release nach `main`, bei dringenden Korrekturen als eigenes Release.

## Versionierung
Kalenderversionen `JJJJ.MM.N` als Git-Tag auf `main` (z. B. `2026.12.1`), dazu ein GitHub-Release mit Änderungen und Datenstand. Die Version steht im Info-Dialog, sobald der Frontend-Agent sie aus `meta.json` anzeigt.

## App-Stores später
| Weg | Was | Kosten | Aufwand |
|---|---|---|---|
| PWA | Installierbar aus dem Browser („Zum Startbildschirm“), offline mit Service Worker (Frontend-Agent baut das gerade) | keine | gering |
| TWA (Android) | PWA als App im Google Play Store (Bubblewrap/PWABuilder), Digital Asset Links auf der Domain nötig, also eigene Domain | Google-Play-Konto einmalig 25 US-$; neue private Konten müssen vor der Freigabe einen geschlossenen Test mit mindestens 12 Testern über 14 Tage machen | 1–2 Tage |
| Capacitor (iOS und Android) | Web-App in nativer Hülle; Apple verlangt Mehrwert gegenüber einer Website (Richtlinie 4.2), z. B. Offline-Karte, Standort-Hinweise | Apple Developer Program 99 US-$ im Jahr, ein Mac für den Build (oder Cloud-Build), Google 25 US-$ einmalig | 1–2 Wochen |

In den Stores erscheint der Anbieter mit Namen und je nach Konto mit Adresse (EU-Recht für digitale Dienste, „Trader“-Status). Vor einem Store-Release Datenschutz um die Store-Angaben ergänzen.
