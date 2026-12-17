# Lizenzen und Namensnennung

Stand 17.12.2026, Lizenzangaben an diesem Tag bei den Quellen nachgesehen (Overture-Attribution-Seite, OSMF-Attribution-Guidelines, MVV-Datensatz auf opendata.muenchen.de: CC BY 4.0, OpenHolidays-Datenrepository: ODbL 1.0, Autobahn-API: keine Lizenzangabe). Keine Rechtsberatung: Zusammenfassung der Lizenzbedingungen und wie die App sie erfüllt. Offene Punkte sind mit **Entscheidung** markiert.

## Pflichten je Quelle

| Quelle | Lizenz | Pflicht | Wie erfüllt |
|---|---|---|---|
| OpenStreetMap (direkt über Overpass und über Overture) | ODbL 1.0 | Hinweis „© OpenStreetMap-Mitwirkende“ mit Link auf openstreetmap.org/copyright, sichtbar an der Karte (ODbL § 4.3); abgeleitete Datenbanken unter ODbL (§ 4.4, siehe unten) | Karten-Attribution mit Link, `web/info.html#quellen`, `web/data` unter ODbL erklärt |
| Overture Maps, Themen `transportation`, `base` (water, land_use) | ODbL 1.0 (aus OSM); `transportation` enthält laut Overture auch TomTom-Daten | laut docs.overturemaps.org/attribution: „© OpenStreetMap contributors. Available under the Open Database License.“, bei `transportation` zusätzlich „Data from TomTom“ | Attribution „Overture Maps“ und OSM-Link, Quellen-Seite mit OSM/ODbL und TomTom-Hinweis |
| Overture Maps, Thema `places` (Schulen, Fahrschulen) | überwiegend CDLA-Permissive 2.0; Foursquare-Anteile Apache 2.0 (im Cache 8882 Datensätze mit Quelle Foursquare) | CDLA-P 2.0: beim Weitergeben der Daten Lizenztext oder Link beifügen; Apache 2.0: Hinweis „Copyright 2024 Foursquare Labs, Inc. All rights reserved.“ | Quellen-Seite mit Links und Foursquare-Hinweis |
| Mapillary (Verkehrszeichen) | CC BY-SA 4.0 | Namensnennung, Lizenzlink, Änderungen angeben; Bearbeitungen unter BY-SA | Attribution „© Mapillary“, Quellen-Seite („gefiltert und Straßen zugeordnet“) |
| Landeshauptstadt München (WFS, Kitas) | dl-de/by-2-0 | Bereitsteller nennen, Lizenzvermerk mit Link auf den Lizenztext, Verweis auf den Datensatz | Attribution „LH München“, Quellen-Seite mit Referaten, Portal-Links und Lizenzlink |
| Unfallatlas (Statistische Ämter) | dl-de/by-2-0 | wie oben | Attribution „Unfallatlas“, Quellen-Seite |
| Destatis (Kinderunfälle je Uhrzeit, fest im Code) | dl-de/by-2-0 | wie oben | Quellen-Seite, Zeile im Datenkatalog |
| MVV GTFS | CC BY 4.0 | Name „Münchner Verkehrs- und Tarifverbund GmbH (MVV)“, Lizenzlink, Änderungen angeben | Attribution „MVV“, Quellen-Seite („daraus Abfahrten pro Stunde berechnet“) |
| Autobahn GmbH (live und gespeichert) | keine Lizenz angegeben | Quelle nennen | Quellen-Seite, Popup „Quelle: Autobahn GmbH des Bundes“. **Entscheidung**: Nutzungsbedingungen schriftlich anfragen oder Restrisiko akzeptieren |
| OpenHolidays API | ODbL 1.0 (Daten-Repository openpotato/openholidaysapi.data) | Namensnennung, abgeleitete Daten unter ODbL | Quellen-Seite; Ferien liegen in `web/data/meta.json` (ODbL) |
| MapLibre GL JS 4.7.1 (`web/vendor`) | BSD 3-Clause (enthält glfx.js, MIT, und Teile von d3-color, BSD 3-Clause) | Copyright-Hinweis, Bedingungen und Haftungsausschluss bei Weitergabe in „binärer“ (minifizierter) Form | voller Lizenztext in `web/vendor/LICENSE-maplibre-gl.txt`, Lizenzkopf in `maplibre-gl.js`, Quellen-Seite |
| Noto Sans (`web/fonts/glyphs.json`, als SDF-Glyphen umgewandelt) | SIL OFL 1.1 | Copyright-Hinweis und Lizenztext bei Weitergabe der Schrift, auch umgewandelt | `web/fonts/OFL.txt`, Quellen-Seite mit Link |
| Verkehrszeichen-Symbole | amtliche Werke, § 5 UrhG | keine | eigene Zeichnung |

Die Karten-Attribution (MapLibre, kompakt) ist beim Laden aufgeklappt und klappt bei der ersten Kartenbewegung oder nach 5 Sekunden zu; über das „i“ an der Karte ist sie jederzeit erreichbar. Die OSMF-Attribution-Guidelines (osmfoundation.org/wiki/Attribution) erlauben genau diese drei Fälle (Wegklicken, Kartenbewegung, 5 Sekunden). Vorher klappte die App sie sofort nach dem Laden der Daten zu; das ist korrigiert und in `tests/validate_style.mjs` geprüft.

## ODbL: Share-Alike für `web/data`

- **Karte im Browser** = „Produced Work“ (ODbL § 4.3): Hinweis auf OSM und ODbL genügt.
- **`web/data/*.json`** (und `pipeline/osm/`) sind aus OSM-Daten abgeleitete Datenbanken, die öffentlich ausgeliefert werden („Public Use“). Nach § 4.4 müssen sie unter der ODbL stehen, und nach § 4.6 muss die abgeleitete Datenbank selbst oder ein Weg zu ihrer Erzeugung zugänglich sein. Beides ist erfüllt, weil die Dateien und die Pipeline im öffentlichen Repository liegen; die Quellen-Seite und `LICENSE` erklären `web/data` ausdrücklich zur ODbL-Datenbank.
- **Mischung mit anderen Lizenzen**: dl-de/by-2-0, CDLA-Permissive 2.0, Apache 2.0 und CC BY 4.0 verlangen nur Namensnennung und vertragen sich mit der ODbL. **Mapillary (CC BY-SA 4.0)** hat eigenes Share-Alike und ist mit der ODbL formal nicht kompatibel. In `hazards.json` und `roads.json` sind Mapillary-Anteile pro Datensatz erkennbar (Felder `qu`/`foto`, `vs:1`, `b:1`), also trennbar im Sinne einer „Collective Database“ (§ 4.5a). Vorschlag: diese Anteile gelten als CC BY-SA 4.0, alles andere ODbL. **Entscheidung** Product Owner: so dokumentiert lassen (geringes Risiko) oder Mapillary-Anteile in eigene Dateien auslagern (Aufwand Daten-Agent, ~½ Tag).

## Code

Vorschlag: MIT (`LICENSE`), Rechteinhaber „Gefahrstellen München Mitwirkende“. Alternative mit Copyleft: GPL-3.0 oder AGPL-3.0, wenn Kopien der App ihren Code offenlegen sollen. **Entscheidung** Product Owner.
