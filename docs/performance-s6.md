# Performance und Offline (Sprint 6, #3)

Stand: 17.12.2026 · Frontend-Agent · Branch `feat/frontend/schnell-offline`

## Messaufbau
- Playwright/Chromium headless, Software-Grafik (SwiftShader), 4 CPU-Kerne im Agent-Container.
- Netz per CDP gedrosselt wie Chrome DevTools „Fast 4G“: 9 Mbit/s ×0,9 down, 1,5 Mbit/s ×0,9 up, 165 ms Latenz (60 ms ×2,75).
- Lokaler Server mit gzip wie GitHub Pages; jeder Lauf mit leerem Cache, ohne Service Worker.
- Geräte: iPhone 13 (390×844, Pixeldichte 3, Touch) und Desktop 1280×800. Je 5 Läufe (vorher je 3), Median.
- **Erstes Bild** = Straßen und Start-Thema („Rechts vor links“) gezeichnet (Messpunkt `gfm-bild`, beide Quellen geladen).
  „Fertig“ = Karte ruht, inkl. Beschriftungen (`gfm-hz`, MapLibre `idle`).
- Vorher = `origin/dev` (2258b8b), für die Messung um denselben Messpunkt ergänzt.

## Ergebnis
| | vorher | nachher |
|---|---|---|
| Übertragen bis „fertig“ | 2.315 KB | 1.218 KB |
| Startdaten `web/data` unkomprimiert | 14,4 MB (meta, base, roads, hazards) | 4,8 MB (meta, roads, hz/rvl, base) |
| davon nötig fürs erste Bild | 14,4 MB | 2,6 MB (meta, roads, hz/rvl) |
| Erstes Bild iPhone 13 | 4,9 s | **1,8 s** |
| Erstes Bild Desktop | 5,1 s | **1,9 s** |
| Fertig iPhone 13 / Desktop | 5,0 s / 5,1 s | 3,5 s / 3,7 s |
| Offline neu laden (nach einem Besuch) | geht nicht | geht (1,9 s ohne Drosselung) |

Auf echten Handys mit GPU dürfte das erste Bild etwas früher kommen: mit Pixeldichte 1 statt 3 ist es hier ~0,2–0,5 s schneller,
weil SwiftShader in Software zeichnet. Die Leitung ist bei 0,9 s fertig mit allem, was das erste Bild braucht.

## Was sich geändert hat
1. **hazards.json aufgeteilt** in `data/hz/<kategorie>.json` (36 Dateien). Geladen wird nur, was ein eingeschaltetes Thema braucht.
   Zählungen für Chips und „Alle Themen“ kommen aus `meta.json` (`teile`, `anzahl_bezirk`), die Suche über noch nicht geladene
   Themen aus `suche.json` (lädt erst beim Tippen). Baustellen zählen erst nach dem Laden (hängen vom Tag und vom Live-Abruf ab).
2. **roads.json aufgeteilt**: Hauptstraßen (`roads.json`, 1,8 MB) sofort, Wohnstraßen (`roads_wohn.json`, 3,8 MB) erst ab Zoom 12,5,
   für Tempo/Einbahn oder die Straßensuche. Bei Zoom 12 sind Wohnstraßen ohnehin kaum sichtbar.
3. **Ladefolge**: `meta.json`, `roads.json` und (beim Erstbesuch) `hz/rvl.json` per `<link rel=preload>` gleichzeitig mit MapLibre;
   Grundkarte (Flächen, Wasser, Bezirke) daneben; Schrift (`fonts/glyphs.json`) erst nach den Startdaten.
4. **JSON schneller dekodiert** (TextDecoder statt `Blob.text()`): spart hier ~0,3 s Hauptthread je großer Datei.
5. **Keine Feldkürzungen**: GitHub Pages komprimiert selbst, der Gewinn wäre klein und riskant (Pipeline, Tests, Popups).
6. **Schrift**: bleibt `fonts/glyphs.json` (base64 über `addProtocol`), weil die Vorschau keine `.pbf` ausliefert.
   Eine Aufteilung je Schriftschnitt hätte ~250 KB gespart, aber die Vorschau gebrochen; stattdessen lädt die Datei nachrangig.

## Offline (PWA)
- `manifest.webmanifest` mit relativen Pfaden (`./`, läuft unter `/gefahrstellen-muenchen/`), Icons 192/512/maskable, Apple-Icon.
- `sw.js`: App-Hülle (HTML, app.js, style.css) zuerst aus dem Netz (höchstens 3 s), sonst gespeichert; MapLibre, Schrift, Icons
  und Daten stale-while-revalidate. Gespeichert werden nur Daten, die die App wirklich geladen hat (beim Erstbesuch meldet die
  Seite sie dem Service Worker nach). Cache-Name `gfm-s6-1`: bei Änderung des Datenformats erhöhen.
- **Live-Baustellen nie aus dem Speicher**: Anfragen an fremde Server übergeht der Service Worker, die App ruft mit `no-store` ab.
  Ohne Netz steht „Stand: <Datum> (gespeichert)“ bzw. „Keine Verbindung, Baustellen sind noch nicht gespeichert.“
- Offline nicht gespeicherte Themen: Hinweis „Offline: Dieses Thema ist noch nicht gespeichert …“, wieder online lädt die App nach.

## Offline-Test (Playwright, iPhone 13)
1. Online öffnen, „Stoppschilder“ antippen → Speicher: App-Hülle, meta, roads, base, hz/rvl, hz/stop.
2. Netz aus, neu laden → Karte mit 5.516 „Rechts vor links“, Stoppschilder gehen, Kreisverkehre zeigen den Offline-Hinweis.
3. Baustellen online „heute 22:11, live“ → offline „Stand: 17.12.2026 (gespeichert)“, nie „live“.
4. Netz an → Kreisverkehre und Baustellen laden von selbst nach.

## Kein Rückschritt (iPhone 13 und Desktop, vorher/nachher gleich)
Chips, „Alle Themen“ (Zahlen aus dem Index), Suche (Straßen, Bezirke, Gefahrstellen aller Themen), Treffer öffnen,
Vorige/Nächste, Tempo-Stufen, Standort-Knopf, Baustellen live, Prüfgebiet (TÜV Rüdesheimer Str.): gleiche Ergebnisse wie vorher.
Konsole ohne Fehler (online).
