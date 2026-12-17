# Architektur

```
Quellen ──► pipeline/fetch_*.py ──► .cache/ (Rohdaten) ──► pipeline/build.py ──► web/data/*.json ──► web/ (MapLibre)
```

## Datenquellen (Stand Dezember 2026)
| Quelle | Inhalt | Aktualität | Lizenz |
|---|---|---|---|
| Overture Maps (S3) | Straßennetz, Tempo, Einbahn, Ampeln, Zebrastreifen, Haltestellen, Schulen, Spielplätze | monatlich (OSM-basiert) | ODbL |
| Stadt München, Geoportal WFS `mor_wfs` | Baustellen, Ampeln, Fahrradstraßen, verkehrsberuhigte Bereiche, Tempo-30-Zonen, Fußgängerzonen | täglich bis unregelmäßig | dl-de/by-2-0 |
| Stadt München, Open Data | Kita-Liste mit Koordinaten | jährlich | dl-de/by-2-0 |
| Unfallatlas (opengeodata.nrw.de) | Unfälle mit Verletzten 2021–2025 | jährlich (Juli) | dl-de/by-2-0 |
| Autobahn GmbH API | Autobahn-Baustellen | live | keine Angabe |
| OpenHolidays API | Schulferien Bayern | jährlich | offen |

Geplant: Geofabrik/Overpass für Kreisverkehre und Vorfahrtstraßen (Host blockiert in der Agent-Umgebung, in GitHub Actions erreichbar), Mapillary-Straßenbilder, Bayern LoD2 für 3D.

## Abgeleitete Ebenen
- **Rechts vor links (geschätzt)**: Knoten mit ≥ 3 Wohnstraßen-Abschnitten, ohne Ampel, Vorfahrt-, Stoppschild oder Ampel der Stadt im Umkreis von 18 m.
- **Tram in der Fahrbahn**: Tramgleis-Abschnitte, deren Punkte zu ≥ 60 % höchstens 7 m von einer Straße entfernt liegen.
- **Tram-Halt ohne Insel (geschätzt)**: Tram-Haltepunkt im Straßenraum ohne Bahnsteig im Umkreis von 9 m.
- **Bahnübergänge**: Kreuzungen von Straße und Bahn, beide ohne Brücke oder Tunnel.
- **Kinder-Aufkommen**: 300-m-Kreise um Schulen und Kitas, Stärke nach Stunde (Destatis-Verteilung der Kinderunfälle) und Schulferien.

## Laden und offline (Sprint 6)
`web/data`: `meta.json` (Index mit Zählungen je Thema und Bezirk), `roads.json` (Hauptstraßen) und `roads_wohn.json` (Wohnstraßen, bei Bedarf),
`base.json` (Grundkarte), `hz/<kategorie>.json` (Gefahrstellen je Kategorie, erst beim Einschalten), `suche.json` (Namen für die Suche).
Service Worker `web/sw.js` speichert App-Hülle und zuletzt genutzte Daten. Messungen: `docs/performance-s6.md`.

## Nächste Ausbaustufe
Vektorkacheln (PMTiles via tippecanoe/planetiler), wenn die Daten weiter wachsen: dann lädt das Handy nur, was sichtbar ist.
