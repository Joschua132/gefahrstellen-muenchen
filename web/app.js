{
/* ---------- Kategorien: Erklärung und Tipp für Fahrschüler ---------- */
const C = {
  rvl:{t:'Rechts vor links (geschätzt)',c:'#1c6fd1',why:'Kreuzung zweier Wohnstraßen ohne Ampel und ohne Vorfahrtsschild in den Kartendaten. In Münchner Wohngebieten ist das der Normalfall und ein Prüfungsklassiker.',tip:'Schon vorher Tempo raus und deutlich nach rechts schauen, Rechtskommende vorlassen. Auch nach links schauen: Wer von links kommt, muss dich vorlassen, tut es aber nicht immer. Schilder vor Ort gehen vor (§ 8 Abs. 1 StVO).'},
  spiel:{t:'Spielstraße',c:'#6a45d9',why:'Verkehrsberuhigter Bereich (blaues Schild mit spielenden Kindern).',tip:'Schrittgeschwindigkeit, also etwa 4 bis 7 km/h. Kinder dürfen überall spielen: Fußgänger weder gefährden noch behindern, notfalls warten. Parken nur auf markierten Flächen (Zeichen 325.1). Beim Herausfahren hast du keine Vorfahrt: alle anderen lassen (§ 10 StVO).'},
  spielf:{t:'Spielstraße (amtliche Fläche)',c:'#6a45d9',why:'Verkehrsberuhigter Bereich laut Mobilitätsreferat der Stadt München.',tip:'Schrittgeschwindigkeit, Fußgänger nicht behindern (Zeichen 325.1). Beim Verlassen des Bereichs alle anderen vorlassen (§ 10 StVO).'},
  einbahn:{t:'Einbahnstraße',c:'#8e3cc4',why:'Nur in Pfeilrichtung befahrbar.',tip:'Auf das blaue Pfeilschild achten (Zeichen 220). Radfahrer dürfen oft entgegenkommen (Zusatzzeichen „Radverkehr frei“): beim Abbiegen auch gegen die Fahrtrichtung schauen. Linksabbiegen aus der Einbahnstraße: weit links einordnen (§ 9 Abs. 1 StVO).'},
  tempo:{t:'Tempolimit',c:'#7a52cc',why:'Erlaubtes Höchsttempo laut Kartendaten.',tip:'Wo kein Schild steht, gilt innerorts 50 km/h (§ 3 Abs. 3 StVO). In Tempo-30-Zonen gilt grundsätzlich rechts vor links (§ 45 Abs. 1c StVO). Schilder vor Ort gehen vor.'},
  t30zone:{t:'Tempo-30-Zone (amtlich)',c:'#2060d0',why:'Tempo-30-Zone laut Stadt München.',tip:'Höchstens 30 km/h bis zum Zonenende (Zeichen 274.1 und 274.2). An Kreuzungen gilt grundsätzlich rechts vor links, Ampeln gibt es nur ausnahmsweise (§ 45 Abs. 1c StVO).'},
  schule:{t:'Schule',c:'#c2287f',why:'Schule in der Nähe.',tip:'Morgens zwischen 7 und 8 Uhr und mittags mit vielen Kindern rechnen, die plötzlich zwischen Autos auf die Straße laufen. Oft gilt Tempo 30. Hält ein Schulbus mit Warnblinker an der Haltestelle: nur mit Schrittgeschwindigkeit vorbei, auch im Gegenverkehr auf derselben Fahrbahn (§ 20 Abs. 4 StVO).'},
  kita:{t:'Kita',c:'#c2287f',why:'Kindertageseinrichtung (Liste der Stadt München).',tip:'Bring- und Abholzeiten morgens und nachmittags: Eltern halten in zweiter Reihe, kleine Kinder sind schwer zu sehen.'},
  spielplatz:{t:'Spielplatz',c:'#b5418f',why:'Spielplatz in der Nähe.',tip:'Mit Kindern rechnen, die einem Ball hinterherlaufen. Langsam und bremsbereit.'},
  zebra:{t:'Zebrastreifen',c:'#b03a82',why:'Fußgängerüberweg ohne Ampel.',tip:'Fußgängern und Rollstuhlfahrern, die erkennbar hinüber wollen, das Queren ermöglichen: mäßig heranfahren, notfalls warten. Nicht überholen und bei Stau nicht auf den Streifen fahren (§ 26 StVO).'},
  ampel:{t:'Ampel',c:'#2b7bb9',why:'Lichtzeichenanlage.',tip:'Bei Gelb anhalten, wenn es gefahrlos geht. Beim Abbiegen auf Fußgänger und Radler achten, die gleichzeitig Grün haben. Grünpfeil-Schild neben Rot: erst an der Haltlinie anhalten, dann vortasten. Ein leuchtender grüner Pfeil heißt dagegen: frei in Pfeilrichtung (§ 37 Abs. 2 Nr. 1 StVO).'},
  tramstr:{t:'Tram in der Fahrbahn',c:'#c75000',why:'Hier fährt die Tram auf oder direkt neben deiner Fahrbahn.',tip:'Die Tram durchfahren lassen und nicht auf den Gleisen stehen bleiben, wenn sie kommt (§ 2 Abs. 3 StVO). Vor jedem Linksabbiegen oder Wenden über die Gleise: Innenspiegel, Außenspiegel, Schulterblick, die Tram kommt oft von hinten. Auf den Gleisen nur einordnen, wenn keine Tram behindert wird (§ 9 Abs. 1 StVO). Radler weichen den Schienen aus: mit Abstand überholen.'},
  tramx:{t:'Tram kreuzt',c:'#c75000',why:'Die Straße kreuzt Tramgleise.',tip:'Die Tram hat hier nicht automatisch Vorfahrt: Es gelten Ampel und Schilder. Steht ein Andreaskreuz, hat sie Vorrang (§ 19 StVO). Wenn du über die Gleise abbiegst, hat die Tram aus beiden Richtungen Vorrang (§ 9 Abs. 3 StVO). Gleise nur überqueren, wenn dahinter Platz ist.'},
  tramhalt:{t:'Tram-Halt ohne Insel (geschätzt)',c:'#b34a00',why:'Haltestelle, an der vermutlich keine Haltestelleninsel existiert: Fahrgäste steigen auf die Fahrbahn aus.',tip:'Hält die Tram und Leute steigen ein oder aus: rechts nur mit Schrittgeschwindigkeit und Abstand vorbei, notfalls warten (§ 20 Abs. 2 StVO).'},
  fahrrad:{t:'Fahrradstraße',c:'#6f52d0',why:'Amtliche Fahrradstraße der Stadt München.',tip:'Autos nur, wenn ein Zusatzzeichen es erlaubt, dann höchstens 30 km/h. Radler dürfen nebeneinander fahren und weder gefährdet noch behindert werden, notfalls langsamer. Überholen mit mindestens 1,5 m Abstand (Zeichen 244.1, § 5 Abs. 4 StVO). Vorfahrt hat die Fahrradstraße nur mit Schild.'},
  fuzo:{t:'Fußgängerzone',c:'#8a5aa8',why:'Fußgängerbereich.',tip:'Einfahrt nur, wenn ein Zusatzzeichen es erlaubt (z. B. Lieferverkehr), dann Schrittgeschwindigkeit. Fußgänger weder gefährden noch behindern, notfalls warten (Zeichen 242.1).'},
  bue:{t:'Bahnübergang',c:'#a8460a',why:'Straße kreuzt eine Bahnstrecke auf gleicher Höhe.',tip:'Andreaskreuz: Der Zug hat Vorrang. Mäßig heranfahren, nicht überholen. Vor dem Andreaskreuz warten bei Gelb- oder Rotlicht, sich senkender oder geschlossener Schranke, nahendem Zug oder wenn hinter den Gleisen kein Platz ist (§ 19 StVO).'},
  kreisel:{t:'Kreisverkehr',c:'#4a5ce2',why:'Kreisverkehr laut OpenStreetMap (Zeichen 215).',tip:'Beim Einfahren nicht blinken. Steht Zeichen 215 unter „Vorfahrt gewähren“, haben Fahrzeuge im Kreis Vorfahrt (§ 8 Abs. 1a StVO). Beim Ausfahren rechts blinken und auf Fußgänger und Radler an der Ausfahrt achten. Im Kreis nicht halten (Zeichen 215).'},
  minikreisel:{t:'Mini-Kreisel',c:'#4a5ce2',why:'Kleiner Kreisel mit überfahrbarer Mittelinsel laut OpenStreetMap.',tip:'Steht Zeichen 215 unter „Vorfahrt gewähren“, gelten die Regeln wie im Kreisverkehr (§ 8 Abs. 1a StVO). Fehlt „Vorfahrt gewähren“, gilt rechts vor links (§ 8 Abs. 1 StVO). Mit dem Auto außen herum fahren: Über die Mittelinsel dürfen nur große Fahrzeuge, wenn es nicht anders geht (Zeichen 215).'},
  rundplatz:{t:'Runder Platz (kein Kreisverkehr)',c:'#4f6fb0',why:'Die Fahrbahn führt im Kreis um eine Mitte, aber ohne Kreisverkehrsschild (Zeichen 215). Rechtlich ist das kein Kreisverkehr.',tip:'Die Kreisverkehrsregeln gelten hier nicht (§ 8 Abs. 1a StVO). Wer Vorfahrt hat, regeln Ampeln und Schilder, ohne beides gilt rechts vor links (§ 8 Abs. 1 StVO). Blinken wie an einer Kreuzung: auch beim Einfahren, wenn du dabei abbiegst (§ 9 Abs. 1 StVO). Früh in den richtigen Fahrstreifen einordnen. Schilder vor Ort gehen vor.'},
  vorfahrt:{t:'Vorfahrtstraße (lückenhaft)',c:'#1a64c0',why:'Vorfahrtstraße (Zeichen 306) laut OpenStreetMap. In München ist nur ein kleiner Teil erfasst: Fehlt die Linie, heißt das nichts.',tip:'Vorfahrt gilt bis zum nächsten Zeichen 205, 206 oder 307. Trotzdem bremsbereit bleiben. Knickt die Vorfahrt ab und du folgst ihr, blinken. Wer geradeaus fährt, verlässt die Vorfahrtstraße (Zeichen 306 mit Zusatzzeichen).'},
  vfa:{t:'Vorfahrt gewähren',c:'#1a64c0',why:'Schild „Vorfahrt gewähren“ (Zeichen 205), auf Straßenfotos erkannt.',tip:'Langsam heranfahren und bremsbereit sein. Wer auf der anderen Straße kommt, hat Vorfahrt und darf weder gefährdet noch wesentlich behindert werden (§ 8 Abs. 2 StVO). Anhalten nur, wenn nötig, bei schlechter Sicht vortasten.'},
  vfs:{t:'Vorfahrtstraße (Schild)',c:'#1a64c0',why:'Schild „Vorfahrtstraße“ (Zeichen 306), auf Straßenfotos erkannt.',tip:'Du hast Vorfahrt bis zum nächsten Zeichen 205, 206 oder 307. Trotzdem bremsbereit bleiben: Nicht jeder hält sich daran. Biegt die Vorfahrtstraße ab (Zusatzzeichen) und du folgst ihr: blinken und auf Fußgänger achten (Zeichen 306).'},
  kinderschild:{t:'Warnschild Kinder',c:'#c2287f',why:'Gefahrzeichen „Kinder“ (Zeichen 136), auf Straßenfotos erkannt.',tip:'Tempo runter und bremsbereit. Kinder können zwischen parkenden Autos plötzlich auf die Fahrbahn laufen (§ 3 Abs. 2a StVO).'},
  engstelle:{t:'Engstelle',c:'#7d5fd6',why:'Schild für eine verengte Fahrbahn (Zeichen 120, 121 oder 208), auf Straßenfotos erkannt.',tip:'Bei Zeichen 208 (roter Pfeil zeigt in deine Fahrtrichtung) hat der Gegenverkehr Vorrang: warten. Ohne Schild gilt: Wer das Hindernis auf seiner Seite hat, lässt den Gegenverkehr durch (§ 6 StVO).'},
  stop:{t:'Stoppschild',c:'#d42020',why:'Halt. Vorfahrt gewähren.',tip:'An der Haltlinie komplett anhalten, die Räder müssen stehen; ohne Haltlinie dort, wo du die andere Straße überblickst (Zeichen 206). Rollend durchfahren ist in der Prüfung ein schwerer Fehler.'},
  tunnel:{t:'Tunnel',c:'#0b7285',why:'Straßentunnel, etwa am Mittleren Ring.',tip:'Abblendlicht an, auch am Tag, und nicht wenden (Zeichen 327). Abstand und Spur halten, bei einer Panne nur in einer Pannenbucht halten.'},
  auffahrt:{t:'Auffahrt & Einfädeln',c:'#0f7f8f',why:'Auf- oder Abfahrt einer Autobahn oder Schnellstraße.',tip:'Beschleunigungsstreifen ganz nutzen, Spiegel und Schulterblick, dann zügig einfädeln. Der Verkehr auf der Hauptfahrbahn hat Vorfahrt (§ 18 Abs. 3 StVO).'},
  bus:{t:'Bushaltestelle',c:'#b23a96',why:'Bushaltestelle.',tip:'Fährt ein Bus mit Warnblinker an die Haltestelle heran: nicht überholen. Steht er mit Warnblinker: nur mit Schrittgeschwindigkeit vorbei, auch im Gegenverkehr auf derselben Fahrbahn. Will der Bus abfahren: Abfahren ermöglichen, notfalls warten (§ 20 Abs. 3 bis 5 StVO).'},
  bau:{t:'Baustelle (Stadt)',c:'#a86a00',why:'',tip:'Auf geänderte Spuren, Baustellenampeln und gelbe Markierungen achten: Gelb geht vor Weiß. Tempo anpassen.'},
  abau:{t:'Baustelle (Autobahn)',c:'#a86a00',why:'',tip:'Gelbe Markierung gilt, Abstand halten, Tempolimit genau einhalten.'},
  uschwer:{t:'Unfallschwerpunkt (berechnet)',c:'#c02a2a',why:'Hier haben sich in fünf Jahren mindestens 15 Unfälle mit Verletzten gehäuft.',tip:'Besonders vorausschauend fahren: Tempo raus, Blick auf Abbieger, Radler und Fußgänger.'},
  busspur:{t:'Busspur (lückenhaft)',c:'#8648c6',why:'Fahrstreifen nur für Linienbusse (Zeichen 245), laut OpenStreetMap. Viele Busspuren fehlen noch in den Daten.',tip:'Nicht befahren (Zeichen 245). Ist die Linie zur Busspur gestrichelt, darfst du sie zum Rechtsabbiegen überqueren: vorher Spiegel und Schulterblick, Busse und Radler haben Vorrang.'},
  beruhigung:{t:'Schwelle oder Engstelle',c:'#7d5fd6',why:'Bauliche Verkehrsberuhigung laut OpenStreetMap: Schwelle, Aufpflasterung, Verengung oder Versatz.',tip:'Rechtzeitig abbremsen und langsam drüber. An Engstellen gilt: Wer das Hindernis auf seiner Seite hat, lässt den Gegenverkehr durch (§ 6 StVO).'},
  gruenpfeil:{t:'Grünpfeil (lückenhaft)',c:'#1f6f9e',why:'Ampel mit grünem Pfeilschild (Zeichen 720) laut OpenStreetMap. Viele Grünpfeile fehlen noch in den Daten.',tip:'Bei Rot rechts abbiegen nur aus dem rechten Fahrstreifen und erst nach vollem Halt an der Haltlinie, dann langsam vortasten. Fußgänger und Radverkehr sowie der Querverkehr mit Grün haben Vorrang: niemanden behindern oder gefährden (§ 37 Abs. 2 Nr. 1 StVO). Du musst nicht fahren: Im Zweifel auf Grün warten.'},
  abbiegen:{t:'Mehrspurig abbiegen (lückenhaft)',c:'#4b63c9',why:'Mehrere Fahrstreifen mit Abbiegepfeilen vor der Kreuzung laut OpenStreetMap. Nicht überall sind die Pfeile erfasst.',tip:'Früh auf Wegweiser und Pfeile auf der Fahrbahn (Zeichen 297) achten und rechtzeitig einordnen: Spiegel, Blinker, Schulterblick (§ 9 Abs. 1 StVO). Sind die Fahrstreifen durch Linien getrennt, musst du dem Pfeil deines Streifens folgen. Falsch eingeordnet? Nicht über die durchgezogene Linie wechseln, sondern weiterfahren und neu planen.'},
  busfahrbahn:{t:'Bus hält auf der Fahrbahn (lückenhaft)',c:'#b23a96',why:'Bushaltestelle ohne Busbucht laut OpenStreetMap: Der Bus hält auf deinem Fahrstreifen. Bei vielen Haltestellen fehlt die Angabe.',tip:'Hält der Bus vor dir: nicht hektisch überholen, auf Fahrgäste achten, die vor oder hinter dem Bus über die Straße gehen. Mit Warnblinker nur mit Schrittgeschwindigkeit vorbei, auch im Gegenverkehr auf derselben Fahrbahn. Will er abfahren: Abfahren ermöglichen, notfalls warten (§ 20 Abs. 4 und 5 StVO).'},
  zeit:{t:'Prüfgebiet (geschätzt)',c:'#3b528b',why:'So viele Minuten braucht man ungefähr von der Prüfstelle bis hierher, mit typischem Tagesverkehr und Ampeln.',tip:'Die Prüfung endet wieder an der Prüfstelle. Straßen mit wenigen Minuten kommen vermutlich in den meisten Prüfungen vor: Diese Gegend solltest du besonders gut kennen.'},
  pgstart:{t:'Startpunkt der Prüfung',c:'#3b528b',why:'Von hier aus ist das Prüfgebiet berechnet.',tip:'Lerne die Umgebung des Startpunkts besonders gut: Ausfahrt vom Gelände, erste Kreuzungen, nächste Schnellstraße.'},
  grenze:{t:'Rand des Prüfgebiets (geschätzt)',c:'#3b528b',why:'Bis hierhin und wieder zurück passt in die Fahrzeit der Prüfung.',tip:'Weiter draußen wird es selten. Übe vor allem innerhalb dieser Linie, auch Schnellstraße und Autobahn, weil sie Teil der Prüfung sind.'},
  dichte:{t:'Häufige Prüfungsstraße (geschätzt)',c:'#2b8a3e',why:'Nah an TÜV-Stellen und Fahrschulen, von denen Prüfungen starten. Je kräftiger die Farbe, desto öfter führt eine Prüfungsfahrt hier vermutlich entlang. Berechnet aus Fahrzeiten, keine echten Prüfungsrouten.',tip:'Diese Straßen besonders oft üben: Spurwahl, Abbiegen, Vorfahrt und Tempolimit sollten hier sicher sitzen.'},
  unfall:{t:'Unfall mit Verletzten',c:'#c22424',why:'',tip:''},
  beleg:{t:'Belegte Gefahrstelle',c:'#c8102e',why:'',tip:''},
  fsunfall:{t:'Prüfung & Fahrschule',c:'#c8102e',why:'',tip:''},
  tuev:{t:'TÜV',c:'#c8102e',why:'',tip:''}
};
/* Themen-Gruppen für „Alle Themen“. Neue W-Einträge ohne bekanntes g landen in „Weitere“. */
const GROUPS = [['vorfahrt', 'Vorfahrt & Kreuzungen'], ['strasse', 'Straßenarten & Regeln'], ['fuss', 'Fußgänger & Kinder'], ['tram', 'Tram & Bahn'], ['schnell', 'Schnellstraße'], ['aktuell', 'Aktuell & Unfälle'], ['weitere', 'Weitere']];
/* Haupt-Chips (Prüfungsklassiker), immer sichtbar */
const TOP = ['rvl', 'stop', 'tempo', 'kreisel', 'einbahn', 'spiel'];
/* Themen: jedes fasst eine oder mehrere Kategorien zusammen. s = kurzer Name für den Chip, g = Gruppe */
const W = [
  {id:'rvl',t:'Rechts vor links',c:'#1c6fd1',k:['rvl'],q:'est',g:'vorfahrt'},
  {id:'spiel',t:'Spielstraßen',c:'#6a45d9',k:['spiel','spielf'],q:'amt',g:'strasse'},
  {id:'einbahn',t:'Einbahnstraßen',c:'#8e3cc4',k:[],q:'osm',g:'strasse'},
  {id:'tempo',t:'Tempolimits',s:'Tempo',c:'#7a52cc',k:['t30zone'],q:'osm',g:'strasse'},
  {id:'kinder',t:'Kinder, Schulen, Kitas',c:'#c2287f',k:['schule','kita','spielplatz','kinderschild'],q:'osm',g:'fuss'},
  {id:'zebra',t:'Zebrastreifen',c:'#b03a82',k:['zebra'],q:'teil',g:'fuss'},
  {id:'ampel',t:'Ampeln',c:'#2b7bb9',k:['ampel'],q:'osm',g:'vorfahrt'},
  {id:'tram',t:'Straßenbahn',c:'#c75000',k:['tramstr','tramx','tramhalt'],q:'est',g:'tram'},
  {id:'rad',t:'Fahrradstraßen',c:'#6f52d0',k:['fahrrad'],q:'amt',g:'strasse'},
  {id:'bue',t:'Bahnübergänge',c:'#a8460a',k:['bue'],q:'est',g:'tram'},
  {id:'kreisel',t:'Kreisverkehre',c:'#4a5ce2',k:['kreisel','minikreisel'],q:'osm',g:'vorfahrt'},
  {id:'rundplatz',t:'Runde Plätze (kein Kreisverkehr)',c:'#4f6fb0',k:['rundplatz'],q:'osm',g:'vorfahrt'},
  {id:'vorfahrt',t:'Vorfahrtstraßen',c:'#1a64c0',k:['vorfahrt'],q:'teil',g:'vorfahrt'},
  {id:'stop',t:'Stoppschilder',c:'#d42020',k:['stop'],q:'foto',g:'vorfahrt'},
  {id:'schnell',t:'Tunnel & Auffahrten',c:'#0b7285',k:['tunnel','auffahrt'],q:'osm',g:'schnell'},
  {id:'bus',t:'Bushaltestellen',c:'#b23a96',k:['bus'],q:'osm',g:'fuss'},
  {id:'fuzo',t:'Fußgängerzonen',c:'#8a5aa8',k:['fuzo'],q:'amt',g:'strasse'},
  {id:'bau',t:'Baustellen',c:'#a86a00',k:['bau','abau'],q:'amt',g:'aktuell'},
  {id:'uschwer',t:'Unfallschwerpunkte',c:'#c02a2a',k:['uschwer'],q:'est',g:'aktuell'},
  {id:'busspur',t:'Busspuren',c:'#8648c6',k:['busspur'],q:'teil',g:'strasse'},
  {id:'beruhigung',t:'Schwellen & Engstellen',c:'#7d5fd6',k:['beruhigung','engstelle'],q:'osm',g:'strasse'},
  {id:'gruenpfeil',t:'Grünpfeil',c:'#1f6f9e',k:['gruenpfeil'],q:'teil',g:'vorfahrt'},
  {id:'abbiegen',t:'Mehrspurig abbiegen',c:'#4b63c9',k:['abbiegen'],q:'teil',g:'vorfahrt'},
  {id:'unfall',t:'Unfälle',c:'#c22424',k:[],q:'amt',g:'aktuell'},
  {id:'beleg',t:'Belegte Gefahrstellen',c:'#c8102e',k:['beleg','fsunfall','tuev'],q:'rech',g:'aktuell'},
  {id:'dichte',t:'Häufige Prüfungsstraßen',c:'#2b8a3e',k:[],q:'est',g:'aktuell'}
];
/* Nicht angezeigt (Daten bleiben in data/hz/vfa.json und vfs.json): „Vorfahrt gewähren“ (Zeichen 205, ~3.700) und
   „Vorfahrtstraße“-Schilder (Zeichen 306, ~3.200) stehen an fast jeder Hauptstraßen-Einmündung, als Übungsziel taugen sie nicht. */
const HIDDEN = new Set(['vfa', 'vfs']);
/* Wie verlässlich ist eine Ebene? Sichtbar am Thema nur bei „geschätzt“ und „lückenhaft“, alles im Dialog „Über die App & Daten“ */
const QD = {
  amt:['Amtlich','#0b6e4f','Daten der Stadt München oder der Statistischen Ämter.'],
  osm:['OpenStreetMap','#1971c2','Von Freiwilligen erfasst, in München meist gut gepflegt.'],
  teil:['Lückenhaft','#e8a200','In OpenStreetMap fehlen viele dieser Stellen. Fehlt ein Punkt, heißt das nichts.'],
  foto:['Auf Fotos erkannt','#0b7285','Von Mapillary automatisch auf Straßenfotos erkannt. Meist richtig, einzelne Fehler und Lücken sind möglich.'],
  est:['Geschätzt','#ae3ec9','Aus Kartendaten berechnet. Schilder vor Ort gehen vor.'],
  rech:['Recherche','#d7263d','Einzeln belegt, mit Quelle.']
};
const QHINT = {est: 'geschätzt', teil: 'lückenhaft'};
/* Tempo: vier Stufen statt acht Werte, damit man auf dem Handy 30 und 50 sofort auseinanderhält.
   Farben farbenblind-tauglich (Blau/Orange für die häufigen 30 und 50), je eine Reihe für hell und dunkel.
   Schrittgeschwindigkeit (≤ 10) zählt zu „≤ 20“, die seltene 40 (309 Abschnitte) zu „40–50“. Unbekannt grau. */
const SPD = [
  {id: '20', l: '≤ 20', d: 'Schrittgeschwindigkeit oder 20', c: ['#0f9a7a', '#0d8f78']},
  {id: '30', l: '30', d: 'Tempo 30', c: ['#2060d0', '#4f8cf2']},
  {id: '50', l: '40–50', d: 'meist 50, selten 40', c: ['#cc7a00', '#d28e05']},
  {id: '60', l: '≥ 60', d: '60 bis 100, große Ausfallstraßen', c: ['#b62d8a', '#f59ac8']}
];
const SPD_NONE = ['#b4b9bf', '#5d6964'];
/* Stufe eines Abschnitts aus dem Feld v (km/h): 0 = unbekannt */
const SPD_BAND = ['step', ['coalesce', ['get', 'v'], 0], '0', 1, '20', 30, '30', 40, '50', 60, '60'];
const UTYP = {1:'Fahrunfall',2:'Abbiegen',3:'Einbiegen / Kreuzen',4:'Fußgänger quert',5:'Ruhender Verkehr',6:'Längsverkehr',7:'Sonstiges'};
const UART = {1:'Zusammenstoß mit anfahrendem/haltendem Fahrzeug',2:'Auffahren auf Vorausfahrenden',3:'Seitlicher Zusammenstoß gleiche Richtung',4:'Gegenverkehr',5:'Einbiegen / Kreuzen',6:'Zusammenstoß mit Fußgänger',7:'Aufprall auf Hindernis',8:'Abkommen rechts',9:'Abkommen links',0:'Sonstige Art'};
const UKAT = {1:'tödlich',2:'schwer verletzt',3:'leicht verletzt'};
/* Lehre aus einem Unfalltyp (Unfallatlas „typ“) */
const LEHRE = {2: 'Beim Abbiegen Schulterblick und Fußgänger/Radler durchlassen.', 3: 'Vorfahrt klären: Schilder lesen, langsam vortasten.', 4: 'Hier queren oft Fußgänger: bremsbereit fahren.', 6: 'Abstand halten und Spurwechsel mit Schulterblick.', 1: 'Geschwindigkeit an die Strecke anpassen.', 5: 'Mit öffnenden Türen und ausparkenden Autos rechnen.'};
/* Anteil der Kinderunfälle je Stunde an Werktagen (Destatis 2025: Spitze 7–8 Uhr 12 %, 13–17 Uhr je 9 %), normiert auf 1 */
const KIDS = {6:.15,7:1,8:.55,9:.2,10:.2,11:.4,12:.6,13:.75,14:.65,15:.75,16:.75,17:.5,18:.3,19:.15};
/* Prüfgebiet: einfarbig-verlaufende Skala (Viridis), bewusst ohne Rot */
const PGC = ['#440154', '#3b528b', '#21918c', '#5ec962', '#bddf26'];
/* Dunkelmodus: gleiche Farbtöne, aber hell genug für den dunklen Kartengrund (dunkles Violett war dort unsichtbar) */
const PGC_D = ['#c4a5ff', '#8fa8ff', '#3fc1b5', '#6fdc6a', '#d4ef3c'];

/* Farben nach Gruppen: Vorfahrt Blau, Straßenarten Violett, Fußgänger & Kinder Magenta, Tram & Bahn Orange,
   Schnellstraße Petrol, Baustellen Ocker. Rot nur für Stoppschild und Unfälle. Alle Farben mit Kontrast ≥ 3:1
   auf hellem und dunklem Kartengrund (prüft tests/validate_style.mjs). */

/* ---------- Verkehrszeichen als Kartensymbole (ab Zoom SIGNZ statt Punkten) ----------
   Eigene, vereinfachte Zeichnungen nach den amtlichen Zeichen (gemeinfrei nach § 5 UrhG). Keine externen Dateien. */
const SIGNZ = 14;
const poly = pts => pts.map(p => p.map(v => +v.toFixed(2)).join(',')).join(' ');
const ngon = (n, r, rot = 0, cx = 24, cy = 24) => poly([...Array(n)].map((_, i) => { const a = rot + i * 2 * Math.PI / n; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; }));
const svg = b => `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48">${b}</svg>`;
const WARN = p => svg(`<path d="M24 3 46 43H2Z" fill="#d42020" stroke="#fff" stroke-width="2" stroke-linejoin="round"/><path d="M24 13.5 38 38.5H10Z" fill="#fff"/>${p}`);
/* Kreisverkehr: drei Pfeile gegen den Uhrzeigersinn */
const RING = (() => { let p = ''; for (let i = 0; i < 3; i++) { const a0 = -Math.PI / 2 + i * 2 * Math.PI / 3, a1 = a0 - 1.45, r = 11, P = a => [24 + r * Math.cos(a), 24 + r * Math.sin(a)];
  const [x0, y0] = P(a0), [x1, y1] = P(a1), t = [-Math.sin(a1), Math.cos(a1)], n = [Math.cos(a1), Math.sin(a1)];
  p += `<path d="M${x0.toFixed(2)} ${y0.toFixed(2)}A${r} ${r} 0 0 0 ${x1.toFixed(2)} ${y1.toFixed(2)}" fill="none" stroke="#fff" stroke-width="3.4"/>`;
  p += `<polygon points="${poly([[x1 - t[0] * 5, y1 - t[1] * 5], [x1 + n[0] * 4.6, y1 + n[1] * 4.6], [x1 - n[0] * 4.6, y1 - n[1] * 4.6]])}" fill="#fff"/>`; } return p; })();
const SIGNS = {
  z206: svg(`<polygon points="${ngon(8, 23, Math.PI / 8)}" fill="#fff"/><polygon points="${ngon(8, 21, Math.PI / 8)}" fill="#d42020"/><text x="24" y="28.3" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="12.5" fill="#fff">STOP</text>`),
  z306: svg(`<path d="M24 1 47 24 24 47 1 24Z" fill="#fff" stroke="#333" stroke-width="1.2"/><path d="M24 9.5 38.5 24 24 38.5 9.5 24Z" fill="#f5c400" stroke="#333" stroke-width="1"/>`),
  z102: WARN('<path d="M22.6 19.5h2.8v17h-2.8z M17 27.6h14v1.8H17z" fill="#111"/>'),
  rvlest: svg(`<circle cx="24" cy="24" r="14" fill="#1c6fd1" stroke="#fff" stroke-width="3"/><path d="M22.5 15.5h3v17h-3z M15.5 23h17v2h-17z" fill="#fff"/>`),
  z136: WARN('<g stroke="#111" stroke-width="2.2" stroke-linecap="round" fill="none"><path d="M19.5 26v5.5l-2 5 M19.5 31.5l2 5 M19.5 27l-3 3 M19.5 27l6 2.4 M27.5 28.5v4l-1.6 3.8 M27.5 32.5l1.6 3.8 M27.5 29.5l2.6 2.4"/></g><circle cx="19.5" cy="22.6" r="2.4" fill="#111"/><circle cx="27.5" cy="25.8" r="2" fill="#111"/>'),
  z201: svg(`<g transform="rotate(45 24 24)"><rect x="1.5" y="19.5" width="45" height="9" fill="#fff" stroke="#d42020" stroke-width="2"/><path d="M2.5 20.5h8v7h-8z M18 20.5h12v7H18z M37.5 20.5h8v7h-8z" fill="#d42020"/></g><g transform="rotate(-45 24 24)"><rect x="1.5" y="19.5" width="45" height="9" fill="#fff" stroke="#d42020" stroke-width="2"/><path d="M2.5 20.5h8v7h-8z M37.5 20.5h8v7h-8z" fill="#d42020"/></g>`),
  z215: svg(`<circle cx="24" cy="24" r="22.5" fill="#fff"/><circle cx="24" cy="24" r="21" fill="#1d5fb4"/>${RING}`),
  z3251: svg(`<rect x="1.5" y="5.5" width="45" height="37" rx="4" fill="#fff"/><rect x="3" y="7" width="42" height="34" rx="3" fill="#1d5fb4"/><path d="M7 36V26.5l5-5 5 5V36Z" fill="#fff"/><g stroke="#fff" stroke-width="2.2" stroke-linecap="round" fill="none"><path d="M24 22.5v7l-2 6 M24 29.5l2 6 M24 24.5l-3 3.5 M24 24.5l4 2.5 M33 27v4l-1.5 4 M33 31l1.5 4"/></g><circle cx="24" cy="19.2" r="2.3" fill="#fff"/><circle cx="33" cy="24.4" r="1.9" fill="#fff"/><circle cx="40" cy="34.5" r="2.2" fill="#fff"/>`),
  z720: svg(`<rect x="2" y="12" width="44" height="24" rx="3" fill="#111" stroke="#fff" stroke-width="2"/><path d="M9 21.5h19v-5l11 7.5-11 7.5v-5H9Z" fill="#37d058"/>`),
  z350: svg(`<rect x="2" y="2" width="44" height="44" rx="5" fill="#fff"/><rect x="3.5" y="3.5" width="41" height="41" rx="4" fill="#1d5fb4"/><path d="M24 7.5 42 40.5H6Z" fill="#fff"/><path d="M13 37h4v2.5h-4z M20 37h4v2.5h-4z M27 37h4v2.5h-4z M34 37h2.5v2.5H34z" fill="#111"/><g stroke="#111" stroke-width="2.2" stroke-linecap="round" fill="none"><path d="M24 22v6.5l-2.5 5 M24 28.5l3 5 M24 23.5l-3 3 M24 23.5l3.2 2.6"/></g><circle cx="24" cy="18.6" r="2.3" fill="#111"/>`)
};
/* Welche Kategorie zeigt welches Zeichen. pt = Punkte, ln = Linie (Symbol in der Mitte), fl = Fläche */
/* Reihenfolge = Zeichenreihenfolge: Stopp liegt oben */
const SIGN_OF = {rvl: ['case', ['to-boolean', ['get', 'b']], 'z102', 'rvlest'], zebra: 'z350', gruenpfeil: 'z720', minikreisel: 'z215', bue: 'z201', kinderschild: 'z136', stop: 'z206'};
const SIGN_LN = {kreisel: 'z215', spiel: 'z3251', vorfahrt: 'z306'}, SIGN_FL = {spielf: 'z3251'};
/* Legende im Blatt: Thema → Zeichen */
const SIGN_LEG = {stop: [['z206', 'Stopp']], vorfahrt: [['z306', 'Vorfahrtstraße']], rvl: [['z102', 'mit Warnschild'], ['rvlest', 'ohne Schild (geschätzt)']], kinder: [['z136', 'Warnschild Kinder']], bue: [['z201', 'Bahnübergang']], kreisel: [['z215', 'Kreisverkehr']], spiel: [['z3251', 'Spielstraße']], gruenpfeil: [['z720', 'Grünpfeil']], zebra: [['z350', 'Zebrastreifen']]};
const signURL = id => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(SIGNS[id]);
function loadSigns(m) {
  return Promise.all(Object.keys(SIGNS).map(id => new Promise(res => {
    const img = new Image(48, 48);
    img.onload = () => { try { if (!m.hasImage(id)) m.addImage(id, img, {pixelRatio: 2}); } catch (e) {} res(); };
    img.onerror = () => res();
    img.src = signURL(id);
  })));
}

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $ = id => document.getElementById(id);
const pad = n => String(n).padStart(2,'0');
const isoDay = d => `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const fmtDay = s => s ? s.split('-').reverse().join('.') : '';
const nf = n => n.toLocaleString('de-DE');
/* Suche: Groß/klein, Umlaute (ü = ue = u) und ß egal */
const norm = s => String(s || '').toLowerCase().replace(/ß/g, 'ss').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/([aou])e/g, '$1');
const wOf = id => W.find(w => w.id === id);
const grpOf = w => GROUPS.some(g => g[0] === w.g) ? w.g : 'weitere';
const mobile = () => matchMedia('(max-width: 860px)').matches;

/* ---------- Zustand (im Browser gemerkt) ---------- */
/* TomTom-Schlüssel aus config.js (beim Production-Deploy aus dem Repo-Secret TOMTOM_KEY) */
const TT_KEY = ((window.GFM_CONFIG || {}).tomtom || '').trim();
/* Test-Version (dev, /staging/): sichtbares Band, damit niemand sie für die echte App hält */
if ((window.GFM_CONFIG || {}).stage === 'staging' && document.body && document.body.insertAdjacentHTML) document.body.insertAdjacentHTML('afterbegin', '<div class="stage-band" role="note">Test-Version (dev), nicht die veröffentlichte App</div>');
let S = {on: ['rvl'], sp: 'all', utyp: [2,3,4], bez: 0, pg: null, mode: 'gefahr', pgHz: false, pgf: 'jetzt', pgLive: false};
try { S = {...S, ...JSON.parse(localStorage.getItem('gfm3') || '{}')}; } catch (e) {}
S.on = (S.on || []).filter(id => wOf(id));
if (S.mode !== 'pruef') S.mode = 'gefahr';
const saveS = () => { try { localStorage.setItem('gfm3', JSON.stringify(S)); } catch (e) {} };
const now = new Date();
$('kday').value = isoDay(now);
/* Baustellen: immer der heutige Stand (live geladen, sonst gespeichert) */
const bauDay = () => isoDay(new Date());
$('khour').value = Math.min(21, Math.max(5, now.getHours()));

let META = null, HZ = null, UNF = null, BAS = null, ROADS = null, PG = null;
let VIEW = 'list';      /* Gefahrstellen: 'list' = gewählte Themen, 'all' = Alle Themen */
let LAST = null;        /* zuletzt eingeschaltetes Thema liegt auf der Karte oben */

/* ---------- Chips ---------- */
const LAYERS_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/></svg>';
function renderWeak() {
  const bz = S.bez && META ? META.bezirke.find(b => b[0] === S.bez) : null;
  let h = bz ? `<button class="chip-area" data-area aria-label="Bezirk ${esc(bz[1])} entfernen">${esc(bz[1])} ×</button>` : '';
  if (S.mode === 'gefahr') {
    const ids = [...S.on.filter(id => !TOP.includes(id)), ...TOP].filter(wOf);
    h += ids.map(id => { const w = wOf(id); return `<button data-w="${w.id}" style="--c:${w.c}" aria-pressed="${S.on.includes(w.id)}"><span class="dot"></span>${esc(w.s || w.t)}</button>`; }).join('');
    h += `<button class="more" data-more aria-haspopup="true">${LAYERS_SVG}Alle Themen</button>`;
  }
  $('weak').innerHTML = h;
  if (bz) $('weak').scrollLeft = 0;
}
function toggleTopic(id, on) {
  const has = S.on.includes(id); if (on === undefined) on = !has;
  if (on && !has) { S.on = [...S.on, id]; LAST = id; }
  if (!on && has) S.on = S.on.filter(x => x !== id);
  saveS(); render(); apply();
}
$('weak').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.area !== undefined) { if (norm($('q').value) === norm(bezName())) { $('q').value = ''; $('qx').hidden = true; } setBez(0); return; }
  if (b.dataset.more !== undefined) { openAll(); return; }
  chipTopic(b.dataset.w);
});
/* Chip antippen zeigt nur dieses Thema (wie die Chips in Google Maps). Nochmal antippen blendet es aus.
   Mehrere Themen gleichzeitig gibt es über die Schalter in „Alle Themen“. */
function chipTopic(id) {
  hintSeen();
  if (S.on.length === 1 && S.on[0] === id) S.on = [];
  else { S.on = [id]; LAST = id; }
  if (!$('card').hidden) hide();
  saveS(); render(); apply();
}
/* Tempo: Auswahl (eine Stufe oder alle) und Legende */
if (!['all', ...SPD.map(x => x.id)].includes(S.sp)) S.sp = 'all';
const spCol = (x, d = dark()) => x.c[d ? 1 : 0];
function renderSpeeds() {
  $('speeds').innerHTML = [{id: 'all', l: 'Alle'}, ...SPD].map(x => `<button data-sp="${x.id}" aria-pressed="${S.sp === x.id}"${x.c ? ` style="--c:${spCol(x)}"` : ''}>${x.c ? '<i></i>' : ''}${esc(x.l)}</button>`).join('');
  $('spleg').innerHTML = SPD.map(x => `<li style="--c:${spCol(x)}"${S.sp !== 'all' && S.sp !== x.id ? ' class="off"' : ''}><i></i><b>${esc(x.l)}</b><span>${esc(x.d)}</span></li>`).join('') +
    `<li style="--c:${SPD_NONE[dark() ? 1 : 0]}"${S.sp !== 'all' ? ' class="off"' : ''}><i></i><b>?</b><span>Unbekannt. Innerorts gilt ohne Schild 50.</span></li>` +
    `<li class="zone"><i></i><b>Fläche</b><span>Amtliche Tempo-30-Zone</span></li>`;
}
$('speeds').addEventListener('click', e => {
  const b = e.target.closest('button[data-sp]'); if (!b) return;
  S.sp = b.dataset.sp; saveS(); renderSpeeds(); apply();
});
$('utyp').innerHTML = Object.entries(UTYP).map(([v,l]) => `<button class="chip" data-v="${v}" aria-pressed="${S.utyp.includes(+v)}">${esc(l)}</button>`).join('');
$('utyp').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return; const v = +b.dataset.v;
  S.utyp = S.utyp.includes(v) ? S.utyp.filter(x => x !== v) : [...S.utyp, v];
  b.setAttribute('aria-pressed', S.utyp.includes(v)); saveS(); apply(); renderList(); renderSum();
});

/* ---------- Blatt / Seitenleiste ---------- */
const bezName = () => S.bez && META ? (META.bezirke.find(b => b[0] === S.bez) || [0, ''])[1] : '';
function summary() {
  const T = totals(); let n = 0, has = false;
  for (const id of S.on) if (T[id] != null) { n += T[id]; has = true; }
  const what = S.on.length === 1 ? wOf(S.on[0]).t : `${S.on.length} Themen`;
  return {n, has, what};
}
function renderSum() {
  let s;
  if (S.mode === 'pruef') s = S.pg ? 'Prüfgebiet ab ' + pgTitle(S.pg) : 'Wo startet deine Prüfung?';
  else if (!S.on.length) s = 'Kein Thema gewählt';
  else { const m = summary(); s = (m.has ? `${nf(m.n)} Stellen · ` : '') + m.what; }
  $('sum').textContent = s;
  if (S.mode === 'gefahr') {
    const m = summary(), where = S.bez ? 'in ' + bezName() : 'in ganz München';
    /* Bei einem Thema steht die Zahl schon in der Zeile darunter */
    $('vt').textContent = !S.on.length ? 'Kein Thema gewählt' : m.has && S.on.length > 1 ? `${nf(m.n)} Stellen ${where}` : (S.bez ? 'In ' + bezName() : 'Ganz München');
  }
}
function renderList() {
  for (const o of document.querySelectorAll('.topics .opt')) $('opts').appendChild(o);
  const T = totals();
  const li = S.on.map(id => {
    const w = wOf(id); const T0 = T[id];
    let v = T0 != null ? nf(T0) : '';
    if (id === 'tempo') v = 'Straßen';
    if (id === 'unfall' && !UNF) v = 'lädt …';
    const qh = QHINT[w.q] && !(SIGN_LEG[id] || []).some(x => x[1].includes(QHINT[w.q])) ? `<details class="qh"><summary>${QHINT[w.q]}</summary><p>${esc(QD[w.q][2])}</p></details>` : '';
    const empty = T0 === 0 ? `<p class="empty-hit">${S.bez ? `In ${esc(bezName())} keine Stellen. <button class="link" data-allcity>Ganz München zeigen</button>` : 'Am gewählten Tag keine Stellen.'}</p>` : '';
    const sg = SIGN_LEG[id] ? `<p class="sigs" aria-label="Kartensymbole beim Heranzoomen">${SIGN_LEG[id].map(([ic, l]) => `<span><img src="${signURL(ic)}" alt="" width="20" height="20">${esc(l)}</span>`).join('')}</p>` : '';
    const kn = id === 'kreisel' && META ? krNote() : '';
    return `<li data-id="${id}" style="--c:${w.c}"><div class="th"><i></i><span class="n">${esc(w.t)}</span><b>${v}</b><button class="rm" data-rm="${id}" aria-label="${esc(w.t)} ausblenden">×</button></div>${qh}${sg}${kn}${empty}</li>`;
  });
  $('vl').innerHTML = li.join('') || '<li class="empty">Wähle oben ein Thema, z. B. Rechts vor links.</li>';
  for (const id of S.on) { const o = $('opt-' + id), host = document.querySelector(`.topics li[data-id="${id}"]`); if (o && host) host.appendChild(o); }
  if (S.on.includes('bau')) renderBau();
  if (S.on.includes('rvl')) {
    const nb = HZ ? HZ.features.filter(f => f.properties.k === 'rvl' && f.properties.b && (!S.bez || f.properties.z === S.bez)).length : 0;
    $('rvlb').textContent = nb ? `Größere Punkte (${nf(nb)}): Warnschild „Kreuzung“ (Zeichen 102) auf Fotos bestätigt.` : '';
  }
}
$('vl').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.rm) toggleTopic(b.dataset.rm, false);
  if (b.dataset.allcity !== undefined) setBez(0);
});
function renderAll() {
  const T = totals();
  $('groups').innerHTML = GROUPS.map(([g, gt]) => {
    const ws = W.filter(w => grpOf(w) === g); if (!ws.length) return '';
    return `<section class="grp"><h3>${esc(gt)}</h3><ul>${ws.map(w => `<li><label class="toggle" style="--c:${w.c}"><i></i><span>${esc(w.t)}${QHINT[w.q] ? `<em>${QHINT[w.q]}</em>` : ''}</span><small>${T[w.id] != null ? nf(T[w.id]) : ''}</small><input type="checkbox" class="sw" role="switch" data-w="${w.id}" ${S.on.includes(w.id) ? 'checked' : ''} aria-label="${esc(w.t)}"></label></li>`).join('')}</ul></section>`;
  }).join('');
}
$('groups').addEventListener('change', e => { const i = e.target.closest('input[data-w]'); if (i) toggleTopic(i.dataset.w, i.checked); });
function openAll() { VIEW = 'all'; hide(); render(); if (mobile()) setSheet('full'); else $('side').scrollTop = 0; }
$('allback').addEventListener('click', () => { VIEW = 'list'; render(); if (mobile()) setSheet('half'); });
$('more2').addEventListener('click', openAll);
$('allnone').addEventListener('click', () => { S.on = []; saveS(); render(); apply(); });

function render() {
  document.body.classList.toggle('pruef', S.mode === 'pruef');
  for (const b of document.querySelectorAll('.seg button')) b.setAttribute('aria-selected', String(b.dataset.mode === S.mode));
  const g = S.mode === 'gefahr';
  $('view').hidden = !(g && VIEW === 'list');
  $('all').hidden = !(g && VIEW === 'all');
  $('pg-pick').hidden = g || !!S.pg;
  $('pg-cur').hidden = g || !S.pg;
  renderWeak(); renderSum();
  if (g && VIEW === 'list') renderList();
  if (g && VIEW === 'all') renderAll();
  if (!g && !S.pg) renderPick();
  $('pghz').checked = !!S.pgHz;
  $('pglivebox').hidden = !TT_KEY;
  $('pglive').checked = !!S.pgLive;
}

/* ---------- Modus ---------- */
function setMode(m) {
  if (m === S.mode) return;
  S.mode = m; VIEW = 'list'; saveS(); hide(); hintSeen(); render(); apply();
  if (map && !S.bez && map.setMaxBounds) map.setMaxBounds(cityBounds());
  if (m === 'pruef') { loadPGIndex(); if (S.pg) showPG(S.pg, true); setSheet(S.pg ? 'half' : 'full'); }
  else setSheet('peek');
}
for (const b of document.querySelectorAll('.seg button')) b.addEventListener('click', () => setMode(b.dataset.mode));
$('pghz').addEventListener('change', e => { S.pgHz = e.target.checked; saveS(); apply(); });
$('pglive').addEventListener('change', e => { S.pgLive = e.target.checked; saveS(); apply(); });

/* ---------- Verkehr live: TomTom-Verkehrsfluss als Bildkacheln, nur mit Schlüssel und nur wenn eingeschaltet ---------- */
function liveLayer(on) {
  if (!map || !TT_KEY) return;
  if (on && !map.getLayer('live')) {
    /* relative0: Farbe = Tempo im Verhältnis zur freien Fahrt; 512er Kacheln sparen Abrufe */
    map.addSource('live', {type: 'raster', tileSize: 512, minzoom: 0, maxzoom: 22, attribution: '<a href="https://www.tomtom.com" target="_blank" rel="noopener">© TomTom</a>',
      tiles: ['https://api.tomtom.com/traffic/map/4/tile/flow/relative0/{z}/{x}/{y}.png?tileSize=512&key=' + encodeURIComponent(TT_KEY)]});
    map.addLayer({id: 'live', type: 'raster', source: 'live', minzoom: 10, paint: {'raster-opacity': .85}}, map.getLayer('labels') ? 'labels' : undefined);
  }
  if (map.getLayer('live')) map.setLayoutProperty('live', 'visibility', on ? 'visible' : 'none');
}

/* ---------- Handy: Blatt mit drei Höhen (Peek, halb, voll), ziehbar ---------- */
const sheet = $('sheet'), tog = $('tog'), PEEK = 72;
let detent = 'peek', drag = null;
function sheetY(d) {
  const H = sheet.offsetHeight || 0, vh = ($('app').offsetHeight || 0);
  return d === 'full' ? 0 : d === 'half' ? Math.max(0, H - Math.round(vh * .5)) : Math.max(0, H - PEEK);
}
function setSheet(d) {
  detent = d; tog.setAttribute('aria-expanded', String(d !== 'peek'));
  if (!mobile()) { sheet.style.removeProperty('--y'); return; }
  sheet.style.setProperty('--y', sheetY(d) + 'px');
}
const ORDER = ['peek', 'half', 'full'];
tog.addEventListener('pointerdown', e => {
  if (!mobile()) return;
  drag = {y0: e.clientY, s0: sheetY(detent), y: sheetY(detent), v: 0, ly: e.clientY, lt: e.timeStamp, moved: false};
  try { tog.setPointerCapture(e.pointerId); } catch (x) {}
  sheet.classList.add('drag');
});
tog.addEventListener('pointermove', e => {
  if (!drag) return;
  const dy = e.clientY - drag.y0; if (Math.abs(dy) > 5) drag.moved = true;
  drag.y = Math.min(sheetY('peek'), Math.max(0, drag.s0 + dy));
  const dt = e.timeStamp - drag.lt; if (dt > 0) drag.v = (e.clientY - drag.ly) / dt;
  drag.ly = e.clientY; drag.lt = e.timeStamp;
  sheet.style.setProperty('--y', drag.y + 'px');
});
function endDrag() {
  if (!drag) return; const d = drag; drag = null; sheet.classList.remove('drag');
  if (!d.moved) { setSheet(ORDER[(ORDER.indexOf(detent) + 1) % 3]); return; }
  let next;
  if (Math.abs(d.v) > .5) { const i = ORDER.indexOf(detent); next = ORDER[Math.max(0, Math.min(2, i + (d.v < 0 ? 1 : -1)))]; }
  else next = ORDER.reduce((a, b) => Math.abs(sheetY(b) - d.y) < Math.abs(sheetY(a) - d.y) ? b : a);
  setSheet(next);
}
tog.addEventListener('pointerup', endDrag);
tog.addEventListener('pointercancel', endDrag);
tog.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setSheet(ORDER[(ORDER.indexOf(detent) + 1) % 3]); } });
window.addEventListener && window.addEventListener('resize', () => setSheet(detent));
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape' || (e.target && e.target.id === 'q')) return;
  if (!$('card').hidden) hide(); else if (mobile()) setSheet('peek');
});

/* ---------- Karte ---------- */
const dark = () => { const t = document.documentElement.dataset.theme; return t ? t === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches; };
const PAL = () => dark()
  ? {pgc: PGC_D, kids: .55, bg:'#0f1714',park:'#16301f',water:'#123a4f',rail:'#56625c',case:'#05080a',minor:'#3a4741',sec:'#58676a',major:'#8a6d2c',mway:'#a35d32',label:'#d8e2dc',halo:'#0f1714',bez:'#9fb2a8',sel:'#ffffff'}
  : {pgc: PGC, kids: 1, bg:'#f3f2ee',park:'#dcebd6',water:'#bcdbe7',rail:'#b3b6b4',case:'#d3cfc6',minor:'#ffffff',sec:'#ffffff',major:'#f6e6bd',mway:'#f1cfa2',label:'#3c4043',halo:'#ffffff',bez:'#5f6b66',sel:'#16181d'};
// m = Beginn der 3-Minuten-Stufe; feste Stufen wie in der Legende .pgscale (0 · 9 · 15 · 21 · 24+ Min)
const pgRamp = c => ['step', ['get', 'm'], c[0], 9, c[1], 15, c[2], 21, c[3], 24, c[4]];
/* Legende der Prüfgebiet-Skala in den Farben des aktuellen Modus */
const pgScale = () => { const c = PAL().pgc; document.querySelectorAll('.pgscale span').forEach((el, i) => el.style.setProperty('--c', c[i])); };
const base = location.href.replace(/[#?].*$/, '').replace(/[^/]*$/, '');
const gl = (() => { try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch (e) { return false; } })();
if (!gl || !window.maplibregl) { $('load').innerHTML = '<b>Die Karte braucht WebGL.</b><span>Bitte in einem aktuellen Browser öffnen.</span>'; }
const P = PAL();
/* Schrift-Glyphen kommen aus fonts/glyphs.json (base64), weil .pbf-Dateien in der Vorschau nicht ausgeliefert werden.
   Die Datei lädt erst nach den Startdaten (FIRST), damit Beschriftungen dem ersten Kartenbild keine Leitung wegnehmen. */
let GLYPHS = null, firstDone;
const FIRST = new Promise(r => { firstDone = r; });
if (window.maplibregl) maplibregl.addProtocol('gfmfont', async params => {
  GLYPHS = GLYPHS || FIRST.then(() => fetch(base + 'fonts/glyphs.json')).then(r => r.json());
  const g = await GLYPHS, key = params.url.replace('gfmfont://', '').split(',')[0];
  const b64 = g[decodeURIComponent(key)];
  if (!b64) return {data: new ArrayBuffer(0)};
  const bin = atob(b64), u = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
  return {data: u.buffer};
});
const map = (gl && window.maplibregl) ? new maplibregl.Map({
  container: 'map', center: [11.565, 48.14], zoom: 12, minZoom: 10, maxZoom: 19,
  maxBounds: [[10.95, 47.85], [12.15, 48.5]],
  attributionControl: {compact: true, customAttribution: '<a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap-Mitwirkende</a> · Overture Maps · © Mapillary · LH München · Unfallatlas · MVV · <a href="info.html#quellen">Alle Quellen</a>'},
  style: {version: 8, glyphs: 'gfmfont://{fontstack}/{range}', sources: {}, layers: [{id: 'bg', type: 'background', paint: {'background-color': P.bg}}]}
}) : null;
if (map) {
  map.addControl(new maplibregl.NavigationControl({visualizePitch: true}), 'top-right');
  /* Standort-Knopf unten rechts, in Daumenreichweite (wie Google und Apple Maps) */
  if (maplibregl.GeolocateControl) {
    const geo = new maplibregl.GeolocateControl({fitBoundsOptions: {maxZoom: 15.5}, showAccuracyCircle: true});
    map.addControl(geo, 'bottom-right');
    /* „Was ist in meiner Nähe?“: Ausschnitt so wählen, dass die nächsten Stellen der gewählten Themen zu sehen sind */
    geo.on('geolocate', pos => {
      if (S.mode !== 'gefahr' || !S.on.length) return;
      const me = [pos.coords.longitude, pos.coords.latitude];
      const near = S.on.flatMap(id => wOf(id).k.flatMap(k => navList(k) || [])).map(x => [dist2(x.ll, me), x.ll]).sort((a, b) => a[0] - b[0]).slice(0, 3);
      if (!near.length) return;
      const pts = [me, ...near.map(x => x[1])], b = bboxOf([{coordinates: pts}]);
      map.once('moveend', () => map.fitBounds(b, {padding: fitPad(), maxZoom: 16, duration: 600}));
    });
  }
  /* Kompass nur zeigen, wenn die Karte gedreht oder gekippt ist (Handy: kein Zoom-Knopf, dafür zwei Finger) */
  const rot = () => map.getContainer().classList.toggle('rot', Math.abs(map.getBearing()) > 1 || map.getPitch() > 1);
  map.on('rotate', rot); map.on('pitch', rot);
}

/* Laden in zwei Schritten (Bytes, dann JSON), damit die nächste Datei schon kommt, während die vorige verarbeitet wird */
async function getBytes(url, label) {
  const r = await fetch(url); if (!r.ok) throw new Error(url + ' ' + r.status);
  const rd = r.body.getReader(); let n = 0; const ch = [];
  for (;;) { const {done, value} = await rd.read(); if (done) break; ch.push(value); n += value.length; prog[label] = n; showProg(); }
  return ch;
}
/* Bytes direkt dekodieren (schneller als der Umweg über Blob.text()) */
const parseJSON = async ch => {
  const u = new Uint8Array(ch.reduce((a, c) => a + c.length, 0)); let o = 0;
  for (const c of ch) { u.set(c, o); o += c.length; }
  return JSON.parse(new TextDecoder().decode(u));
};
const getJSON = (url, label) => getBytes(url, label).then(parseJSON);
const prog = {};
const showProg = () => {
  const mb = (Object.values(prog).reduce((a, b) => a + b, 0) / 1e6).toFixed(1).replace('.', ',') + ' MB';
  const el = $('pr'); if (el) el.textContent = mb + ' geladen';
  const lh = $('lhp'); if (lh) lh.textContent = mb;
};
/* Schneller Start: Index (meta.json: Zählungen je Thema und Bezirk), Hauptstraßen und nur die Gefahrstellen der
   gewählten Themen (data/hz/<kategorie>.json) zuerst, die Grundkarte (Flächen, Wasser, Bezirke) daneben. Wohnstraßen (roads_wohn.json) kommen erst beim
   Heranzoomen, für Tempo/Einbahn oder die Straßensuche. Start sofort, nicht erst nach map.load. */
const DL = {}, HZB = {};
if (gl && window.maplibregl) {
  DL.meta = getBytes('data/meta.json', 'm'); DL.roads = getBytes('data/roads.json', 'r');
  DL.metaJ = DL.meta.then(parseJSON);
  DL.base = getBytes('data/base.json', 'b');
  /* Gefahrstellen der Start-Themen schon vorab holen (parallel zu den Hauptstraßen) */
  DL.hz = DL.metaJ.then(m => { for (const k of needHz(m)) HZB[k] = getBytes('data/hz/' + k + '.json', 'h' + k); });
  for (const p of Object.values(DL)) p.catch(() => {});
}
const mark = n => { try { performance.mark(n); } catch (e) {} };

const w = (a, b) => ['interpolate', ['exponential', 1.6], ['zoom'], 11, a, 18, b];
const meters = m => ['interpolate', ['exponential', 2], ['zoom'], 10, m * 1024 / 104500, 20, m * 1048576 / 104500];
const FC = (features = []) => ({type: 'FeatureCollection', features});
const spPaint = () => ['match', SPD_BAND, ...SPD.flatMap(x => [x.id, spCol(x)]), SPD_NONE[dark() ? 1 : 0]];
const PGL = ['pg_fill', 'h_pg_zeit', 'h_pg_grenze', 'h_pg_grenze2', 'h_pg_start'];

if (map) map.on('load', async () => {
  const fail = e => { const el = $('load') || $('lh'); if (el) { el.hidden = false; el.innerHTML = '<b>Daten konnten nicht geladen werden.</b> <span>' + esc(e.message) + '</span>'; } };
  await loadSigns(map);

  /* maxzoom 15: darüber vergrößert MapLibre die Kacheln nur, das spart Rechenzeit auf dem Handy */
  const GJ = {type: 'geojson', maxzoom: 15, tolerance: 0.5};
  /* Quellen zuerst leer, Daten kommen nach und nach (setData) */
  map.addSource('base', {...GJ, data: FC()});
  map.addSource('roads', {...GJ, data: FC()});
  map.addSource('hz', {...GJ, data: FC()});
  map.addSource('unf', {...GJ, data: FC()});
  map.addSource('baupt', {type: 'geojson', data: FC()});
  const add = l => map.addLayer(l);
  add({id: 'park', type: 'fill', source: 'base', filter: ['==', ['get', 'k'], 'park'], paint: {'fill-color': P.park}});
  add({id: 'water', type: 'fill', source: 'base', filter: ['==', ['get', 'k'], 'water'], paint: {'fill-color': P.water}});
  add({id: 'river', type: 'line', source: 'base', filter: ['==', ['get', 'k'], 'river'], paint: {'line-color': P.water, 'line-width': w(1.5, 8)}});
  add({id: 'rail', type: 'line', source: 'base', filter: ['==', ['get', 'k'], 'rail'], paint: {'line-color': P.rail, 'line-width': w(0.8, 3), 'line-dasharray': [4, 2]}});
  /* Flächen unter den Straßen */
  for (const k of ['t30zone', 'fuzo', 'spielf', 'bau']) add({id: 'h_' + k, type: 'fill', source: 'hz', filter: ['==', ['get', 'k'], k], paint: {'fill-color': C[k].c, 'fill-opacity': k === 't30zone' ? .08 : .35, 'fill-outline-color': C[k].c}});
  add({id: 'kids', type: 'circle', source: 'hz', filter: ['match', ['get', 'k'], ['schule', 'kita'], true, false], paint: {'circle-radius': meters(300), 'circle-color': C.schule.c, 'circle-opacity': .12, 'circle-blur': .6}});
  /* Straßen wie in Google Maps: Hülle + Füllung je Klasse */
  const cls = (a, b, c, d, e) => ['match', ['get', 'c'], [0, 1], a, 2, b, 3, c, 4, d, e];
  add({id: 'rcase', type: 'line', source: 'roads', layout: {'line-cap': 'round', 'line-join': 'round'}, paint: {'line-color': P.case, 'line-width': ['interpolate', ['exponential', 1.6], ['zoom'], 11, cls(2.6, 2.2, 1.8, 1.4, .8), 18, cls(28, 24, 20, 17, 14)]}});
  add({id: 'road', type: 'line', source: 'roads', layout: {'line-cap': 'round', 'line-join': 'round'}, paint: {'line-color': cls(P.mway, P.major, P.major, P.sec, P.minor), 'line-width': ['interpolate', ['exponential', 1.6], ['zoom'], 11, cls(1.8, 1.5, 1.2, 1, .5), 18, cls(24, 20, 17, 14, 11)], 'line-opacity': ['case', ['==', ['get', 't'], 1], .5, 1]}});
  add({id: 'speed', type: 'line', source: 'roads', layout: {'line-cap': 'round', visibility: 'none', 'line-sort-key': ['case', ['==', SPD_BAND, '0'], 0, 1]}, paint: {'line-color': spPaint(), 'line-width': ['interpolate', ['exponential', 1.6], ['zoom'], 11, ['case', ['==', SPD_BAND, '0'], 1, 1.6], 18, ['case', ['==', SPD_BAND, '0'], 5, 9]], 'line-opacity': ['case', ['==', SPD_BAND, '0'], .7, 1]}});
  add({id: 'oneway', type: 'line', source: 'roads', filter: ['!=', ['coalesce', ['get', 'o'], 0], 0], layout: {visibility: 'none', 'line-cap': 'round'}, paint: {'line-color': C.einbahn.c, 'line-width': w(1.5, 7), 'line-opacity': .8}});
  add({id: 'oneway-arrow', type: 'symbol', source: 'roads', minzoom: 14.5, filter: ['!=', ['coalesce', ['get', 'o'], 0], 0], layout: {visibility: 'none', 'symbol-placement': 'line', 'symbol-spacing': 90, 'text-field': ['case', ['==', ['get', 'o'], 1], '→', '←'], 'text-font': ['NotoSansMedium'], 'text-size': 16, 'text-keep-upright': false, 'text-allow-overlap': true}, paint: {'text-color': '#ffffff', 'text-halo-color': C.einbahn.c, 'text-halo-width': 2}});
  /* Linien-Gefahrstellen */
  for (const k of ['spiel', 'fahrrad', 'tramstr', 'tunnel', 'auffahrt', 'abau', 'kreisel', 'rundplatz', 'vorfahrt', 'busspur']) add({id: 'h_' + k, type: 'line', source: 'hz', filter: ['all', ['==', ['get', 'k'], k], ['match', ['geometry-type'], ['LineString', 'MultiLineString'], true, false]], layout: {'line-cap': 'round'}, paint: {'line-color': C[k].c, 'line-width': w(k === 'tramstr' ? 2 : 3, k === 'tramstr' ? 6 : 12), 'line-opacity': .85, ...(k === 'tramstr' ? {'line-dasharray': [2, 1]} : k === 'rundplatz' ? {'line-dasharray': [1.5, 1]} : {})}});
  add({id: 'bezirk', type: 'line', source: 'base', filter: ['==', ['get', 'k'], 'bezirk'], paint: {'line-color': P.bez, 'line-width': ['case', ['==', ['get', 'z'], S.bez], 3, .8], 'line-dasharray': [3, 2], 'line-opacity': .7}});
  /* Straßennamen */
  add({id: 'labels', type: 'symbol', source: 'roads', minzoom: 13, filter: ['has', 'n'], layout: {'symbol-placement': 'line', 'text-field': ['get', 'n'], 'text-font': ['NotoSansRegular'], 'text-size': ['interpolate', ['linear'], ['zoom'], 13, 10, 18, 14], 'text-max-angle': 30, 'symbol-sort-key': ['get', 'c']}, paint: {'text-color': P.label, 'text-halo-color': P.halo, 'text-halo-width': 1.6}});
  add({id: 'blabels', type: 'symbol', source: 'base', maxzoom: 13.5, filter: ['==', ['get', 'k'], 'bezirk'], layout: {'symbol-placement': 'line', 'symbol-spacing': 400, 'text-field': ['get', 'n'], 'text-font': ['NotoSansItalic'], 'text-size': 12}, paint: {'text-color': P.bez, 'text-halo-color': P.halo, 'text-halo-width': 1.5}});
  /* Unfälle */
  add({id: 'u_heat', type: 'heatmap', source: 'unf', maxzoom: 15, paint: {'heatmap-radius': ['interpolate', ['linear'], ['zoom'], 10, 4, 15, 18], 'heatmap-opacity': ['interpolate', ['linear'], ['zoom'], 13, .8, 15, 0], 'heatmap-intensity': ['interpolate', ['linear'], ['zoom'], 10, .6, 15, 1.5], 'heatmap-color': ['interpolate', ['linear'], ['heatmap-density'], 0, 'rgba(0,0,0,0)', .2, '#ffd8a8', .5, '#ff922b', .8, '#e03131', 1, '#862e9c']}});
  add({id: 'h_unfall', type: 'circle', source: 'unf', minzoom: 13, paint: {'circle-radius': ['interpolate', ['linear'], ['zoom'], 14, 3, 18, 7], 'circle-color': ['match', ['get', 'kat'], 1, '#000000', 2, '#c92a2a', '#ff8787'], 'circle-stroke-color': '#fff', 'circle-stroke-width': 1, 'circle-opacity': ['interpolate', ['linear'], ['zoom'], 13.5, 0, 14.5, 1]}});
  /* Prüfgebiet: Straßen nach Minuten ab Startpunkt */
  map.addSource('pg', {...GJ, data: FC()});
  add({id: 'pg_fill', type: 'fill', source: 'pg', filter: ['==', ['get', 'k'], 'grenze'], paint: {'fill-color': P.pgc[1], 'fill-opacity': ['case', ['==', ['get', 'm'], 15], .1, .05]}});
  add({id: 'h_pg_zeit', type: 'line', source: 'pg', filter: ['==', ['get', 'k'], 'zeit'], layout: {'line-cap': 'round'}, paint: {'line-color': pgRamp(P.pgc), 'line-width': w(1.2, 5), 'line-opacity': .8}});
  add({id: 'h_pg_grenze', type: 'line', source: 'pg', filter: ['all', ['==', ['get', 'k'], 'grenze'], ['==', ['get', 'm'], 15]], paint: {'line-color': P.pgc[0], 'line-width': 3}});
  add({id: 'h_pg_grenze2', type: 'line', source: 'pg', filter: ['all', ['==', ['get', 'k'], 'grenze'], ['!=', ['get', 'm'], 15]], paint: {'line-color': P.pgc[0], 'line-width': 2.5, 'line-dasharray': [3, 2]}});
  add({id: 'h_pg_start', type: 'circle', source: 'pg', filter: ['==', ['get', 'k'], 'pgstart'], paint: {'circle-color': P.pgc[0], 'circle-radius': 8, 'circle-stroke-color': '#fff', 'circle-stroke-width': 3}});
  /* Häufige Prüfungsstraßen: Stufe 1 (hell) bis 6 (kräftig) */
  map.addSource('dichte', {...GJ, data: FC()});
  add({id: 'h_dichte', type: 'line', source: 'dichte', layout: {'line-cap': 'round', visibility: 'none'}, paint: {'line-color': ['match', ['get', 's'], 1, '#d3f9d8', 2, '#8ce99a', 3, '#40c057', 4, '#1c7ed6', 5, '#1864ab', '#0b3d91'], 'line-width': ['interpolate', ['linear'], ['zoom'], 11, ['*', .4, ['get', 's']], 18, ['+', 4, ['get', 's']]], 'line-opacity': .85}});
  /* Punkte */
  /* Haltestellen: Punkt umso größer, je öfter Bus bzw. Tram fahren (Takt laut MVV-Fahrplan, Feld tph) */
  const takt = ['interpolate', ['linear'], ['coalesce', ['get', 'tph'], 4], 2, .75, 6, 1, 20, 1.6];
  const rad = (k, stops) => ['interpolate', ['linear'], ['zoom'], ...stops.flatMap(([z, r]) => [z, k === 'bus' || k === 'tramhalt' ? ['*', r, takt] : r])];
  /* Rechts vor links: Kreuzungen mit Warnschild (Zeichen 102, Feld b) größer und oben, auch herausgezoomt */
  const rvlB = (a, b) => ['case', ['to-boolean', ['get', 'b']], b, a];
  const RVL_PT = {'circle-color': C.rvl.c, 'circle-radius': ['interpolate', ['linear'], ['zoom'], 10, rvlB(1.6, 3), 12, rvlB(2.6, 4.5), 14, rvlB(4.5, 7)], 'circle-stroke-color': '#fff', 'circle-stroke-width': ['interpolate', ['linear'], ['zoom'], 10, rvlB(0, 1), 13, rvlB(1, 2)], 'circle-opacity': rvlB(.75, 1)};
  for (const k of ['spielplatz', 'bus', 'ampel', 'zebra', 'kita', 'schule', 'rvl', 'stop', 'tramx', 'tramhalt', 'bue', 'minikreisel', 'beruhigung', 'fuzo_pt', 'kinderschild', 'engstelle', 'gruenpfeil', 'abbiegen', 'busfahrbahn']) {
    if (!C[k]) continue;
    /* auf jeder Zoomstufe sichtbar: herausgezoomt kleine Punkte, nah größere mit Rand */
    add({id: 'h_' + k + '_pt', type: 'circle', source: 'hz', ...(SIGN_OF[k] ? {maxzoom: SIGNZ} : {}), ...(k === 'rvl' ? {layout: {'circle-sort-key': rvlB(0, 1)}} : {}), filter: ['all', ['==', ['get', 'k'], k], ['==', ['geometry-type'], 'Point']], paint: k === 'rvl' ? RVL_PT : {'circle-color': C[k].c, 'circle-radius': rad(k, [[10, 1.6], [12, 2.6], [14, 4.5], [16, 7], [18, 10]]), 'circle-stroke-color': '#fff', 'circle-stroke-width': ['interpolate', ['linear'], ['zoom'], 11, 0, 13, 1], 'circle-opacity': .9}});
  }
  /* Nah herangezoomt: Verkehrszeichen statt Punkten (Linien und Flächen bekommen das Zeichen zusätzlich) */
  const isz = ['interpolate', ['linear'], ['zoom'], SIGNZ, .8, 16, 1, 18, 1.25];
  for (const [k, ic] of Object.entries(SIGN_OF)) add({id: 'h_' + k + '_sym', type: 'symbol', source: 'hz', minzoom: SIGNZ, filter: ['all', ['==', ['get', 'k'], k], ['==', ['geometry-type'], 'Point']], layout: {'icon-image': ic, 'icon-size': isz, 'icon-allow-overlap': true, 'icon-ignore-placement': true, 'symbol-sort-key': ['case', ['to-boolean', ['get', 'b']], 1, 0]}});
  for (const [k, ic] of Object.entries({...SIGN_LN, ...SIGN_FL})) add({id: 'h_' + k + '_sym', type: 'symbol', source: 'hz', minzoom: SIGNZ, filter: ['==', ['get', 'k'], k], layout: {'icon-image': ic, 'icon-size': isz, 'symbol-placement': SIGN_LN[k] ? 'line-center' : 'point', 'icon-allow-overlap': k !== 'spiel', 'icon-ignore-placement': true}});
  /* Unfallschwerpunkte: Kreisgröße nach Zahl der Unfälle */
  add({id: 'h_uschwer_pt', type: 'circle', source: 'hz', filter: ['==', ['get', 'k'], 'uschwer'], paint: {'circle-color': C.uschwer.c, 'circle-opacity': .8, 'circle-stroke-color': '#fff', 'circle-stroke-width': 1.5, 'circle-radius': ['interpolate', ['linear'], ['zoom'], 10, ['interpolate', ['linear'], ['get', 'u'], 15, 3, 45, 7], 16, ['interpolate', ['linear'], ['get', 'u'], 15, 9, 45, 18]]}});
  add({id: 'h_bau_pt', type: 'circle', source: 'baupt', maxzoom: 14, filter: ['==', ['get', 'k'], 'bau'], paint: {'circle-color': C.bau.c, 'circle-radius': 3.5, 'circle-stroke-color': '#fff', 'circle-stroke-width': 1}});
  for (const k of ['beleg', 'fsunfall', 'tuev']) add({id: 'h_' + k + '_pt', type: 'circle', source: 'hz', filter: ['==', ['get', 'k'], k], paint: {'circle-color': C[k].c, 'circle-radius': ['interpolate', ['linear'], ['zoom'], 10, 6, 16, 12], 'circle-stroke-color': '#fff', 'circle-stroke-width': 3}});

  /* Gewählter Stadtbezirk: Umgebung abgedunkelt */
  map.addSource('mask', {type: 'geojson', data: FC()});
  add({id: 'mask', type: 'fill', source: 'mask', paint: {'fill-color': P.bg, 'fill-opacity': .72}});
  add({id: 'mask-line', type: 'line', source: 'mask', paint: {'line-color': '#0b6e4f', 'line-width': 3}});
  /* Angetippte Stelle bzw. gefundene Straße hervorheben */
  map.addSource('sel', {type: 'geojson', data: FC()});
  add({id: 'sel_line', type: 'line', source: 'sel', filter: ['!=', ['geometry-type'], 'Point'], layout: {'line-cap': 'round', 'line-join': 'round'}, paint: {'line-color': P.sel, 'line-width': w(4, 14), 'line-opacity': .45}});
  add({id: 'sel_pt', type: 'circle', source: 'sel', filter: ['==', ['geometry-type'], 'Point'], paint: {'circle-radius': 14, 'circle-color': 'rgba(0,0,0,0)', 'circle-stroke-width': 4, 'circle-stroke-color': P.sel}});
  apply(); render(); recolor();
  map.on('click', onClick);
  if (S.mode === 'pruef') { loadPGIndex(); if (S.pg) showPG(S.pg, true); }

  /* 1. Index (Zählungen je Thema und Bezirk) */
  try { META = await DL.metaJ; } catch (e) { fail(e); firstDone(); return; }
  HZ = FC(); BAU.saved = (META.erstellt || '').slice(0, 10);
  render();
  /* 2. Hauptstraßen und die Gefahrstellen der gewählten Themen; Grundkarte (Flächen, Wasser, Bezirke) daneben */
  await DL.hz.catch(() => {});
  const start = needHz().map(loadHz);
  DL.base.then(parseJSON).then(d => {
    BAS = d; BZR = null; map.getSource('base').setData(BAS);
    if (S.bez) area(false);
    render(); mark('gfm-base');
  }).catch(fail);
  try { ROADM = (await DL.roads.then(parseJSON)).features; } catch (e) { fail(e); firstDone(); return; }
  setRoads();
  if ($('load')) $('load').remove();
  $('lh').hidden = false;
  const at = document.querySelector('.maplibregl-ctrl-attrib');
  /* Namensnennung erst nach 5 s einklappen (OSMF-Attribution-Guidelines); beim Verschieben klappt MapLibre sie selbst ein */
  if (at) setTimeout(() => { at.classList.remove('maplibregl-compact-show'); at.removeAttribute('open'); }, 5000);
  map.once('idle', () => mark('gfm-map'));
  /* 3. Gefahrstellen der Start-Themen */
  await Promise.all(start);
  /* Messpunkt „erstes Bild“: Straßen und Start-Thema sind gezeichnet (docs/performance-s6.md) */
  const drawn = () => { if (map.isSourceLoaded('roads') && map.isSourceLoaded('hz')) { mark('gfm-bild'); map.off('render', drawn); } };
  map.on('render', drawn);
  /* erst jetzt Schrift laden (idle wartet auch auf die Schrift, darum nicht erst nach idle) */
  firstDone();
  map.once('idle', () => { mark('gfm-hz'); wohnCheck(); });
  map.on('moveend', wohnCheck);
});

/* ---------- Gefahrstellen je Kategorie nachladen ----------
   HZK: geladene Kategorien, HZ: alle geladenen zusammen (Quelle „hz“). Zählungen für nicht geladene Kategorien
   kommen aus meta.json (anzahl_bezirk), die Suche nutzt dafür suche.json. */
const HZK = {}, HZL = {};
let hzBusy = 0;
const hzOf = (id, m = META) => { const g = wOf(id); return g && m && m.teile ? g.k.filter(k => m.teile.includes(k)) : []; };
function needHz(m = META) { return S.mode === 'gefahr' || S.pgHz ? [...new Set(S.on.flatMap(id => hzOf(id, m)))] : []; }
function loadHz(k) {
  if (HZL[k]) return HZL[k];
  hzBusy++; hzHint();
  HZL[k] = (HZB[k] || getBytes('data/hz/' + k + '.json', 'h' + k)).then(parseJSON).then(d => {
    HZK[k] = d.features;
    if (k === 'bau' && d.erstellt) BAU.saved = d.erstellt.slice(0, 10);
    if (k === 'bau' || k === 'abau') mergeBau();
    hzChanged();
  }).catch(e => {
    delete HZL[k]; delete HZB[k]; render();
    const off = typeof navigator !== 'undefined' && navigator.onLine === false;
    const el = $('lht'); if (el) { $('lh').hidden = false; el.textContent = off ? 'Offline: Dieses Thema ist noch nicht gespeichert. Mit Internet einmal öffnen, dann geht es auch offline.' : 'Daten konnten nicht geladen werden (' + e.message + ').'; }
  }).finally(() => { hzBusy--; hzHint(); });
  return HZL[k];
}
/* Ladehinweis, solange Gefahrstellen geladen werden */
function hzHint() {
  const lh = $('lh'); if (!lh || !$('lht')) return;
  if (hzBusy > 0) { lh.hidden = false; $('lht').textContent = 'Gefahrstellen werden geladen …'; }
  else if (map) map.once('idle', () => { if (!hzBusy && !/nicht (geladen|gespeichert)/.test($('lht').textContent)) lh.hidden = true; });
}
function hzChanged() {
  if (!HZ) return;
  HZ.features = [].concat(...Object.values(HZK));
  if (map && map.getSource('hz')) { map.getSource('hz').setData(HZ); setBauPt(); }
  TOT = {}; IDX = null; render();
  if ($('q').value.trim().length >= 2 && document.activeElement === $('q')) renderRes();
}

/* ---------- Straßen: Hauptstraßen sofort, Wohnstraßen bei Bedarf ---------- */
const WOHN_Z = 12.5;
let ROADM = null, ROADW = null, wohnLoading = null;
function setRoads() {
  if (!ROADM || !map) return;
  ROADS = FC(ROADW ? ROADM.concat(ROADW) : ROADM);
  map.getSource('roads').setData(ROADS); IDX = null;
}
function loadWohn() {
  wohnLoading = wohnLoading || getJSON('data/roads_wohn.json', 'w').then(d => {
    ROADW = d.features; setRoads();
    if ($('q').value.trim().length >= 2 && document.activeElement === $('q')) renderRes();
  }).catch(() => { wohnLoading = null; });
  return wohnLoading;
}
/* Wohnstraßen braucht es nah herangezoomt, für Tempo und Einbahnstraßen */
function wohnCheck() {
  if (wohnLoading || !map || !ROADM) return;
  if ((map.getZoom && map.getZoom() >= WOHN_Z) || (S.mode === 'gefahr' && S.on.some(id => id === 'tempo' || id === 'einbahn'))) loadWohn();
}

/* Welche Kartenebenen gehören zu welchem Thema */
function layersFor(id) {
  const g = wOf(id); const out = [];
  for (const k of g.k) for (const suf of ['', '_pt', '_sym']) out.push('h_' + k + suf);
  if (id === 'einbahn') out.push('oneway', 'oneway-arrow');
  if (id === 'tempo') out.push('speed');
  if (id === 'kinder') out.push('kids');
  if (id === 'unfall') out.push('u_heat', 'h_unfall');
  if (id === 'bau') out.push('h_bau_pt');
  if (id === 'dichte') out.push('h_dichte');
  return out;
}
/* Unfalldaten erst laden, wenn die Ebene zum ersten Mal eingeschaltet wird */
let unfLoading = null;
function loadUnf() {
  unfLoading = unfLoading || getJSON('data/unfaelle.json', 'u').then(d => {
    UNF = d;
    map.getSource('unf').setData(FC(d.rows.map(r => ({type: 'Feature', geometry: {type: 'Point', coordinates: [r[0], r[1]]}, properties: {j: r[2], m: r[3], h: r[4], wd: r[5], kat: r[6], art: r[7], typ: r[8], rad: r[9], fuss: r[11]}}))));
    TOT = {}; render();
  }).catch(() => { unfLoading = null; });
  return unfLoading;
}

/* ---------- Baustellen live: Stadt München (WFS) und Autobahn GmbH ----------
   Startet, sobald das Thema Baustellen an ist, und blockiert den Start nicht. Beide Server erlauben CORS.
   Bei Fehler oder nach 6 Sekunden bleiben die gespeicherten Baustellen aus data/hz/bau.json und abau.json.
   Der Service Worker speichert diese Abrufe nie (fremde Server), „live“ heißt also immer: gerade geladen. */
const BAU_CITY = 'https://geoportal.muenchen.de/geoserver/mor_wfs/ows?service=WFS&version=1.1.0&request=GetFeature&typeName=mor_wfs:baustellen_opendata&outputFormat=application/json&srsName=EPSG:4326' +
  '&propertyName=shape,strasse_hausnr,beschreibung,beeintraechtigung,beginn_datum_kombiniert,ende_datum_kombiniert&CQL_FILTER=' + encodeURIComponent("art='Baumaßnahme'");
const BAU_AB = ['A8', 'A9', 'A92', 'A94', 'A95', 'A96', 'A99', 'A995'];
const BAU_ABURL = a => `https://verkehr.autobahn.de/o/autobahn/${a}/services/roadworks`;
const BAU_BBOX = [11.36, 48.06, 11.73, 48.25];  /* wie pipeline/config.py BBOX */
const BAU_TIMEOUT = 6000;
/* v zählt jede Änderung (für den Zahlen-Zwischenspeicher), live = Ergebnis des Abrufs */
const BAU = {v: 0, state: 'idle', live: null, t: null, saved: ''};
let bauLoading = null;
async function getLive(url) {
  const ac = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const tm = setTimeout(() => ac && ac.abort(), BAU_TIMEOUT);
  try { const r = await fetch(url, ac ? {signal: ac.signal, cache: 'no-store'} : undefined); if (!r.ok) throw new Error(r.status); return await r.json(); }
  finally { clearTimeout(tm); }
}
/* „17.12.2026 23:59“ oder „17.12.26“ → „2026-12-17“, sonst null */
function deDay(t) {
  const m = /(\d{1,2})\.(\d{1,2})\.(\d{4}|\d{2})\b/.exec(t || ''); if (!m) return null;
  return `${m[3].length === 2 ? '20' + m[3] : m[3]}-${pad(m[2])}-${pad(m[1])}`;
}
const inBox = g => { const c = g.coordinates.flat(Infinity); for (let i = 0; i < c.length; i += 2) if (c[i] >= BAU_BBOX[0] && c[i] <= BAU_BBOX[2] && c[i + 1] >= BAU_BBOX[1] && c[i + 1] <= BAU_BBOX[3]) return true; return false; };
function bauCity(d, day) {
  return (d.features || []).filter(f => f.geometry).map(f => {
    const p = f.properties || {};
    return {type: 'Feature', geometry: f.geometry, properties: {k: 'bau', n: p.strasse_hausnr || undefined, s: deDay(p.beginn_datum_kombiniert) || undefined, e: deDay(p.ende_datum_kombiniert) || undefined,
      why: (p.beschreibung || '').trim().slice(0, 400) || undefined, bt: (p.beeintraechtigung || '').trim().slice(0, 200) || undefined}};
  }).filter(f => (f.properties.s || '0000') <= day && (f.properties.e || '9999') >= day);
}
function bauAutobahn(list, day) {
  return list.filter(r => r.geometry && r.future !== true && inBox(r.geometry)).map(r => {
    const lines = (r.description || []).map(x => String(x).trim()).filter(Boolean), txt = lines.join(' ');
    /* Zeitraum steht nur im Text: „Beginn: 23.11.26“, „Ende: 31.12.28“ oder „zwischen dem 26.10.26 und dem 18.12.26“ */
    const pick = re => { const m = re.exec(txt); return m ? deDay(m[1]) || undefined : undefined; };
    const s = pick(/(?:Beginn:|zwischen dem)\s*(\d{1,2}\.\d{1,2}\.\d{2,4})/), e = pick(/(?:Ende:|und dem)\s*(\d{1,2}\.\d{1,2}\.\d{2,4})/);
    return {type: 'Feature', geometry: r.geometry, properties: {k: 'abau', n: r.title, sub: (r.subtitle || '').trim() || undefined, s, e, why: txt.slice(0, 400)}};
  }).filter(f => (f.properties.s || '0000') <= day && (f.properties.e || '9999') >= day);
}
function loadBauLive() {
  if (bauLoading) return bauLoading;
  BAU.state = 'loading'; renderBau();
  const day = bauDay();
  const city = getLive(BAU_CITY).then(d => bauCity(d, day)).catch(() => null);
  /* Autobahn je Strecke: fällt eine aus, bleiben für sie die gespeicherten Baustellen */
  const ab = Promise.all(BAU_AB.map(a => getLive(BAU_ABURL(a)).then(d => ({a, f: bauAutobahn(d.roadworks || [], day)})).catch(() => ({a, f: null}))));
  bauLoading = Promise.all([city, ab]).then(([c, a]) => {
    BAU.live = {city: c, ab: a}; BAU.t = new Date();
    BAU.state = c || a.some(x => x.f) ? 'live' : 'saved';
    if (HZK.bau && HZK.abau) { mergeBau(); hzChanged(); } else renderBau();
  });
  return bauLoading;
}
/* Gespeicherte Baustellen durch die live geladenen ersetzen (je Quelle nur, wenn der Abruf geklappt hat) */
function mergeBau() {
  if (!HZK.bau || !HZK.abau || !BAU.live || BAU.merged) return;
  const {city, ab} = BAU.live, okA = ab.filter(x => x.f).map(x => x.a);
  const abOf = n => (/^(A\d+)\b/.exec(n || '') || [])[1];
  const keep = f => { const k = f.properties.k; return k === 'bau' ? !city : k === 'abau' ? !okA.includes(abOf(f.properties.n)) : true; };
  const add = [...(city || []), ...ab.flatMap(x => x.f || [])];
  for (const f of add) { const z = bezirkId(anchor(f.geometry)); if (z) f.properties.z = z; }
  for (const k of ['bau', 'abau']) HZK[k] = HZK[k].filter(keep).concat(add.filter(f => f.properties.k === k));
  BAU.merged = true; BAU.v++;
}
function setBauPt() { if (map) map.getSource('baupt').setData(FC(HZ.features.filter(f => f.properties.k === 'bau').map(f => ({type: 'Feature', geometry: {type: 'Point', coordinates: anchor(f.geometry)}, properties: f.properties})))); }
/* Stand der Baustellen im Blatt: live mit Uhrzeit oder gespeichert mit Datum */
function bauStand() {
  if (BAU.state === 'loading') return {cls: 'load', t: 'Lade aktuelle Baustellen …'};
  const saved = BAU.saved ? `${fmtDay(BAU.saved)} (gespeichert)` : 'gespeichert';
  if (BAU.state !== 'live' && !HZK.bau && !HZL.bau) return {cls: '', t: 'Keine Verbindung, Baustellen sind noch nicht gespeichert.'};
  if (BAU.state !== 'live') return {cls: '', t: `Stand: ${saved}`};
  const hm = `heute ${pad(BAU.t.getHours())}:${pad(BAU.t.getMinutes())}, live`;
  const city = !!BAU.live.city, abOk = BAU.live.ab.filter(x => x.f).length, abAll = abOk === BAU_AB.length;
  if (city && abAll) return {cls: 'live', t: `Stand: ${hm}`};
  return {cls: 'live', t: `Stadt: ${city ? hm : saved} · Autobahn: ${abAll ? hm : abOk ? `${hm} (${abOk} von ${BAU_AB.length} Strecken)` : saved}`};
}
function renderBau() { const el = $('baustand'); if (!el) return; const b = bauStand(); el.className = 'baustand ' + b.cls; el.textContent = b.t; }
/* Stadtbezirk-Nummer eines Punkts (für live geladene Baustellen) */
function bezirkId(c) { const n = bezirkAt(c); const b = n && META ? META.bezirke.find(x => x[1] === n) : null; return b ? b[0] : 0; }

/* Häufige Prüfungsstraßen erst laden, wenn die Ebene zum ersten Mal eingeschaltet wird */
let dichteLoading = null, DICHTE = null;
function loadDichte() {
  dichteLoading = dichteLoading || getJSON('data/pruefdichte.json', 'd').then(d => {
    DICHTE = d; map.getSource('dichte').setData(d);
  }).catch(() => { dichteLoading = null; });
  return dichteLoading;
}

/* ---------- Prüfgebiet: erst Startpunkt wählen, dann Fläche laden ---------- */
let pgLoading = null, NEAR = null, PGSEQ = 0, PGRAW = null;
const PGFS = {};  /* Grenzen je Fahrschule, einzeln geladen */
/* Woher wissen wir, dass hier Prüfungen starten? Ohne Beleg kein Etikett (kein Daten-Jargon in der Liste) */
const BELEG = ['', 'Laut Fahrschulen', 'Bestätigt'];
const belegBadge = b => BELEG[b] ? `<span class="badge b${b}">${BELEG[b]}</span>` : '';
function loadPGIndex() {
  pgLoading = pgLoading || getJSON('data/pruefgebiet.json', 'g').then(d => { PG = d; if (map && !S.bez && map.setMaxBounds) map.setMaxBounds(cityBounds()); render(); return d; })
    .catch(() => { pgLoading = null; $('pg-tuev').innerHTML = '<li class="note">Startpunkte konnten nicht geladen werden.</li>'; });
  return pgLoading;
}
/* Stadtbezirk eines Punkts (für „Stadtteil“ in der Liste) */
let BZR = null;
function bezirkAt(c) {
  if (!BAS || !c) return '';
  BZR = BZR || BAS.features.filter(f => f.properties.k === 'bezirk').map(f => ({n: f.properties.n, r: f.geometry.type === 'LineString' ? [f.geometry.coordinates] : f.geometry.coordinates}));
  for (const b of BZR) for (const r of b.r) { let inside = false; for (let i = 0, j = r.length - 1; i < r.length; j = i++) { const [xi, yi] = r[i], [xj, yj] = r[j]; if ((yi > c[1]) !== (yj > c[1]) && c[0] < (xj - xi) * (c[1] - yi) / (yj - yi) + xi) inside = !inside; } if (inside) return b.n; }
  return '';
}
const tuevParts = s => { const [a, ...rest] = s.n.split(', '); return {title: a.replace(/^TÜV SÜD /, '').replace(/^Service-Center /, ''), street: rest.join(', ')}; };
function pgTitle(id) {
  if (!PG) return '…';
  if (id.startsWith('fs')) { const f = PG.fahrschulen[+id.slice(2)]; return f ? f.n : '…'; }
  const s = PG.starts.find(x => x.id === id); return s ? 'TÜV ' + tuevParts(s).title : '…';
}
function renderPick() {
  if (!PG) { $('pg-tuev').innerHTML = '<li class="note">Lade Startpunkte …</li>'; return; }
  $('pg-tuev').innerHTML = [...PG.starts].sort((a, b) => b.b - a.b).map(s => {
    const p = tuevParts(s), bz = bezirkAt(s.c);
    return `<li><button role="option" data-pg="${esc(s.id)}" aria-selected="false"><b>${esc(p.title)}</b><small>${esc(p.street)}${bz ? ' · ' + esc(bz) : ''}</small>${belegBadge(s.b)}</button></li>`;
  }).join('');
  renderFS();
}
function renderFS() {
  if (!PG) return;
  const q = norm($('pgq').value.trim()); let list = [];
  if (q.length >= 2) list = PG.fahrschulen.filter(f => norm(f.n + ' ' + (f.a || '')).includes(q)).slice(0, 30);
  else if (NEAR) list = NEAR;
  $('pg-fs').innerHTML = list.map(f => { const bz = bezirkAt(f.c); return `<li><button role="option" data-pg="fs${f.i}" aria-selected="false"><b>${esc(f.n)}</b><small>${esc(f.a || '')}${bz ? ' · ' + esc(bz) : ''}</small>${f.d != null ? `<span class="badge">${String(f.d.toFixed(1)).replace('.', ',')} km</span>` : ''}</button></li>`; }).join('');
  $('pgfsnote').hidden = !!list.length;
  if (q.length >= 2 && !list.length) { $('pgfsnote').hidden = false; $('pgfsnote').textContent = 'Keine Fahrschule gefunden. Versuch es mit dem Straßennamen.'; }
}
$('pgq').addEventListener('input', () => { NEAR = null; renderFS(); });
$('pgq').addEventListener('focus', () => { const h = document.querySelector('#pg-pick .pgsearch'); if (mobile() && h) { setSheet('full'); setTimeout(() => { const sc = $('sc'); sc.scrollTop += h.getBoundingClientRect().top - sc.getBoundingClientRect().top - 8; }, 320); } });
$('pgnear').addEventListener('click', () => {
  if (!navigator.geolocation || !PG) { $('pgfsnote').textContent = 'Standort ist in diesem Browser nicht verfügbar.'; return; }
  $('pgnear').textContent = 'Suche …';
  navigator.geolocation.getCurrentPosition(pos => {
    const {longitude: x, latitude: y} = pos.coords, kx = 111.32 * Math.cos(y * Math.PI / 180);
    NEAR = PG.fahrschulen.map(f => ({...f, d: Math.hypot((f.c[0] - x) * kx, (f.c[1] - y) * 110.57)})).sort((a, b) => a.d - b.d).slice(0, 10);
    $('pgq').value = ''; $('pgnear').textContent = 'In meiner Nähe'; renderFS();
  }, () => { $('pgnear').textContent = 'In meiner Nähe'; $('pgfsnote').hidden = false; $('pgfsnote').textContent = 'Standort nicht freigegeben. Suche stattdessen nach Name oder Straße.'; }, {timeout: 10000, maximumAge: 600000});
});
for (const id of ['pg-tuev', 'pg-fs']) $(id).addEventListener('click', e => { const b = e.target.closest('button[data-pg]'); if (b) pickPG(b.dataset.pg); });
function pickPG(id) {
  S.pg = id; saveS(); render(); apply();
  showPG(id, true);
  if (mobile()) setSheet('half');
}
$('pgchange').addEventListener('click', () => { S.pg = null; saveS(); render(); apply(); if (mobile()) setSheet('full'); });
/* Zeitfenster: „Jetzt“ (Uhrzeit in München) oder fest gewählt. Nachts gilt die ruhige Zeit (21 Uhr). */
const PGTAG = [['jetzt', 'Jetzt'], ['werktag', 'Mo–Fr'], ['sa', 'Sa'], ['so', 'So']];
function berlinNow() {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', {timeZone: 'Europe/Berlin', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23'}).formatToParts(new Date()).map(x => [x.type, x.value]));
  return {wd: p.weekday, h: +p.hour + +p.minute / 60};
}
function pgFenster() {
  const F = (PG && PG.modell.fenster) || [];
  if (!F.length) return null;
  const f = S.pgf !== 'jetzt' && F.find(x => x.id === S.pgf);
  if (f) return f;
  const {wd, h} = berlinNow();
  if (wd === 'Sat' || wd === 'Sun') return F.find(x => x.tag === (wd === 'Sat' ? 'sa' : 'so'));
  const w = F.filter(x => x.tag === 'werktag');
  return [...w].reverse().find(x => h >= x.von && h < 22) || w.find(x => x.id === PG.modell.ruhig) || w[w.length - 1];
}
function renderZeit() {
  const F = (PG && PG.modell.fenster) || [];
  $('pgzeit').hidden = !F.length;
  if (!F.length) return;
  const cur = pgFenster(), tag = S.pgf === 'jetzt' ? 'jetzt' : cur.tag;
  $('pgtag').innerHTML = PGTAG.map(([t, n]) => `<button data-t="${t}" aria-pressed="${t === tag}">${n}</button>`).join('');
  const w = F.filter(x => x.tag === 'werktag');
  $('pguhr').hidden = tag !== 'werktag';
  $('pguhr').innerHTML = w.map(x => `<button data-f="${esc(x.id)}" aria-pressed="${x.id === cur.id}">${x.h}</button>`).join('') + '<small>Uhr</small>';
}
$('pgzeit').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b || !PG) return;
  const F = PG.modell.fenster;
  if (b.dataset.f) S.pgf = b.dataset.f;
  else if (b.dataset.t === 'jetzt') S.pgf = 'jetzt';
  else if (b.dataset.t === 'werktag') { const c = pgFenster(); S.pgf = c && c.tag === 'werktag' ? c.id : (F.find(x => x.id === 'w16') || F[0]).id; }
  else { const f = F.find(x => x.tag === b.dataset.t); if (f) S.pgf = f.id; }
  saveS(); renderZeit(); redrawPG();
});
/* Rohdaten → Kartenobjekte für ein Fenster: Straßen tragen je Fenster ein Zeichen (z), Grenzen das Fenster (f) */
function pgFeats(raw, fid) {
  const F = PG.modell.fenster || [], i = F.findIndex(x => x.id === fid), st = PG.modell.stufe_min, out = [];
  for (const f of raw) {
    const p = f.properties;
    if (p.k === 'zeit' && p.z != null) { const c = p.z[i]; if (c && c !== '-') out.push({type: 'Feature', geometry: f.geometry, properties: {k: 'zeit', m: (c.charCodeAt(0) - 48) * st}}); }
    else if (p.k === 'grenze' && p.f != null) { if (p.f === fid) out.push(f); }
    else out.push(f);
  }
  return out;
}
async function showPG(id, fit) {
  const seq = ++PGSEQ;
  $('pgname').textContent = pgTitle(id); $('pgbadge').innerHTML = ''; $('pginfo').textContent = 'Wird geladen …';
  try {
    await loadPGIndex(); if (!PG) return;
    $('pgname').textContent = pgTitle(id); renderSum(); renderZeit();
    let raw, st, intro, badge;
    if (id.startsWith('fs')) {
      const f = PG.fahrschulen[+id.slice(2)]; if (!f) throw new Error('unbekannt');
      PGFS[f.i] = PGFS[f.i] || await getJSON('data/pg/fs/' + f.i + '.json', 'g');
      raw = PGFS[f.i].features; st = {n: f.n, c: f.c};
      badge = '<span class="badge">Fahrschule</span>';
      intro = `${f.a ? esc(f.a) + '. ' : ''}Laut einer Münchner Fahrschule startet nur die erste Prüfung des Tages am TÜV, weitere an der Fahrschule.`;
    } else {
      st = PG.starts.find(x => x.id === id); if (!st) throw new Error('unbekannt');
      raw = (await getJSON('data/pg/' + id + '.json', 'g')).features;
      await pgRuhig(id);
      badge = belegBadge(st.b);
      intro = `${esc(tuevParts(st).street)}. ${esc(st.bt)}` + (st.src ? ` (<a href="${esc(st.src)}" target="_blank" rel="noopener">Quelle</a>)` : '') + '.';
    }
    if (seq !== PGSEQ) return;
    PGRAW = {id, raw, st, intro, badge};
    drawPG(fit);
  } catch (e) { if (seq === PGSEQ) $('pginfo').textContent = 'Prüfgebiet konnte nicht geladen werden.'; }
}
/* Straßen, die man nur abends oder am Wochenende schafft, liegen in einer zweiten Datei: nur dann laden */
const PGEXTRA = {};
async function pgRuhig(id) {
  const f = pgFenster();
  if (id.startsWith('fs') || !f || !(PG.modell.ruhig_fenster || []).includes(f.id) || PGEXTRA[id]) return;
  try { PGEXTRA[id] = (await getJSON('data/pg/' + id + '_ruhig.json', 'g')).features; } catch (e) { /* ohne: nur Hauptdatei */ }
}
async function redrawPG() {
  const id = PGRAW && PGRAW.id; if (!id) return;
  const seq = PGSEQ;
  try {
    await pgRuhig(id);
    if (seq !== PGSEQ || !PGRAW || PGRAW.id !== id) return;
    drawPG(false);
  } catch (e) { if (seq === PGSEQ) $('pginfo').textContent = 'Prüfgebiet konnte nicht geladen werden.'; }
}
function drawPG(fit) {
  const {raw, st, intro, badge} = PGRAW, [a, b] = PG.modell.grenzen_min;
  const f = pgFenster(), fid = f ? f.id : null;
  const all = PGEXTRA[PGRAW.id] ? raw.concat(PGEXTRA[PGRAW.id]) : raw;
  let feats = fid ? pgFeats(all, fid) : all;
  const grenz = x => Object.fromEntries(x.filter(y => y.properties.k === 'grenze').map(y => [y.properties.m, y.properties]));
  const g = grenz(feats), ru = PG.modell.ruhig;
  if (fid && st.km && st.km[fid]) for (const m of [a, b]) g[m] = g[m] || (st.km[fid][String(m)] != null ? {km: st.km[fid][String(m)]} : undefined);
  /* Vergleich ruhige Zeit: Grenze aus den Daten, sonst Reichweite aus der Übersicht (Grenzen der ruhigen Fenster lädt die App erst bei Bedarf) */
  const rx = fid && !(PG.modell.ruhig_fenster || [ru]).includes(fid) ? grenz(pgFeats(all, ru))[b] || (st.km && st.km[ru] ? {km: st.km[ru][String(b)]} : null) : null;
  const km = x => x.rand ? 'weiter, als unsere Karte reicht' : `etwa ${nf(x.km)} km`;
  let h = '';
  if (g[a] && g[a].km != null) {
    const wann = f ? (S.pgf === 'jetzt' ? `jetzt (wie ${f.n})` : f.n) : 'den Tagesschnitt';
    h += `<b>Geschätzt für ${esc(wann)}:</b> in einer 30-Minuten-Prüfung ${km(g[a])}` + (g[b] && g[b].km != null ? `, in 45 Minuten ${km(g[b])}` : '') + ' weit (Luftlinie).';
    if (rx && rx.km != null && g[b] && g[b].km != null && !g[b].rand) h += ` Bei ruhigem Verkehr (${esc((PG.modell.fenster.find(x => x.id === ru) || {}).n || '')}): ${nf(rx.km)} km in 45 Minuten.`;
  }
  if (f && (f.tag !== 'werktag' || f.h < 7 || f.h > 17)) h += ' Prüfungen finden meist Mo–Fr zwischen 7 und 17 Uhr statt.';
  h = (h ? h.trim() + ' ' : '') + intro;
  feats = feats.concat([{type: 'Feature', geometry: {type: 'Point', coordinates: st.c}, properties: {k: 'pgstart', n: st.n}}]);
  map.getSource('pg').setData(FC(feats));
  $('pgbadge').innerHTML = badge; $('pginfo').innerHTML = h;
  apply();
  const bb = feats.find(x => x.properties.k === 'grenze' && x.properties.m === a);
  if (fit && bb && !S.bez) { const c = bb.geometry.coordinates.flat(Infinity); let x0 = 180, y0 = 90, x1 = -180, y1 = -90; for (let i = 0; i < c.length; i += 2) { x0 = Math.min(x0, c[i]); x1 = Math.max(x1, c[i]); y0 = Math.min(y0, c[i + 1]); y1 = Math.max(y1, c[i + 1]); } map.fitBounds([[x0, y0], [x1, y1]], {padding: fitPad()}); }
}
function fmtMin(m) { return String(m).replace('.', ',') + ' Minuten'; }
/* Rand beim Zoomen: auf dem Handy liegen oben Suche/Chips und unten das Blatt */
function fitPad() {
  if (!mobile()) return 40;
  /* Tablet: Blatt schwebt links (400 px), Karte rechts frei */
  if ((window.innerWidth || 0) >= 600) return {top: 130, bottom: 40, left: 430, right: 30};
  return {top: 130, bottom: Math.round(($('app').offsetHeight || 800) * .5) + 10, left: 20, right: 20};
}

function apply() {
  if (!map || !map.getLayer('road')) return;
  const hzOn = S.mode === 'gefahr' || S.pgHz;
  if (hzOn && S.on.includes('unfall') && !UNF) loadUnf();
  if (hzOn && S.on.includes('dichte') && !DICHTE) loadDichte();
  if (hzOn && S.on.includes('bau')) loadBauLive();
  for (const k of needHz()) loadHz(k);
  wohnCheck();
  for (const g of W) for (const l of layersFor(g.id)) if (map.getLayer(l)) map.setLayoutProperty(l, 'visibility', hzOn && S.on.includes(g.id) ? 'visible' : 'none');
  /* zuletzt gewähltes Thema oben */
  if (LAST && S.on.includes(LAST) && map.moveLayer) { for (const l of layersFor(LAST)) { const L = map.getLayer(l); if (L && L.type !== 'fill') map.moveLayer(l, 'mask'); } LAST = null; }
  /* Prüfgebiet nur im Modus Prüfgebiet; ohne gewählten Start blass als Kontext */
  for (const l of PGL) map.setLayoutProperty(l, 'visibility', S.mode === 'pruef' ? 'visible' : 'none');
  liveLayer(S.mode === 'pruef' && !!S.pgLive);
  map.setPaintProperty('h_pg_zeit', 'line-opacity', S.pg ? .8 : .25);
  for (const l of ['h_pg_grenze', 'h_pg_grenze2', 'h_pg_start']) map.setPaintProperty(l, l === 'h_pg_start' ? 'circle-opacity' : 'line-opacity', S.pg ? 1 : .3);
  /* Tempo: alle Stufen oder nur die gewählte (dann ohne „unbekannt“) */
  map.setFilter('speed', S.sp === 'all' ? ['all'] : ['==', SPD_BAND, S.sp]);
  /* Unfälle: Unfalltypen */
  const uf = ['in', ['get', 'typ'], ['literal', S.utyp.length ? S.utyp : [-1]]];
  map.setFilter('u_heat', uf); map.setFilter('h_unfall', uf);
  /* Baustellen am gewählten Tag */
  const day = bauDay();
  const bf = ['all', ['==', ['get', 'k'], 'bau'], ['<=', ['coalesce', ['get', 's'], '0000'], day], ['>=', ['coalesce', ['get', 'e'], '9999'], day]];
  map.setFilter('h_bau', bf); map.setFilter('h_bau_pt', bf);
  kids();
  map.setPaintProperty('bezirk', 'line-width', ['case', ['==', ['get', 'z'], S.bez], 3, .8]);
}

/* Kinder-Aufkommen nach Uhrzeit, Wochentag und Schulferien */
function kids() {
  const day = $('kday').value, h = +$('khour').value;
  const d = new Date(day + 'T12:00:00'); const wd = d.getDay();
  const fer = META && META.ferien.find(f => day >= f[0] && day <= f[1]);
  let k = KIDS[h] || .05, why;
  if (wd === 0 || wd === 6) { k = .15; why = 'Wochenende: keine Schulwege, aber Kinder auf Spielplätzen.'; }
  else if (fer) { k = .2; why = `${fer[2]} in Bayern: kaum Schulverkehr.`; }
  else why = k >= .9 ? 'Spitzenzeit: Schulbeginn, sehr viele Kinder auf dem Weg.' : k >= .6 ? 'Viele Kinder unterwegs: Schulschluss oder Kita-Abholzeit.' : k >= .3 ? 'Einige Kinder unterwegs.' : 'Wenige Kinder unterwegs.';
  $('kinfo').textContent = why;
  $('khout').textContent = `${pad(h)}:00 Uhr`;
  if (map && map.getLayer('kids')) map.setPaintProperty('kids', 'circle-opacity', (.05 + .35 * k) * PAL().kids);
}
for (const id of ['kday', 'khour']) $(id).addEventListener('input', kids);

/* Gesamtzahlen je Thema: ganz München oder gewählter Bezirk.
   Kreisel gibt es auch fürs Umland (z = 0, auf der Karte sichtbar). „Ganz München“ zählt nur die Stadt, das Umland steht extra (krNote). */
const UML = new Set(['kreisel', 'minikreisel']);
function abSum(k, city) { const a = (META && META.anzahl_bezirk || {})[k] || {}; return Object.entries(a).reduce((s, [z, n]) => s + (city && z === '0' && UML.has(k) ? 0 : n), 0); }
function krNote() {
  const a = k => (META.anzahl_bezirk || {})[k] || {}, u = k => a(k)['0'] || 0, c = k => abSum(k, false) - u(k);
  const muc = `${nf(c('kreisel'))} Kreisverkehre · ${nf(c('minikreisel'))} Mini-Kreisel`, uml = `${nf(u('kreisel'))} · ${nf(u('minikreisel'))}`;
  const top = S.bez ? `<b>In ${esc(bezName())}: ${nf(a('kreisel')[S.bez] || 0)} · ${nf(a('minikreisel')[S.bez] || 0)}</b><br>Ganz München: ${muc} · Umland: ${uml}` : `<b>München: ${muc}</b><br>Umland: ${uml} (auf der Karte mit dabei)`;
  return `<p class="note krn">${top}. München baut innerorts meist Ampeln statt Kreisel, deshalb sind es in der Stadt wenige. Im Umland gibt es viele, und Prüfungen führen oft dorthin.</p>`;
}
function anchor(g) { return g.type === 'Point' ? g.coordinates : g.type === 'LineString' ? g.coordinates[0] : g.type === 'Polygon' || g.type === 'MultiLineString' ? g.coordinates[0][0] : g.coordinates[0][0][0]; }
let TOT = {};
function totals() {
  if (!HZ || !META) return {};
  const key = S.bez + '|' + S.utyp.join() + '|' + (UNF ? 1 : 0) + '|' + bauDay() + '|' + BAU.v + '|' + Object.keys(HZK).join();
  if (TOT.key === key) return TOT.v;
  const n = {}, day = bauDay();
  for (const f of HZ.features) {
    const p = f.properties;
    if (S.bez ? p.z !== S.bez : !p.z && UML.has(p.k)) continue;
    if (p.k === 'bau' && !((p.s || '0000') <= day && (p.e || '9999') >= day)) continue;
    n[p.k] = (n[p.k] || 0) + 1;
  }
  const v = {};
  /* Nicht geladene Kategorien: Anzahl aus dem Index; Baustellen erst geladen (hängen vom Tag und vom Live-Abruf ab) */
  const AB = META.anzahl_bezirk || {};
  const cnt = k => HZK[k] ? n[k] || 0 : k === 'bau' || k === 'abau' ? null : !AB[k] ? 0 : S.bez ? AB[k][S.bez] || 0 : abSum(k, true);
  for (const g of W) { const c = g.k.map(cnt); v[g.id] = g.k.length && !c.includes(null) ? c.reduce((a, b) => a + b, 0) : null; }
  v.einbahn = S.bez ? null : META.anzahl.einbahn;
  v.tempo = null;  /* Tempo ist eine Straßenfärbung, keine Anzahl */
  v.unfall = UNF && !S.bez ? UNF.rows.filter(r => S.utyp.includes(r[8])).length : null;
  TOT = {key, v};
  return v;
}

/* Stadtbezirk wählen (über die Suche): hervorheben, Karte darauf begrenzen */
const CITY = [[11.2, 47.98], [11.9, 48.33]];
/* Im Prüfgebiet reicht das Netz ins Umland, dort darf die Karte weiter hinaus */
const cityBounds = () => S.mode === 'pruef' && PG ? [[PG.modell.netz[0] - .1, PG.modell.netz[1] - .05], [PG.modell.netz[2] + .1, PG.modell.netz[3] + .05]] : CITY;
function setBez(z) { S.bez = z; saveS(); apply(); area(); render(); }
function area(animate = true) {
  if (!map) return;
  const b = S.bez && META && META.bezirke.find(x => x[0] === S.bez);
  const src = map.getSource && map.getSource('mask');
  if (!b) {
    if (src) src.setData(FC());
    if (map.setMaxBounds) map.setMaxBounds(cityBounds());
    if (animate) map.flyTo({center: [11.565, 48.14], zoom: 11.5});
    return;
  }
  const rings = [];
  for (const f of (BAS ? BAS.features : [])) {
    if (f.properties.k !== 'bezirk' || f.properties.z !== S.bez) continue;
    const g = f.geometry, ls = g.type === 'LineString' ? [g.coordinates] : g.coordinates;
    for (const r of ls) if (r.length > 3) { const c = r.slice(); const a = c[0], e = c[c.length - 1]; if (a[0] !== e[0] || a[1] !== e[1]) c.push(a); rings.push(c); }
  }
  const world = [[10.5, 47.5], [12.6, 47.5], [12.6, 48.8], [10.5, 48.8], [10.5, 47.5]];
  if (src) src.setData({type: 'Feature', properties: {}, geometry: {type: 'Polygon', coordinates: [world, ...rings]}});
  const [x0, y0, x1, y1] = b[2], px = (x1 - x0) * .35, py = (y1 - y0) * .35;
  if (map.setMaxBounds) map.setMaxBounds(null);
  map.fitBounds([[x0, y0], [x1, y1]], {padding: fitPad(), animate});
  const lock = () => map.setMaxBounds && map.setMaxBounds([[x0 - px, y0 - py], [x1 + px, y1 + py]]);
  if (animate && map.once) map.once('moveend', lock); else lock();
}

/* ---------- Infokarte ---------- */
let detentBeforeCard = null;
function setSel(geoms) { if (map && map.getSource('sel')) map.getSource('sel').setData(FC(geoms.map(g => ({type: 'Feature', geometry: g, properties: {}})))); }
/* Mittelpunkt einer Stelle: Punkt, mittlerer Linienpunkt oder Mitte der Fläche */
function midOf(g) {
  if (g.type === 'Point') return g.coordinates;
  if (g.type === 'LineString') return g.coordinates[g.coordinates.length >> 1];
  if (g.type === 'MultiLineString') { const l = g.coordinates[0]; return l[l.length >> 1]; }
  const [[x0, y0], [x1, y1]] = bboxOf([g]); return [(x0 + x1) / 2, (y0 + y1) / 2];
}
const KX = Math.cos(48.14 * Math.PI / 180), dist2 = (a, b) => ((a[0] - b[0]) * KX) ** 2 + (a[1] - b[1]) ** 2;
/* ---------- Vorige / Nächste Stelle gleicher Art ----------
   Von der angetippten Stelle aus immer zur nächstgelegenen, noch nicht gezeigten Stelle (wie eine Lernkarte).
   Im gewählten Bezirk nur Stellen dieses Bezirks. */
let NAV = null;
function navList(k) {
  if (k === 'unfall') {
    if (!UNF) return null;
    const bz = S.bez && META ? (META.bezirke.find(b => b[0] === S.bez) || [])[2] : null;
    return UNF.rows.filter(r => S.utyp.includes(r[8]) && (!bz || (r[0] >= bz[0] && r[0] <= bz[2] && r[1] >= bz[1] && r[1] <= bz[3])))
      .map(r => ({ll: [r[0], r[1]], g: {type: 'Point', coordinates: [r[0], r[1]]}, p: {k: 'unfall', j: r[2], m: r[3], h: r[4], wd: r[5], kat: r[6], art: r[7], typ: r[8], rad: r[9], fuss: r[11]}}));
  }
  if (!HZ || !C[k] || HIDDEN.has(k) || ['zeit', 'grenze', 'pgstart', 'dichte'].includes(k)) return null;
  const day = bauDay();
  return HZ.features.filter(f => { const p = f.properties; return p.k === k && (!S.bez || p.z === S.bez) && (k !== 'bau' || ((p.s || '0000') <= day && (p.e || '9999') >= day)); })
    .map(f => ({ll: midOf(f.geometry), g: f.geometry, p: f.properties}));
}
function startNav(p, ll) {
  NAV = null; const list = navList(p.k); if (!list || list.length < 2) return;
  let best = -1, bd = Infinity;
  list.forEach((x, i) => { const d = dist2(x.ll, ll) + ((x.p.n || '') === (p.n || '') ? 0 : 1); if (d < bd) { bd = d; best = i; } });
  NAV = {k: p.k, list, seq: [best], pos: 0, seen: new Set([best])};
}
function nearestUnseen(from) {
  let best = -1, bd = Infinity; const a = NAV.list[from].ll;
  NAV.list.forEach((x, i) => { if (NAV.seen.has(i)) return; const d = dist2(x.ll, a); if (d < bd) { bd = d; best = i; } });
  return best;
}
function step(dir) {
  if (!NAV) return;
  if (dir > 0) { if (NAV.pos < NAV.seq.length - 1) NAV.pos++; else { const j = nearestUnseen(NAV.seq[NAV.seq.length - 1]); if (j < 0) return; NAV.seq.push(j); NAV.seen.add(j); NAV.pos++; } }
  else { if (NAV.pos > 0) NAV.pos--; else { const j = nearestUnseen(NAV.seq[0]); if (j < 0) return; NAV.seq.unshift(j); NAV.seen.add(j); } }
  const x = NAV.list[NAV.seq[NAV.pos]];
  setSel([x.g]); show(x.p, x.ll, true);
  const H = map.getContainer().clientHeight, cover = mobile() ? Math.round(H * .5) : $('card').offsetHeight + 32;
  map.easeTo({center: x.ll, zoom: Math.max(map.getZoom(), 15.5), offset: [0, -cover / 2 + (mobile() ? 40 : 0)], duration: 450});
}
document.addEventListener('keydown', e => {
  if (!NAV || $('card').hidden || (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') || e.altKey || e.ctrlKey || e.metaKey) return;
  const t = e.target; if (t && (/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || t.isContentEditable) || $('about').open) return;
  e.preventDefault(); e.stopPropagation(); step(e.key === 'ArrowRight' ? 1 : -1);
}, true);
function onClick(e) {
  const b = 10, ids = map.getStyle().layers.map(l => l.id).filter(id => (id.startsWith('h_') || id === 'oneway' || id === 'speed') && map.getLayoutProperty(id, 'visibility') !== 'none');
  const fs = map.queryRenderedFeatures([[e.point.x - b, e.point.y - b], [e.point.x + b, e.point.y + b]], {layers: ids});
  if (!fs.length) { hide(); return; }
  const order = f => f.layer.type === 'circle' || f.layer.type === 'symbol' ? 0 : f.layer.type === 'line' ? 1 : 2;
  /* Punkte vor Linien vor Flächen; unter gleichrangigen die Stelle, die am nächsten am Finger liegt */
  const px = f => { if (f.geometry.type !== 'Point') return 0; const q = map.project(f.geometry.coordinates); return (q.x - e.point.x) ** 2 + (q.y - e.point.y) ** 2; };
  fs.sort((a, b) => order(a) - order(b) || px(a) - px(b));
  const f = fs[0], ll = f.geometry.type === 'Point' ? f.geometry.coordinates : [e.lngLat.lng, e.lngLat.lat];
  setSel([f.geometry]);
  const fp = f.properties;
  show(f.layer.id === 'h_unfall' ? {k: 'unfall', ...fp} : f.layer.id === 'oneway' ? {k: 'einbahn', n: fp.n} : f.layer.id === 'speed' ? {k: 'tempo', n: fp.n, v: fp.v, vs: fp.vs, ...(fp.vs ? {why: 'Erlaubtes Höchsttempo, vom Schild auf einem Straßenfoto abgelesen.'} : {})} : fp, ll);
  reveal(ll);
}
/* Angetippte Stelle aus dem verdeckten Bereich (Karte bzw. Blatt) schieben */
function reveal(ll) {
  const pt = map.project(ll), H = map.getContainer().clientHeight;
  const cover = mobile() ? Math.round(H * .5) : $('card').offsetHeight + 32;
  if (pt.y > H - cover - 24 || pt.y < (mobile() ? 150 : 20)) map.easeTo({center: ll, offset: [0, -cover / 2 + (mobile() ? 40 : 0)], duration: 400});
}
function show(p, ll, keepNav) {
  hintSeen();
  if (!keepNav) startNav(p, ll || [11.565, 48.14]);
  const c = C[p.k] || C.beleg; let h = `<div class="k" style="color:${c.c}">${esc(c.t)}${p.ev && p.ev !== 'belegt' ? ' · ' + esc(p.ev) : ''}</div>`;
  if (p.k === 'unfall') {
    h += `<h3>${esc(UTYP[p.typ] || 'Unfall')}</h3><p>${esc(UART[p.art] || '')}, ${esc(UKAT[p.kat] || '')}. ${pad(p.m)}/${p.j}, gegen ${p.h} Uhr${p.rad ? ', Radfahrer beteiligt' : ''}${p.fuss ? ', Fußgänger beteiligt' : ''}.</p>`;
    h += `<p class="tip"><b>Lehre daraus:</b> ${esc(LEHRE[p.typ] || 'Aufmerksam fahren.')}</p><p class="note">Quelle: Unfallatlas, Statistische Ämter des Bundes und der Länder.</p>`;
  } else if (p.k === 'bau' || p.k === 'abau') {
    h += `<h3>${esc(p.n || 'Baustelle')}</h3>${p.sub ? `<p>${esc(p.sub)}</p>` : ''}${p.s || p.e ? `<p><b>${p.s && p.e ? `${fmtDay(p.s)} bis ${fmtDay(p.e)}` : p.e ? `bis ${fmtDay(p.e)}` : `seit ${fmtDay(p.s)}`}</b></p>` : ''}${p.bt ? `<p>${esc(p.bt)}</p>` : ''}${p.why ? `<p class="note">${esc(p.why)}</p>` : ''}<p class="tip"><b>So machst du es richtig:</b> ${esc(c.tip)}</p><p class="note">Quelle: ${p.k === 'bau' ? 'Landeshauptstadt München, Mobilitätsreferat' : 'Autobahn GmbH des Bundes'}.</p>`;
  } else {
    let title = p.n || c.t; if (p.k === 'fahrrad' && p.von) title += ` (${p.von} bis ${p.bis})`;
    if (p.k === 'zeit') title = `Etwa ${p.m} bis ${p.m + 3} Minuten ab Startpunkt`;
    if (p.k === 'dichte') title = `Stufe ${p.s} von 6`;
    if (p.k === 'grenze') title = `Grenze: ${fmtMin(p.m)} Hinweg`;
    h += `<h3>${esc(title)}</h3>`;
    if (p.k === 'tempo' && p.v) h += `<p><b>${p.v <= 10 ? 'Schrittgeschwindigkeit' : `Tempo ${p.v}`}</b> · ${p.vs ? '<span class="seen">Schild gesehen</span>' : 'laut Kartendaten'}</p>`;
    if (p.k === 'tempo' && !p.v) h += `<p><b>Tempo unbekannt</b> · keine Angabe in den Kartendaten. Innerorts gilt ohne Schild 50 km/h.</p>`;
    h += `${p.art ? `<p>${esc(p.art)}</p>` : ''}<p>${esc(p.why || c.why)}</p>`;
    if (p.k === 'rvl' && p.b) h += `<p><b>Durch Warnschild (Zeichen 102) bestätigt</b></p>`;
    if (p.k === 'minikreisel' && p.nb) h += `<p><b>Laut OpenStreetMap, nicht bestätigt</b></p>`;
    if (p.tph && (p.k === 'bus' || p.k === 'tramhalt')) { const n = Math.max(1, Math.round(p.tph)), tr = p.k === 'tramhalt'; h += `<p><b>Etwa ${n} ${tr ? (n === 1 ? 'Tram' : 'Trams') : (n === 1 ? 'Bus' : 'Busse')} pro Stunde</b>${p.lin ? ` (${p.lin.includes(',') ? 'Linien' : 'Linie'} ${esc(p.lin.replace(/,/g, ', '))})` : ''}, werktags 7 bis 19 Uhr laut Fahrplan.</p><p class="note">Quelle: Münchner Verkehrs- und Tarifverbund GmbH (MVV), Soll-Fahrplan (CC BY 4.0).</p>`; }
    const tip = p.k === 'uschwer' ? (LEHRE[p.ut] || '') + ' ' + c.tip : p.tip || c.tip; if (tip) h += `<p class="tip"><b>So machst du es richtig:</b> ${esc(tip)}</p>`;
    if (p.q === 'foto' || p.vs || ['kinderschild', 'engstelle'].includes(p.k)) h += `<p class="note">Quelle: Mapillary, automatisch auf Straßenfotos erkannt (CC BY-SA 4.0). Schilder vor Ort gehen vor.</p>`;
    if (p.src && /^https:\/\//.test(p.src)) h += `<p class="note">Quelle: <a href="${esc(p.src)}" target="_blank" rel="noopener">${esc(new URL(p.src).hostname.replace('www.', ''))}</a></p>`;
  }
  const k = p.k === 'unfall' ? 'unfall' : p.k;
  /* Vorige/Nächste direkt unter dem Titel: im halb offenen Blatt ohne Scrollen erreichbar */
  if (NAV && NAV.k === k) {
    const where = S.bez ? 'in ' + bezName() : UML.has(k) ? 'in München und Umland' : 'in ganz München';
    const nav = `<div class="cnav"><button class="ghost" id="cprev" aria-keyshortcuts="ArrowLeft" title="Vorige Stelle (Taste ←)">‹ Vorige</button><button class="ghost" id="cnext" aria-keyshortcuts="ArrowRight" title="Nächste Stelle (Taste →)">Nächste ›</button><span class="note">${nf(NAV.list.length)} ${esc(where)}</span></div>`;
    const i = h.indexOf('</h3>'); h = i < 0 ? h + nav : h.slice(0, i + 5) + nav + h.slice(i + 5);
  }
  if (ll) h += `<p class="street"><a href="https://www.mapillary.com/app/?lat=${ll[1].toFixed(6)}&lng=${ll[0].toFixed(6)}&z=17" target="_blank" rel="noopener">In Straßenansicht öffnen<span aria-hidden="true"> ↗</span></a> <span class="note">Mapillary, neuer Tab</span></p>`;
  $('cb').innerHTML = h; $('card').hidden = false;
  if ($('cprev')) { $('cprev').onclick = () => step(-1); $('cnext').onclick = () => step(1); }
  sheet.classList.add('card-open');
  if (mobile()) { if (detentBeforeCard == null) detentBeforeCard = detent; setSheet('half'); $('sc').scrollTop = 0; }
}
function hide() {
  if ($('card').hidden) return;
  $('card').hidden = true; sheet.classList.remove('card-open'); setSel([]); NAV = null;
  if (mobile() && detentBeforeCard != null) setSheet(detentBeforeCard);
  detentBeforeCard = null;
}
$('cx').onclick = hide;

/* ---------- Suche: Bezirke, Straßen, Gefahrstellen (gruppiert) ---------- */
let IDX = null, HITS = [], ACT = -1;
let SUCHE = null, sucheLoading = null;
function loadSuche() {
  sucheLoading = sucheLoading || getJSON('data/suche.json', 's').then(d => { SUCHE = d; IDX = null; if ($('q').value.trim().length >= 2) renderRes(); }).catch(() => { sucheLoading = null; });
  return sucheLoading;
}
function buildIdx() {
  const st = new Map(), hz = new Map();
  if (ROADS) ROADS.features.forEach((f, i) => { const n = f.properties.n; if (!n) return; const k = norm(n); let e = st.get(k); if (!e) st.set(k, e = {n, ids: []}); e.ids.push(i); });
  /* Gefahrstellen: geladene Kategorien aus den Daten, die übrigen aus suche.json (Name, Anzahl, Linie) */
  for (const k of (META.teile || [])) {
    if (HIDDEN.has(k)) continue;
    if (HZK[k]) for (const f of HZK[k]) { const p = f.properties; if (!p.n) continue; const key = norm(p.n) + '|' + k; let e = hz.get(key); if (!e) hz.set(key, e = {n: p.n, k, s: norm(p.n), cnt: 0, line: /Line/.test(f.geometry.type)}); e.cnt++; }
    else for (const [n, cnt, line] of ((SUCHE || {})[k] || [])) hz.set(norm(n) + '|' + k, {n, k, s: norm(n), cnt, line: !!line});
  }
  IDX = {bz: META.bezirke.map(b => ({z: b[0], n: b[1], s: norm(b[1])})), st: [...st].map(([s, e]) => ({...e, s})), hz: [...hz.values()]};
}
function find(q) {
  const s = norm(q), rank = x => x.s.startsWith(s) ? 0 : 1, by = (a, b) => rank(a) - rank(b) || a.n.length - b.n.length;
  const bz = IDX.bz.filter(x => x.s.includes(s)).sort(by).slice(0, 4);
  const st = IDX.st.filter(x => x.s.includes(s)).sort(by).slice(0, 5);
  const hz = IDX.hz.filter(x => x.s.includes(s)).sort(by).slice(0, 10);
  return [...bz.map(x => ({t: 'b', ...x})), ...st.map(x => ({t: 's', ...x})), ...hz.map(x => ({t: 'h', ...x}))];
}
function renderRes() {
  const q = $('q').value.trim(), res = $('res');
  $('qx').hidden = !q;
  if (q.length < 2 || !META) { res.innerHTML = ''; HITS = []; $('q').setAttribute('aria-expanded', 'false'); return; }
  if (!SUCHE) loadSuche();
  if (!ROADW) loadWohn();
  if (!IDX) buildIdx();
  HITS = find(q); ACT = -1;
  const T = {b: 'Bezirke', s: 'Straßen', h: 'Gefahrstellen'}; let last = '', h = '';
  HITS.forEach((x, i) => {
    if (x.t !== last) { h += `<li class="grp" role="presentation">${T[x.t]}</li>`; last = x.t; }
    let sub, dot;
    if (x.t === 'b') { sub = 'Stadtbezirk'; dot = '<i class="sq" style="--c:var(--acc)"></i>'; }
    else if (x.t === 's') { sub = 'Straße'; dot = '<i class="sq" style="--c:var(--mute)"></i>'; }
    else { const c = C[x.k] || C.beleg; sub = c.t + (x.cnt > 1 ? ` · ${nf(x.cnt)} ${x.line ? 'Abschnitte' : 'Stellen'}` : ''); dot = `<i style="--c:${c.c}"></i>`; }
    h += `<li class="hit" role="option" id="hit${i}" data-i="${i}">${dot}<span>${esc(x.n)}</span><small>${esc(sub)}</small></li>`;
  });
  res.innerHTML = h || '<li class="none">Keine Treffer</li>';
  $('q').setAttribute('aria-expanded', 'true');
}
function bboxOf(geoms) {
  let x0 = 180, y0 = 90, x1 = -180, y1 = -90;
  for (const g of geoms) { const c = g.coordinates.flat(Infinity); for (let i = 0; i < c.length; i += 2) { x0 = Math.min(x0, c[i]); x1 = Math.max(x1, c[i]); y0 = Math.min(y0, c[i + 1]); y1 = Math.max(y1, c[i + 1]); } }
  return [[x0, y0], [x1, y1]];
}
async function pick(i) {
  const x = HITS[i]; if (!x) return;
  $('res').innerHTML = ''; $('q').value = x.n; $('qx').hidden = false; $('q').blur(); $('q').setAttribute('aria-expanded', 'false');
  hintSeen();
  if (x.t === 'b') { hide(); setBez(x.z); return; }
  if (S.bez) setBez(0);
  if (x.t === 's') {
    hide(); const gs = x.ids.map(i => ROADS.features[i].geometry); setSel(gs);
    map.fitBounds(bboxOf(gs), {padding: fitPad(), maxZoom: 17}); return;
  }
  await loadHz(x.k);
  const fs = (HZK[x.k] || []).filter(f => f.properties.n === x.n), w0 = W.find(g => g.k.includes(x.k));
  if (!fs.length) return;
  if (S.mode !== 'gefahr') setMode('gefahr');
  if (w0 && !S.on.includes(w0.id)) toggleTopic(w0.id, true);
  show(fs[0].properties, midOf(fs[0].geometry)); setSel(fs.map(f => f.geometry));
  map.fitBounds(bboxOf(fs.map(f => f.geometry)), {padding: mobile() ? {top: 130, bottom: Math.round(($('app').offsetHeight || 800) * .5) + 10, left: 30, right: 30} : {top: 40, left: 40, right: 40, bottom: $('card').offsetHeight + 40}, maxZoom: 17});
}
$('q').addEventListener('input', renderRes);
$('q').addEventListener('focus', () => { if ($('q').value.trim().length >= 2 && !HITS.length) renderRes(); });
$('q').addEventListener('keydown', e => {
  const n = HITS.length;
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    if (!n) return; e.preventDefault(); ACT = (ACT + (e.key === 'ArrowDown' ? 1 : -1) + n) % n;
    for (const el of document.querySelectorAll('#res .hit')) el.classList.toggle('act', +el.dataset.i === ACT);
    $('q').setAttribute('aria-activedescendant', 'hit' + ACT); const a = $('hit' + ACT); if (a && a.scrollIntoView) a.scrollIntoView({block: 'nearest'});
  } else if (e.key === 'Enter') { if (n) { e.preventDefault(); pick(ACT >= 0 ? ACT : 0); } }
  else if (e.key === 'Escape') { $('res').innerHTML = ''; HITS = []; }
});
$('res').addEventListener('mousedown', e => e.preventDefault());
$('res').addEventListener('click', e => { const li = e.target.closest('.hit'); if (li) pick(+li.dataset.i); });
$('qx').addEventListener('click', () => { $('q').value = ''; renderRes(); setSel([]); $('q').focus(); });
document.addEventListener('pointerdown', e => { if (e.target && e.target.closest && !e.target.closest('.search')) { $('res').innerHTML = ''; HITS = []; $('q').setAttribute('aria-expanded', 'false'); } });

/* ---------- Erstbesuch: einmaliger Hinweis ---------- */
let HINT = false;
try { HINT = !localStorage.getItem('gfm-hint'); } catch (e) {}
function hintSeen() { if (!HINT) return; HINT = false; $('hint').hidden = true; try { localStorage.setItem('gfm-hint', '1'); } catch (e) {} }
/* Nur im Modus Gefahrstellen; verschwindet von selbst, sobald man ein Thema wählt, eine Stelle antippt oder den Modus wechselt */
$('hint').hidden = !HINT || S.mode === 'pruef';
$('hintx').addEventListener('click', hintSeen);

/* ---------- Über die App & Daten ---------- */
$('ql').innerHTML = Object.values(QD).map(q => `<li><span class="q" style="--qc:${q[1]}"><b>${esc(q[0])}</b></span> ${esc(q[2])}</li>`).join('');
const openAbout = () => { const d = $('about'); if (d.showModal && !d.open) d.showModal(); };
$('info').addEventListener('click', openAbout); $('info2').addEventListener('click', openAbout);
$('about').addEventListener('click', e => { if (e.target === $('about')) $('about').close(); });
document.addEventListener('click', e => { const a = e.target && e.target.closest && e.target.closest('a[href="#about"]'); if (a) { e.preventDefault(); openAbout(); } });

/* Hell/Dunkel */
function recolor() {
  if (!map || !map.getLayer('road')) return; const q = PAL();
  const cls = (a, b, c, d, e) => ['match', ['get', 'c'], [0, 1], a, 2, b, 3, c, 4, d, e];
  map.setPaintProperty('bg', 'background-color', q.bg); map.setPaintProperty('park', 'fill-color', q.park);
  map.setPaintProperty('water', 'fill-color', q.water); map.setPaintProperty('river', 'line-color', q.water);
  map.setPaintProperty('rail', 'line-color', q.rail); map.setPaintProperty('rcase', 'line-color', q.case);
  map.setPaintProperty('road', 'line-color', cls(q.mway, q.major, q.major, q.sec, q.minor));
  map.setPaintProperty('labels', 'text-color', q.label); map.setPaintProperty('labels', 'text-halo-color', q.halo);
  map.setPaintProperty('bezirk', 'line-color', q.bez);
  if (map.getLayer('mask')) map.setPaintProperty('mask', 'fill-color', q.bg);
  if (map.getLayer('h_pg_zeit')) {
    map.setPaintProperty('h_pg_zeit', 'line-color', pgRamp(q.pgc)); map.setPaintProperty('pg_fill', 'fill-color', q.pgc[1]);
    for (const l of ['h_pg_grenze', 'h_pg_grenze2']) map.setPaintProperty(l, 'line-color', q.pgc[0]);
    map.setPaintProperty('h_pg_start', 'circle-color', q.pgc[0]);
  }
  pgScale(); kids();
  if (map.getLayer('sel_pt')) { map.setPaintProperty('sel_pt', 'circle-stroke-color', q.sel); map.setPaintProperty('sel_line', 'line-color', q.sel); }
}
new MutationObserver(recolor).observe(document.documentElement, {attributes: true, attributeFilter: ['data-theme']});
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', recolor);
/* Tempo-Farben und -Legende folgen hell/dunkel */
function recolorSpeed() { renderSpeeds(); if (map && map.getLayer('speed')) map.setPaintProperty('speed', 'line-color', spPaint()); }
new MutationObserver(recolorSpeed).observe(document.documentElement, {attributes: true, attributeFilter: ['data-theme']});
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', recolorSpeed);
renderSpeeds();

render(); pgScale(); setSheet(S.mode === 'pruef' ? (S.pg ? 'half' : 'full') : 'peek');
if (S.mode === 'pruef') loadPGIndex();

/* ---------- Offline: Service Worker (sw.js) speichert App-Hülle und zuletzt genutzte Daten ----------
   Erst nach dem Laden der Seite anmelden, damit er dem Start keine Leitung wegnimmt. In der Vorschau
   (eingebettet, ohne Service Worker) schlägt die Anmeldung still fehl, die App läuft dann wie bisher. */
if (typeof navigator !== 'undefined' && navigator.serviceWorker && window.addEventListener) {
  /* Beim ersten Besuch lädt die Seite ihre Daten, bevor der Service Worker läuft: ihm danach sagen, was gespeichert werden soll */
  const loaded = () => performance.getEntriesByType('resource').map(r => r.name).filter(u => u.startsWith(base) && /\/(data|fonts)\/[^?#]+\.json$/.test(u));
  const reg = () => { try { navigator.serviceWorker.register('sw.js').then(() => navigator.serviceWorker.ready).then(r => { if (r.active) r.active.postMessage({cache: loaded()}); }).catch(() => {}); } catch (e) {} };
  if (document.readyState === 'complete') reg(); else window.addEventListener('load', reg);
  /* Wieder online: Themen nachladen, die offline nicht gespeichert waren */
  window.addEventListener('online', () => { if (META) apply(); });
}
}
