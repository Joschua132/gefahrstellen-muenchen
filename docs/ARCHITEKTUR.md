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

## Nächste Ausbaustufe
Datenmenge ~15 MB GeoJSON: Umstieg auf Vektorkacheln (PMTiles via tippecanoe/planetiler), damit das Handy nur lädt, was sichtbar ist.
