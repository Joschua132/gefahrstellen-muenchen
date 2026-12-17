# Datenkatalog

Jede Quelle der App mit Inhalt, Zugriff, Aktualität und Lizenz. Neue Quellen kommen nur mit Eintrag hier in die Pipeline.

Stand des Katalogs: 16.12.2026, Overture-Release `2026-11-18.0`. Das Repo ist öffentlich, deshalb müssen alle Namensnennungen aus der letzten Spalte auch in der App sichtbar sein: Karten-Attribution in `web/app.js` und Quellen-Seite `web/info.html` (geprüft in `tests/validate_style.mjs`). Lizenzpflichten und ODbL-Share-Alike: `docs/LIZENZEN.md`.

| Ebene in der App | Quelle | Zugriff | Aktualität | Lizenz / Namensnennung |
|---|---|---|---|---|
| Straßennetz, Straßennamen, Tempo, Einbahnstraßen, Tunnel, Auffahrten | Overture Maps `transportation/segment` (aus OpenStreetMap) | S3 `overturemaps-us-west-2`, GeoParquet, Filter auf Bounding Box | monatlich | ODbL, „© OpenStreetMap-Mitwirkende“ |
| Ampeln, Zebrastreifen, Stoppschilder, Vorfahrt-Schilder, Bushaltestellen, Tram-Haltepunkte, Bahnsteige | Overture Maps `base/infrastructure` | wie oben | monatlich | ODbL |
| Wasser, Parks, Spielplätze | Overture Maps `base/water`, `base/land_use` | wie oben | monatlich | ODbL |
| Schulen | Overture Maps `places/place` (Kategorien elementary/middle/high_school) | wie oben | monatlich | Places: überwiegend CDLA-Permissive 2.0, Anteile von Foursquare Apache 2.0 („Copyright 2024 Foursquare Labs, Inc.“) |
| Kitas | Stadt München, „Kita-Einrichtungen“ (Referat für Bildung und Sport) | CSV über opendata.muenchen.de | jährlich (Stand 1.4.2026) | dl-de/by-2-0 |
| Baustellen | Stadt München, Mobilitätsreferat, `mor_wfs:baustellen_opendata` | WFS geoportal.muenchen.de, GeoJSON, `srsName=EPSG:4326` | täglich, 4-Wochen-Fenster | dl-de/by-2-0 |
| Ampeln (amtlich, für Rechts-vor-links-Ausschluss) | `mor_wfs:lsa_opendata` | WFS | unregelmäßig | dl-de/by-2-0 |
| Fahrradstraßen | `mor_wfs:rad_fahrradstrassen_line` | WFS | unregelmäßig | dl-de/by-2-0 |
| Spielstraßen (amtliche Flächen) | `mor_wfs:fussver_verkehrsberuhigte_bereiche_flaechen_poly` | WFS | unregelmäßig | dl-de/by-2-0 |
| Tempo-30-Zonen | `mor_wfs:rad_rsp_tempo30zone_poly` (Status 2 = in Betrieb) | WFS | zuletzt 15.05.2026 | dl-de/by-2-0 |
| Fußgängerzonen | `mor_wfs:rad_rsp_fussg_zone` | WFS | unregelmäßig | dl-de/by-2-0 |
| Stadtbezirke | `gsm_wfs:vablock_stadtbezirk` | WFS | selten | dl-de/by-2-0 |
| Unfälle mit Verletzten | Unfallatlas der Statistischen Ämter, Filter AGS 09 1 62 000 | ZIP/CSV opengeodata.nrw.de | jährlich im Juli (2016–2025 verfügbar) | dl-de/by-2-0 |
| Unfallschwerpunkte (berechnet) | aus dem Unfallatlas: mindestens 15 Unfälle mit Verletzten in 40 m Umkreis, 2021–2025 | `build.py` | jährlich | dl-de/by-2-0, Statistische Ämter |
| Autobahn-Baustellen | Autobahn GmbH, `verkehr.autobahn.de/o/autobahn/{A}/services/roadworks` | JSON ohne Key | live | keine Lizenz angegeben, Quelle nennen |
| Kreisverkehre und Mini-Kreisel, Stadt **und Umland** (berechnet aus drei Quellen, `pipeline/kreisel.py`) | A: OpenStreetMap `junction=roundabout`-Wege und `highway=mini_roundabout`-Knoten, eigene Overpass-Abfrage per Rechteck `BBOX_UMLAND` aus `pipeline/config.py` (dynamisch gelesen), dazu Namen der Zufahrten und Knoten mit `traffic_sign` DE:215 (`fetch_osm.py`, Schlüssel `kreisel_umland`). B: Overture `segment_umland` (nur Kfz-Klassen, also ohne service/parking_aisle): Overture markiert Kreisel nicht (kein road_flag, keine subclass, Einbahn fehlt); erkannt werden geschlossene Flächen zwischen Straßen mit Rundheit 4πA/U² ≥ 0,95, Radius 6–40 m, ≥ 3 Zufahrten. C: Zeichen 215 von Mapillary (nur Stadtgebiet und Rand) und OSM. Feature-Feld `qu` nennt die Quellen (`osm`, `overture`, `foto`, `osm215`), `d` den Durchmesser in m, `why` die Herkunft | Overpass nur aus GitHub Actions (`osm-fetch.yml`, auch bei Änderung an `config.py`); Overture S3; Mapillary siehe unten | täglich mit der Datenpipeline (OSM), monatlich (Overture, Mapillary) | ODbL „© OpenStreetMap-Mitwirkende“; Mapillary CC BY-SA 4.0 |
| Vorfahrtstraßen, Vorfahrt-/Stopp-Schilder, Zebrastreifen, Busspuren, Verkehrsberuhigung (Schwellen, Verengungen), Grünpfeil (Zeichen 720), mehrspurige Abbiegestellen, Bushalte ohne Busbucht | OpenStreetMap über Overpass API (`pipeline/fetch_osm.py`), Gebiet AGS 09162000. Grünpfeil: Knoten mit `red_turn:right(=yes, auch :forward/:backward)` oder `traffic_sign` mit DE:720 (Rad-Grünpfeil `red_turn:right:bicycle` / Zeichen 721 zählt nicht). Abbiegen: `turn:lanes`, `turn:lanes:forward/backward` an Kfz-Straßen, mindestens 2 Fahrstreifen mit Links- oder Rechtspfeil, Punkt 12 m vor dem Wegende, nur wenn dort ein Overture-Knoten mit mindestens 3 Straßenarmen liegt (≤ 10 m). Bushalt auf der Fahrbahn: `highway=bus_stop` oder `public_transport=platform`+`bus=yes` mit `bus_bay=no`, oder höchstens 15 m neben einem Straßenabschnitt mit `bus_bay=no` und keinem mit Busbucht | Overpass, nur aus GitHub Actions erreichbar; Ergebnis liegt als `pipeline/osm/osm_muenchen.json` im Repo | täglich mit der Datenpipeline | ODbL, „© OpenStreetMap-Mitwirkende“ |
| Verkehrszeichen: Stopp (206), Vorfahrt gewähren (205), Vorfahrtstraße (306), Kinder (136), Engstellen (120/121/208); Tempo-Schilder (274) ergänzen das Tempo von Straßen ohne Tempo in Overture (`vs:1` in roads.json, Schild ≤ 20 m, eindeutige Straße, keine Autobahn/Spielstraße); Zeichen 102 bestätigt geschätzte Rechts-vor-links-Kreuzungen (`b:1`, Schild 10–120 m entfernt); Spielstraße als Rohdaten | Mapillary, automatisch auf Straßenfotos erkannt; Vektor-Kacheln `mly_map_feature_traffic_sign`, Zoom 14 (`pipeline/fetch_mapillary.py`) | nur aus GitHub Actions, braucht Repo-Secret `MAPILLARY_TOKEN`; Ergebnis liegt als `pipeline/mapillary/schilder_muenchen.json` im Repo | monatlich mit der Datenpipeline (am 1.), nur wenn das Secret gesetzt ist; zusätzlich bei Änderung am Abruf | CC BY-SA 4.0, „© Mapillary“ |
| Takt an Bus- und Tram-Halten: Abfahrten pro Stunde und Linien, Werktag 7–19 Uhr | MVV, „Soll-Fahrplandaten MVV-Gesamtnetz (GTFS)“, `https://www.mvv-muenchen.de/fileadmin/mediapool/developer/opendata/gesamt_gtfs.zip` (Datensatz auf opendata.muenchen.de); `pipeline/fetch_gtfs.py` wählt den Di/Mi/Do mit den meisten Fahrten in den nächsten 10 Wochen (Ferien und Feiertage fallen so heraus), zählt Abfahrten je Steig ohne Endhalt, nur Stadtgebiet; `build.py` ordnet jedem Bus-/Tram-Halt den nächsten Steig in 40 m zu | nur aus GitHub Actions erreichbar (`.github/workflows/gtfs-fetch.yml`); Ergebnis liegt als `pipeline/gtfs/takt_muenchen.json` im Repo (mit Feed-Version und Abrufdatum) | MVV aktualisiert alle 4–8 Wochen, Feed deckt rund 6 Monate ab; Abruf monatlich mit der Datenpipeline (am 1.) und bei Änderung am Skript, Stand Feed 20261210 | CC BY 4.0, „Münchner Verkehrs- und Tarifverbund GmbH (MVV)“ mit Abrufdatum und Feed-Version |
| Prüfgebiet (berechnet) | Fahrzeit ab 7 TÜV-SÜD-Stellen (mit Belegstufe) und 160 Fahrschulen (Overture Places, Kategorie driving_school) über das Overture-Straßennetz bis rund 40 km um München (`segment_umland`, BBOX_UMLAND 10,85–12,25 °O / 47,75–48,60 °N, keine Grenze am Netzrand); Tagestempo je Straßenart, 12 s je Ampel, Einbahnstraßen; Grenzen 15 und 22,5 Minuten Hinweg (30 bzw. 45 Minuten Prüfungsfahrt, FeV Anlage 7); Straßen in 3-Minuten-Stufen bis 30 Minuten, ab 24 Minuten nur Hauptstraßen (motorway bis tertiary) | `pipeline/pruefgebiet.py` | mit der Datenpipeline | aus ODbL- und dl-de/by-2-0-Daten abgeleitet; Overture Places CDLA-Permissive 2.0 |
| Häufige Prüfungsstraßen (berechnet, geschätzt) | Je Straßenstück Summe über alle Startpunkte des Prüfgebiets (7 TÜV-SÜD-Stellen, Gewicht 3/2/1 nach Belegstufe; 160 Fahrschulen, Gewicht 1) von Gewicht × max(0, 1 − Fahrzeit/15 Min); normiert auf das 99. Perzentil, 6 Stufen, nur bis 15 km um den Marienplatz | `pipeline/pruefdichte.py` (nutzt `pruefgebiet.py`) | mit der Datenpipeline | aus ODbL- und dl-de/by-2-0-Daten abgeleitet; Overture Places CDLA-Permissive 2.0 |
| Kinderunfälle je Uhrzeit (Thema Kinder, Näherung für Bring- und Schulzeiten) | Statistisches Bundesamt (Destatis), Verkehrsunfälle mit Kindern 2025, Anteil je Stunde an Werktagen | fest im Code (`KIDS` in `web/app.js`), von Hand übernommen | jährlich (Destatis-Veröffentlichung) | dl-de/by-2-0, „Statistisches Bundesamt (Destatis)“ |
| Schulferien Bayern | OpenHolidays API | JSON ohne Key | jährlich | ODbL 1.0, „OpenHolidays API“ |
| Verkehrszeichen-Symbole auf der Karte (Zeichen 102, 201, 205, 206, 306 u. a.) | eigene Zeichnung nach StVO-Vorlage (SVG in `web/app.js`) | im Code | bei Änderung der StVO | amtliche Verkehrszeichen gemeinfrei nach § 5 UrhG; eigene Zeichnung, keine Namensnennung nötig |

## Qualitätsregeln der Pipeline

Stichproben-Audit Runde 3 (16.12.2026, Bericht `briefs/daten-audit-r3.md` im Projektordner) hat systematische Fehler gefunden; `build.py` filtert seitdem so (Tests in `tests/test_data.py`):

| Ebene | Regel |
|---|---|
| Rechts vor links (geschätzt) | keine Ampel in 25 m (Overture, Stadt-WFS `lsa_opendata`); kein Vorfahrt-/Stopp-Knoten in 18 m; kein Stopp-, Vorfahrt-achten-, Vorfahrtstraße- oder Kreisverkehr-Schild (Mapillary) in 22 m oder in 35–40 m, wenn diese Kreuzung die dem Schild nächste ist; Zeichen 301 bis 60 m, Spielstraße-Anfang/-Ende (325.1/325.2) bis 25 m ebenso; nicht am Rand eines verkehrsberuhigten Bereichs (8 m, § 10 StVO); mindestens 3 für Autos offene Arme (nicht privat/gesperrt laut Overture, kein Poller/Tor/Schranke in 15 m, kein namenloser Stummel unter 30 m); versetzte oder doppelt erfasste Knoten: eine Stelle je 15 m |
| Stopp, Vorfahrt achten (Mapillary) | Kfz-Straße höchstens 15 m entfernt, keine Autobahn-Fahrbahn (Rampen erlaubt), Kfz-Kreuzung (≥ 3 Arme) höchstens 35 m entfernt; sonst gehört das Schild zu Parkplatz, Grundstücksausfahrt, Radweg oder Parallelstraße |
| Stopp (OSM/Overture) | Kfz-Straße höchstens 15 m, keine Autobahn-Fahrbahn, eine Stelle je 15 m |
| Zebrastreifen | auf Kfz-Straße (≤ 10 m; nicht auf Parkplätzen, Betriebsgeländen, Wegen), eine Stelle je 10 m |
| Kreisverkehr | OSM `junction=roundabout` (Stadt + Umland, ohne footway/cycleway/service/proposed); `junction=circular` (kreisförmiger Platz, z. B. Karolinenplatz) zählt nur mit Zeichen 215 in 40 m; Overture-Ring ohne OSM nur mit Zeichen 215 in 40 m (dann „geschätzt“), nie an einem kreisförmigen Platz; ein Kreisel je 30 m (Mittelpunkt), Mini-Kreisel getrennt und nicht innerhalb eines Rings; Kreisel außerhalb der Stadt haben Bezirk `z = 0`. Stichprobe 17.12.2026: 25 zufällige neue Kreisel, 24 durch eine zweite Quelle bestätigt (Overture-Ring und/oder Zeichen 215), 1 nur OSM (4 %) |

## Automatische Aktualisierung

Workflow `.github/workflows/data-refresh.yml`, täglich 04:30 Uhr UTC (und manuell über „Run workflow“). Das Ergebnis kommt als Pull Request von `data/auto-refresh` nach `dev`; Bauen (`build.py`, `pruefgebiet.py`, `pruefdichte.py`) und Tests laufen vorher im selben Lauf.

| Rhythmus | Quellen |
|---|---|
| täglich | Overture Maps (Stadt und Umland `segment_umland`/`connector_umland`; lädt nur neu, wenn ein neues Release erschienen ist, Overture erscheint etwa monatlich), Stadt München WFS, Autobahn-Baustellen, Schulferien, OpenStreetMap (Overpass) |
| wöchentlich (montags, bei manuellem Start immer) | Kitas, Unfallatlas; fehlen sie im Rohdaten-Cache, auch an anderen Tagen |
| monatlich (am 1., bei manuellem Start wählbar) | Mapillary-Verkehrszeichen (nur mit Secret `MAPILLARY_TOKEN`), MVV-Fahrplan (GTFS) |

Rohdaten (`.cache/`) bleiben zwischen den Läufen im GitHub-Actions-Cache. Fällt eine Quelle aus, bleibt die vorhandene Datei, und der Fehler steht in der Job-Zusammenfassung und im PR-Text. Schlagen Bauen oder Tests fehl, entsteht kein PR. Der Zeitplan gilt erst, wenn der Workflow auf `main` liegt (GitHub startet geplante Läufe nur vom Standard-Branch).

## Nicht genutzt und warum
- **Google Maps / Street View / Roads API**: Speichern und Anzeigen auf Nicht-Google-Karten verboten, Tempolimits im EWR seit 07/2025 nicht mehr anzeigbar.
- **TomTom / HERE**: Gratis-Kontingente zu klein für das ganze Netz, Speicherrechte ungeklärt.
- **Mobilithek DATEX II (BayernInfo)**: Baustellen und dynamische Tempolimits alle 3 Minuten, braucht Registrierung und XML-Umwandlung. Kandidat für später.

## Lücken
- Vorfahrt achten (Mapillary): Zeichen 205 an Radwegen sind von Zeichen für die Fahrbahn nicht sicher zu trennen, wenn der Radweg direkt neben der Straße liegt. Positionen von Fotos sind geschätzt (oft 10–30 m daneben).
- Tram-Halt ohne Insel: ob eine Insel existiert, ist nur aus dem Abstand zum Bahnsteig (9 m) geschätzt; 4 von 37 Halten haben keinen MVV-Steig in 40 m, 2 weitere (Linie 19 Ost) fahren im Feed als Ersatzbus.
- Vorfahrtstraßen: In OSM sind in München nur 30 Wege mit `priority_road` erfasst (Stand 16.12.2026). Die Ebene ist deshalb lückenhaft; Vorfahrt ergibt sich meist indirekt aus den 575 Vorfahrt-achten-Schildern an Seitenstraßen.
- Busspuren: in OSM nur 37 Abschnitte erfasst, deutlich unvollständig.
- Zeichen 136 „Kinder“: in OSM für München nicht erfasst.
- Tempo: Overture hat für rund 88 % der Straßensegmente ein Tempo, Schilder von Fotos ergänzen nur wenige Prozentpunkte. Zonen-Schilder (274.1) ohne erkannte Zahl werden nicht verwendet.
- Abbiegespuren: 3228 OSM-Wege mit `turn:lanes` (Stand 16.12.2026), daraus 2095 Abbiegestellen. Nebenstraßen und viele Pfeile fehlen; die Ebene ist lückenhaft.
- Grünpfeil: in OSM nur 5 Ampeln mit `red_turn:right=yes` (dazu 18 nur für Radverkehr), kein Knoten mit DE:720 (Stand 16.12.2026). München hat ohnehin wenige Grünpfeile, die Ebene ist trotzdem lückenhaft.
- Busbuchten: Kein einziger der 478 Bushalte-Knoten trägt `bus_bay`, nur 24 Straßenabschnitte haben `bus_bay=left/right`, keiner `bus_bay=no` (Stand 16.12.2026). „Bus hält auf der Fahrbahn“ ist deshalb leer; die Auswahl in der App fehlt, bis Daten da sind. Auch die Stadt (WFS `mor_wfs:mvg_fahrplan_solldaten_point`, `nahverkehrsplan_haltestellen`) hat keine Angabe zur Haltestellenform.
- Zeitlich begrenzte Tempo-30-Strecken vor Schulen: kein offener Datensatz der Stadt gefunden.
- MVV-Takt: Soll-Fahrplan, keine Verspätungen oder Ersatzverkehr. S- und U-Bahn sind ausgenommen (im Feed teils als Straßenbahn-Typ geführt, am Liniennamen aussortiert). Rund 9 % der Bushaltestellen aus OSM haben keinen MVV-Steig in 40 m (z. B. Schulbus-Halte).
- Kita-Öffnungszeiten und Schulbeginn je Schule: keine offene Quelle; Kinder-Ebene nutzt die Destatis-Stundenverteilung als Näherung.
