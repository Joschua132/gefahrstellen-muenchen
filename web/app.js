{
/* ---------- Kategorien: Erklärung und Tipp für Fahrschüler ---------- */
const C = {
  rvl:{t:'Rechts vor links (geschätzt)',c:'#1971c2',why:'Kreuzung zweier Wohnstraßen ohne Ampel und ohne Vorfahrtsschild in den Kartendaten. In Münchner Wohngebieten ist das der Normalfall und ein Prüfungsklassiker.',tip:'Schon vorher Tempo raus und deutlich nach rechts schauen, Rechtskommende vorlassen. Auch nach links schauen: Wer von links kommt, muss dich lassen, tut es aber nicht immer. Schilder vor Ort gehen vor (§ 8 Abs. 1 StVO).'},
  spiel:{t:'Spielstraße',c:'#2f9e44',why:'Verkehrsberuhigter Bereich (blaues Schild mit spielenden Kindern).',tip:'Schrittgeschwindigkeit, also etwa 4 bis 7 km/h. Kinder dürfen überall spielen: Fußgänger weder gefährden noch behindern, notfalls warten. Parken nur auf markierten Flächen (Zeichen 325.1). Beim Herausfahren hast du keine Vorfahrt: alle anderen lassen (§ 10 StVO).'},
  spielf:{t:'Spielstraße (amtliche Fläche)',c:'#2f9e44',why:'Verkehrsberuhigter Bereich laut Mobilitätsreferat der Stadt München.',tip:'Schrittgeschwindigkeit, Fußgänger nicht behindern (Zeichen 325.1). Beim Verlassen des Bereichs alle anderen vorlassen (§ 10 StVO).'},
  einbahn:{t:'Einbahnstraße',c:'#ae3ec9',why:'Nur in Pfeilrichtung befahrbar.',tip:'Auf das blaue Pfeilschild achten (Zeichen 220). Radfahrer dürfen oft entgegenkommen (Zusatzzeichen „Radverkehr frei“): beim Abbiegen auch gegen die Fahrtrichtung schauen. Linksabbiegen aus der Einbahnstraße: weit links einordnen (§ 9 Abs. 1 StVO).'},
  tempo:{t:'Tempolimit',c:'#f59f00',why:'Erlaubtes Höchsttempo laut Kartendaten.',tip:'Wo kein Schild steht, gilt innerorts 50 km/h (§ 3 Abs. 3 StVO). In Tempo-30-Zonen gilt grundsätzlich rechts vor links (§ 45 Abs. 1c StVO). Schilder vor Ort gehen vor.'},
  t30zone:{t:'Tempo-30-Zone (amtlich)',c:'#37b24d',why:'Tempo-30-Zone laut Stadt München.',tip:'Höchstens 30 km/h bis zum Zonenende (Zeichen 274.1 und 274.2). An Kreuzungen gilt grundsätzlich rechts vor links, Ampeln gibt es nur ausnahmsweise (§ 45 Abs. 1c StVO).'},
  schule:{t:'Schule',c:'#e64980',why:'Schule in der Nähe.',tip:'Morgens zwischen 7 und 8 Uhr und mittags mit vielen Kindern rechnen, die plötzlich zwischen Autos auf die Straße laufen. Oft gilt Tempo 30. Hält ein Schulbus mit Warnblinker an der Haltestelle: nur mit Schrittgeschwindigkeit vorbei, auch im Gegenverkehr auf derselben Fahrbahn (§ 20 Abs. 4 StVO).'},
  kita:{t:'Kita',c:'#f06595',why:'Kindertageseinrichtung (Liste der Stadt München).',tip:'Bring- und Abholzeiten morgens und nachmittags: Eltern halten in zweiter Reihe, kleine Kinder sind schwer zu sehen.'},
  spielplatz:{t:'Spielplatz',c:'#faa2c1',why:'Spielplatz in der Nähe.',tip:'Mit Kindern rechnen, die einem Ball hinterherlaufen. Langsam und bremsbereit.'},
  zebra:{t:'Zebrastreifen',c:'#495057',why:'Fußgängerüberweg ohne Ampel.',tip:'Fußgängern und Rollstuhlfahrern, die erkennbar hinüber wollen, das Queren ermöglichen: mäßig heranfahren, notfalls warten. Nicht überholen und bei Stau nicht auf den Streifen fahren (§ 26 StVO).'},
  ampel:{t:'Ampel',c:'#fd7e14',why:'Lichtzeichenanlage.',tip:'Bei Gelb anhalten, wenn es gefahrlos geht. Beim Abbiegen auf Fußgänger und Radler achten, die gleichzeitig Grün haben. Grünpfeil-Schild neben Rot: erst an der Haltlinie anhalten, dann vortasten. Ein leuchtender grüner Pfeil heißt dagegen: frei in Pfeilrichtung (§ 37 Abs. 2 Nr. 1 StVO).'},
  tramstr:{t:'Tram in der Fahrbahn',c:'#f08c00',why:'Hier fährt die Tram auf oder direkt neben deiner Fahrbahn.',tip:'Nie auf den Gleisen anhalten, die Tram durchfahren lassen (§ 2 Abs. 3 StVO). Vor jedem Linksabbiegen oder Wenden über die Gleise: Innenspiegel, Außenspiegel, Schulterblick, die Tram kommt oft von hinten. Auf den Gleisen nur einordnen, wenn keine Tram behindert wird (§ 9 Abs. 1 StVO). Radler weichen den Schienen aus: mit Abstand überholen.'},
  tramx:{t:'Tram kreuzt',c:'#f08c00',why:'Die Straße kreuzt Tramgleise.',tip:'Die Tram hat hier nicht automatisch Vorfahrt: Es gelten Ampel und Schilder. Steht ein Andreaskreuz, hat sie Vorrang (§ 19 StVO). Wenn du über die Gleise abbiegst, hat die Tram aus beiden Richtungen Vorrang (§ 9 Abs. 3 StVO). Gleise nur überqueren, wenn dahinter Platz ist.'},
  tramhalt:{t:'Tram-Halt ohne Insel (geschätzt)',c:'#e8590c',why:'Haltestelle, an der vermutlich keine Haltestelleninsel existiert: Fahrgäste steigen auf die Fahrbahn aus.',tip:'Hält die Tram und Leute steigen ein oder aus: rechts nur mit Schrittgeschwindigkeit und Abstand vorbei, notfalls warten (§ 20 Abs. 2 StVO).'},
  fahrrad:{t:'Fahrradstraße',c:'#0c8599',why:'Amtliche Fahrradstraße der Stadt München.',tip:'Autos nur, wenn ein Zusatzzeichen es erlaubt, dann höchstens 30 km/h. Radler dürfen nebeneinander fahren und weder gefährdet noch behindert werden, notfalls langsamer. Überholen mit mindestens 1,5 m Abstand (Zeichen 244.1, § 5 Abs. 4 StVO). Vorfahrt hat die Fahrradstraße nur mit Schild.'},
  fuzo:{t:'Fußgängerzone',c:'#868e96',why:'Fußgängerbereich.',tip:'Einfahrt nur, wenn ein Zusatzzeichen es erlaubt (z. B. Lieferverkehr), dann Schrittgeschwindigkeit. Fußgänger nicht behindern, notfalls warten (Zeichen 242.1).'},
  bue:{t:'Bahnübergang',c:'#a61e4d',why:'Straße kreuzt eine Bahnstrecke auf gleicher Höhe.',tip:'Andreaskreuz: Der Zug hat Vorrang. Mäßig heranfahren, nicht überholen. Vor dem Andreaskreuz warten bei Gelb- oder Rotlicht, sich senkender Schranke, nahendem Zug oder wenn hinter den Gleisen kein Platz ist (§ 19 StVO).'},
  kreisel:{t:'Kreisverkehr',c:'#3b5bdb',why:'Kreisverkehr laut OpenStreetMap (Zeichen 215).',tip:'Beim Einfahren nicht blinken. Steht Zeichen 215 unter „Vorfahrt gewähren“, haben Fahrzeuge im Kreis Vorfahrt (§ 8 Abs. 1a StVO). Beim Ausfahren rechts blinken und auf Fußgänger und Radler an der Ausfahrt achten. Im Kreis nicht halten (Zeichen 215).'},
  minikreisel:{t:'Mini-Kreisel',c:'#3b5bdb',why:'Kleiner Kreisel mit überfahrbarer Mittelinsel laut OpenStreetMap.',tip:'Regeln wie im Kreisverkehr. Über die Mittelinsel dürfen nur große Fahrzeuge, wenn es nicht anders geht. Mit dem Auto außen herum fahren (Zeichen 215).'},
  vorfahrt:{t:'Vorfahrtstraße (lückenhaft)',c:'#e8a200',why:'Vorfahrtstraße (Zeichen 306) laut OpenStreetMap. In München ist nur ein kleiner Teil erfasst: Fehlt die Linie, heißt das nichts.',tip:'Vorfahrt gilt bis zum nächsten Zeichen 205, 206 oder 307. Trotzdem bremsbereit bleiben. Knickt die Vorfahrt ab und du folgst ihr, blinken. Wer geradeaus fährt, verlässt die Vorfahrtstraße (Zeichen 306 mit Zusatzzeichen).'},
  vfa:{t:'Vorfahrt gewähren',c:'#c2255c',why:'Schild „Vorfahrt gewähren“ (Zeichen 205), auf Straßenfotos erkannt.',tip:'Langsam heranfahren und bremsbereit sein. Wer auf der anderen Straße kommt, hat Vorfahrt und darf weder gefährdet noch wesentlich behindert werden (§ 8 Abs. 2 StVO). Anhalten nur, wenn nötig, bei schlechter Sicht vortasten.'},
  vfs:{t:'Vorfahrtstraße (Schild)',c:'#e8a200',why:'Schild „Vorfahrtstraße“ (Zeichen 306), auf Straßenfotos erkannt.',tip:'Du hast Vorfahrt bis zum nächsten Zeichen 205, 206 oder 307. Trotzdem bremsbereit bleiben: Nicht jeder hält sich daran. Biegt die Vorfahrtstraße ab (Zusatzzeichen) und du folgst ihr: blinken und auf Fußgänger achten (Zeichen 306).'},
  kinderschild:{t:'Warnschild Kinder',c:'#d6336c',why:'Gefahrzeichen „Kinder“ (Zeichen 136), auf Straßenfotos erkannt.',tip:'Tempo runter und bremsbereit. Kinder können zwischen parkenden Autos plötzlich auf die Fahrbahn laufen (§ 3 Abs. 2a StVO).'},
  engstelle:{t:'Engstelle',c:'#5c7cfa',why:'Schild für eine verengte Fahrbahn (Zeichen 120, 121 oder 208), auf Straßenfotos erkannt.',tip:'Bei Zeichen 208 (roter Pfeil zeigt in deine Fahrtrichtung) hat der Gegenverkehr Vorrang: warten. Ohne Schild gilt: Wer das Hindernis auf seiner Seite hat, lässt den Gegenverkehr durch (§ 6 StVO).'},
  stop:{t:'Stoppschild',c:'#e03131',why:'Halt. Vorfahrt gewähren.',tip:'An der Haltlinie komplett anhalten, die Räder müssen stehen; ohne Haltlinie dort, wo du die andere Straße überblickst (Zeichen 206). Rollend durchfahren ist in der Prüfung ein schwerer Fehler.'},
  tunnel:{t:'Tunnel',c:'#5f3dc4',why:'Straßentunnel, etwa am Mittleren Ring.',tip:'Abblendlicht an, auch am Tag, und nicht wenden (Zeichen 327). Abstand und Spur halten, bei einer Panne nur in einer Pannenbucht halten.'},
  auffahrt:{t:'Auffahrt & Einfädeln',c:'#1098ad',why:'Auf- oder Abfahrt einer Autobahn oder Schnellstraße.',tip:'Beschleunigungsstreifen ganz nutzen, Spiegel und Schulterblick, dann zügig einfädeln. Der Verkehr auf der Hauptfahrbahn hat Vorfahrt (§ 18 Abs. 3 StVO).'},
  bus:{t:'Bushaltestelle',c:'#0ca678',why:'Bushaltestelle.',tip:'Fährt ein Bus mit Warnblinker an die Haltestelle heran: nicht überholen. Steht er mit Warnblinker: nur mit Schrittgeschwindigkeit vorbei, auch im Gegenverkehr auf derselben Fahrbahn. Will der Bus abfahren: Abfahren ermöglichen, notfalls warten (§ 20 Abs. 3 bis 5 StVO).'},
  bau:{t:'Baustelle (Stadt)',c:'#ff6b00',why:'',tip:'Auf geänderte Spuren, Baustellenampeln und gelbe Markierungen achten: Gelb geht vor Weiß. Tempo anpassen.'},
  abau:{t:'Baustelle (Autobahn)',c:'#ff6b00',why:'',tip:'Gelbe Markierung gilt, Abstand halten, Tempolimit genau einhalten.'},
  uschwer:{t:'Unfallschwerpunkt (berechnet)',c:'#7d0000',why:'Hier haben sich in fünf Jahren mindestens 15 Unfälle mit Verletzten gehäuft.',tip:'Besonders vorausschauend fahren: Tempo raus, Blick auf Abbieger, Radler und Fußgänger.'},
  busspur:{t:'Busspur (lückenhaft)',c:'#0ca678',why:'Fahrstreifen nur für Linienbusse (Zeichen 245), laut OpenStreetMap. Viele Busspuren fehlen noch in den Daten.',tip:'Nicht befahren (Zeichen 245). Ist die Linie zur Busspur gestrichelt, darfst du sie zum Rechtsabbiegen überqueren: vorher Spiegel und Schulterblick, Busse und Radler haben Vorrang.'},
  beruhigung:{t:'Schwelle oder Engstelle',c:'#5c7cfa',why:'Bauliche Verkehrsberuhigung laut OpenStreetMap: Schwelle, Aufpflasterung, Verengung oder Versatz.',tip:'Rechtzeitig abbremsen und langsam drüber. An Engstellen gilt: Wer das Hindernis auf seiner Seite hat, lässt den Gegenverkehr durch (§ 6 StVO).'},
  gruenpfeil:{t:'Grünpfeil (lückenhaft)',c:'#2b8a3e',why:'Ampel mit grünem Pfeilschild (Zeichen 720) laut OpenStreetMap. Viele Grünpfeile fehlen noch in den Daten.',tip:'Bei Rot rechts abbiegen nur aus dem rechten Fahrstreifen und erst nach vollem Halt an der Haltlinie, dann langsam vortasten. Fußgänger und Radverkehr sowie der Querverkehr mit Grün haben Vorrang: niemanden behindern oder gefährden (§ 37 Abs. 2 Nr. 1 StVO). Du musst nicht fahren: Im Zweifel auf Grün warten.'},
  abbiegen:{t:'Mehrspurig abbiegen (lückenhaft)',c:'#1c7ed6',why:'Mehrere Fahrstreifen mit Abbiegepfeilen vor der Kreuzung laut OpenStreetMap. Nicht überall sind die Pfeile erfasst.',tip:'Früh auf Wegweiser und Pfeile auf der Fahrbahn (Zeichen 297) achten und rechtzeitig einordnen: Spiegel, Blinker, Schulterblick (§ 9 Abs. 1 StVO). Sind die Fahrstreifen durch Linien getrennt, musst du dem Pfeil deines Streifens folgen. Falsch eingeordnet? Nicht über die durchgezogene Linie wechseln, sondern weiterfahren und neu planen.'},
  busfahrbahn:{t:'Bus hält auf der Fahrbahn (lückenhaft)',c:'#087f5b',why:'Bushaltestelle ohne Busbucht laut OpenStreetMap: Der Bus hält auf deinem Fahrstreifen. Bei vielen Haltestellen fehlt die Angabe.',tip:'Hält der Bus vor dir: nicht hektisch überholen, auf Fahrgäste achten, die vor oder hinter dem Bus über die Straße gehen. Mit Warnblinker nur mit Schrittgeschwindigkeit vorbei, auch im Gegenverkehr auf derselben Fahrbahn. Will er abfahren: Abfahren ermöglichen, notfalls warten (§ 20 Abs. 4 und 5 StVO).'},
  zeit:{t:'Prüfgebiet (geschätzt)',c:'#3b528b',why:'So viele Minuten braucht man ungefähr von der Prüfstelle bis hierher, mit typischem Tagesverkehr und Ampeln.',tip:'Die Prüfung endet wieder an der Prüfstelle. Straßen mit wenigen Minuten kommen vermutlich in den meisten Prüfungen vor: Diese Gegend solltest du besonders gut kennen.'},
  pgstart:{t:'Startpunkt der Prüfung',c:'#3b528b',why:'Von hier aus ist das Prüfgebiet berechnet.',tip:'Lerne die Umgebung des Startpunkts besonders gut: Ausfahrt vom Gelände, erste Kreuzungen, nächste Schnellstraße.'},
  grenze:{t:'Rand des Prüfgebiets (geschätzt)',c:'#3b528b',why:'Bis hierhin und wieder zurück passt in die Fahrzeit der Prüfung.',tip:'Weiter draußen wird es selten. Übe vor allem innerhalb dieser Linie, auch Schnellstraße und Autobahn, weil sie Teil der Prüfung sind.'},
  dichte:{t:'Häufige Prüfungsstraße (geschätzt)',c:'#1864ab',why:'Nah an TÜV-Stellen und Fahrschulen, von denen Prüfungen starten. Je kräftiger die Farbe, desto öfter führt eine Prüfungsfahrt hier vermutlich entlang. Berechnet aus Fahrzeiten, keine echten Prüfungsrouten.',tip:'Diese Straßen besonders oft üben: Spurwahl, Abbiegen, Vorfahrt und Tempolimit sollten hier sicher sitzen.'},
  unfall:{t:'Unfall mit Verletzten',c:'#c92a2a',why:'',tip:''},
  beleg:{t:'Belegte Gefahrstelle',c:'#d7263d',why:'',tip:''},
  fsunfall:{t:'Prüfung & Fahrschule',c:'#7b2cbf',why:'',tip:''},
  tuev:{t:'TÜV',c:'#7b2cbf',why:'',tip:''}
};
/* Themen-Gruppen für „Alle Themen“. Neue W-Einträge ohne bekanntes g landen in „Weitere“. */
const GROUPS = [['vorfahrt', 'Vorfahrt & Kreuzungen'], ['strasse', 'Straßenarten & Regeln'], ['fuss', 'Fußgänger & Kinder'], ['tram', 'Tram & Bahn'], ['schnell', 'Schnellstraße'], ['aktuell', 'Aktuell & Unfälle'], ['weitere', 'Weitere']];
/* Haupt-Chips (Prüfungsklassiker), immer sichtbar */
const TOP = ['rvl', 'stop', 'vorfahrt', 'kreisel', 'einbahn', 'spiel'];
/* Themen: jedes fasst eine oder mehrere Kategorien zusammen. s = kurzer Name für den Chip, g = Gruppe */
const W = [
  {id:'rvl',t:'Rechts vor links',c:'#1971c2',k:['rvl'],q:'est',g:'vorfahrt'},
  {id:'spiel',t:'Spielstraßen',c:'#2f9e44',k:['spiel','spielf'],q:'amt',g:'strasse'},
  {id:'einbahn',t:'Einbahnstraßen',c:'#ae3ec9',k:[],q:'osm',g:'strasse'},
  {id:'tempo',t:'Tempolimits',c:'#f59f00',k:['t30zone'],q:'osm',g:'strasse'},
  {id:'kinder',t:'Kinder, Schulen, Kitas',c:'#e64980',k:['schule','kita','spielplatz','kinderschild'],q:'osm',g:'fuss'},
  {id:'zebra',t:'Zebrastreifen',c:'#495057',k:['zebra'],q:'teil',g:'fuss'},
  {id:'ampel',t:'Ampeln',c:'#fd7e14',k:['ampel'],q:'osm',g:'vorfahrt'},
  {id:'tram',t:'Straßenbahn',c:'#f08c00',k:['tramstr','tramx','tramhalt'],q:'est',g:'tram'},
  {id:'rad',t:'Fahrradstraßen',c:'#0c8599',k:['fahrrad'],q:'amt',g:'strasse'},
  {id:'bue',t:'Bahnübergänge',c:'#a61e4d',k:['bue'],q:'est',g:'tram'},
  {id:'kreisel',t:'Kreisverkehre',c:'#3b5bdb',k:['kreisel','minikreisel'],q:'osm',g:'vorfahrt'},
  {id:'vorfahrt',t:'Vorfahrt-Schilder',s:'Vorfahrt',c:'#c2255c',k:['vfa','vfs','vorfahrt'],q:'foto',g:'vorfahrt'},
  {id:'stop',t:'Stoppschilder',c:'#e03131',k:['stop'],q:'foto',g:'vorfahrt'},
  {id:'schnell',t:'Tunnel & Auffahrten',c:'#5f3dc4',k:['tunnel','auffahrt'],q:'osm',g:'schnell'},
  {id:'bus',t:'Bushaltestellen',c:'#0ca678',k:['bus'],q:'osm',g:'fuss'},
  {id:'fuzo',t:'Fußgängerzonen',c:'#868e96',k:['fuzo'],q:'amt',g:'strasse'},
  {id:'bau',t:'Baustellen',c:'#ff6b00',k:['bau','abau'],q:'amt',g:'aktuell'},
  {id:'uschwer',t:'Unfallschwerpunkte',c:'#7d0000',k:['uschwer'],q:'est',g:'aktuell'},
  {id:'busspur',t:'Busspuren',c:'#0ca678',k:['busspur'],q:'teil',g:'strasse'},
  {id:'beruhigung',t:'Schwellen & Engstellen',c:'#5c7cfa',k:['beruhigung','engstelle'],q:'osm',g:'strasse'},
  {id:'gruenpfeil',t:'Grünpfeil',c:'#2b8a3e',k:['gruenpfeil'],q:'teil',g:'vorfahrt'},
  {id:'abbiegen',t:'Mehrspurig abbiegen',c:'#1c7ed6',k:['abbiegen'],q:'teil',g:'vorfahrt'},
  {id:'unfall',t:'Unfälle',c:'#c92a2a',k:[],q:'amt',g:'aktuell'},
  {id:'beleg',t:'Belegte Gefahrstellen',c:'#d7263d',k:['beleg','fsunfall','tuev'],q:'rech',g:'aktuell'},
  {id:'dichte',t:'Häufige Prüfungsstraßen',c:'#1864ab',k:[],q:'est',g:'aktuell'}
];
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
const SPEEDS = [[10,'≤ 20','#7048e8'],[30,'30','#37b24d'],[40,'40','#94d82d'],[50,'50','#fab005'],[60,'60–70','#f76707'],[80,'≥ 80','#e03131']];
const UTYP = {1:'Fahrunfall',2:'Abbiegen',3:'Einbiegen / Kreuzen',4:'Fußgänger quert',5:'Ruhender Verkehr',6:'Längsverkehr',7:'Sonstiges'};
const UART = {1:'Zusammenstoß mit anfahrendem/haltendem Fahrzeug',2:'Auffahren auf Vorausfahrenden',3:'Seitlicher Zusammenstoß gleiche Richtung',4:'Gegenverkehr',5:'Einbiegen / Kreuzen',6:'Zusammenstoß mit Fußgänger',7:'Aufprall auf Hindernis',8:'Abkommen rechts',9:'Abkommen links',0:'Sonstige Art'};
const UKAT = {1:'tödlich',2:'schwer verletzt',3:'leicht verletzt'};
/* Lehre aus einem Unfalltyp (Unfallatlas „typ“) */
const LEHRE = {2: 'Beim Abbiegen Schulterblick und Fußgänger/Radler durchlassen.', 3: 'Vorfahrt klären: Schilder lesen, langsam vortasten.', 4: 'Hier queren oft Fußgänger: bremsbereit fahren.', 6: 'Abstand halten und Spurwechsel mit Schulterblick.', 1: 'Geschwindigkeit an die Strecke anpassen.', 5: 'Mit öffnenden Türen und ausparkenden Autos rechnen.'};
/* Anteil der Kinderunfälle je Stunde an Werktagen (Destatis 2025: Spitze 7–8 Uhr 12 %, 13–17 Uhr je 9 %), normiert auf 1 */
const KIDS = {6:.15,7:1,8:.55,9:.2,10:.2,11:.4,12:.6,13:.75,14:.65,15:.75,16:.75,17:.5,18:.3,19:.15};
/* Prüfgebiet: einfarbig-verlaufende Skala (Viridis), bewusst ohne Rot */
const PGC = ['#440154', '#3b528b', '#21918c', '#5ec962', '#bddf26'];
const PGLINE = '#3b528b';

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
let S = {on: ['rvl'], speeds: [30], utyp: [2,3,4], bez: 0, pg: null, mode: 'gefahr', pgHz: false};
try { S = {...S, ...JSON.parse(localStorage.getItem('gfm3') || '{}')}; } catch (e) {}
S.on = (S.on || []).filter(id => wOf(id));
if (S.mode !== 'pruef') S.mode = 'gefahr';
const saveS = () => { try { localStorage.setItem('gfm3', JSON.stringify(S)); } catch (e) {} };
const now = new Date();
$('kday').value = isoDay(now); $('bday').value = isoDay(now);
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
  toggleTopic(b.dataset.w);
});
$('speeds').innerHTML = SPEEDS.map(([v,l,c]) => `<button class="chip" data-v="${v}" aria-pressed="${S.speeds.includes(v)}"><i style="background:${c}"></i>${l}</button>`).join('');
$('speeds').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return; const v = +b.dataset.v;
  S.speeds = S.speeds.includes(v) ? S.speeds.filter(x => x !== v) : [...S.speeds, v];
  b.setAttribute('aria-pressed', S.speeds.includes(v)); saveS(); apply();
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
  else { const m = summary(); s = (m.has ? `${nf(m.n)} Stellen · ` : '') + m.what + (S.bez ? ' · ' + bezName() : ''); }
  $('sum').textContent = s;
  if (S.mode === 'gefahr') {
    const m = summary(), where = S.bez ? 'in ' + bezName() : 'in ganz München';
    $('vt').textContent = !S.on.length ? 'Kein Thema gewählt' : m.has ? `${nf(m.n)} Stellen ${where}` : (S.bez ? 'Im Bezirk ' + bezName() : 'Ganz München');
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
    const qh = QHINT[w.q] ? `<details class="qh"><summary>${QHINT[w.q]}</summary><p>${esc(QD[w.q][2])}</p></details>` : '';
    const empty = T0 === 0 ? `<p class="empty-hit">${S.bez ? `In ${esc(bezName())} keine Stellen. <button class="link" data-allcity>Ganz München zeigen</button>` : 'Am gewählten Tag keine Stellen.'}</p>` : '';
    return `<li data-id="${id}" style="--c:${w.c}"><div class="th"><i></i><span class="n">${esc(w.t)}</span><b>${v}</b><button class="rm" data-rm="${id}" aria-label="${esc(w.t)} ausblenden">×</button></div>${qh}${empty}</li>`;
  });
  $('vl').innerHTML = li.join('') || '<li class="empty">Wähle oben ein Thema, z. B. Rechts vor links.</li>';
  for (const id of S.on) { const o = $('opt-' + id), host = document.querySelector(`.topics li[data-id="${id}"]`); if (o && host) host.appendChild(o); }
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
}

/* ---------- Modus ---------- */
function setMode(m) {
  if (m === S.mode) return;
  S.mode = m; VIEW = 'list'; saveS(); hide(); render(); apply();
  if (map && !S.bez && map.setMaxBounds) map.setMaxBounds(cityBounds());
  if (m === 'pruef') { loadPGIndex(); if (S.pg) showPG(S.pg, true); setSheet(S.pg ? 'half' : 'full'); }
  else setSheet('peek');
}
for (const b of document.querySelectorAll('.seg button')) b.addEventListener('click', () => setMode(b.dataset.mode));
$('pghz').addEventListener('change', e => { S.pgHz = e.target.checked; saveS(); apply(); });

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
  ? {bg:'#0f1714',park:'#16301f',water:'#123a4f',rail:'#56625c',case:'#05080a',minor:'#3a4741',sec:'#58676a',major:'#8a6d2c',mway:'#a35d32',label:'#d8e2dc',halo:'#0f1714',bez:'#9fb2a8',sel:'#ffffff'}
  : {bg:'#f3f2ee',park:'#dcebd6',water:'#bcdbe7',rail:'#b3b6b4',case:'#d3cfc6',minor:'#ffffff',sec:'#ffffff',major:'#f6e6bd',mway:'#f1cfa2',label:'#3c4043',halo:'#ffffff',bez:'#5f6b66',sel:'#16181d'};
const base = location.href.replace(/[#?].*$/, '').replace(/[^/]*$/, '');
const gl = (() => { try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch (e) { return false; } })();
if (!gl || !window.maplibregl) { $('load').innerHTML = '<b>Die Karte braucht WebGL.</b><span>Bitte in einem aktuellen Browser öffnen.</span>'; }
const P = PAL();
/* Schrift-Glyphen kommen aus fonts/glyphs.json (base64), weil .pbf-Dateien hier nicht ausgeliefert werden */
let GLYPHS = null;
if (window.maplibregl) maplibregl.addProtocol('gfmfont', async params => {
  GLYPHS = GLYPHS || fetch(base + 'fonts/glyphs.json').then(r => r.json());
  const g = await GLYPHS, key = params.url.replace('gfmfont://', '').split(',')[0];
  const b64 = g[decodeURIComponent(key)];
  if (!b64) return {data: new ArrayBuffer(0)};
  const bin = atob(b64), u = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
  return {data: u.buffer};
});
const map = (gl && window.maplibregl) ? new maplibregl.Map({
  container: 'map', center: [11.565, 48.14], zoom: 12, minZoom: 10, maxZoom: 19,
  maxBounds: [[11.2, 47.98], [11.9, 48.33]],
  attributionControl: {compact: true, customAttribution: '© OpenStreetMap-Mitwirkende · © Mapillary · LH München · Unfallatlas · <a href="#about">Alle Quellen</a>'},
  style: {version: 8, glyphs: 'gfmfont://{fontstack}/{range}', sources: {}, layers: [{id: 'bg', type: 'background', paint: {'background-color': P.bg}}]}
}) : null;
if (map) map.addControl(new maplibregl.NavigationControl({visualizePitch: true}), 'top-right');

async function getJSON(url, label) {
  const r = await fetch(url); if (!r.ok) throw new Error(url + ' ' + r.status);
  const rd = r.body.getReader(); let n = 0; const ch = [];
  for (;;) { const {done, value} = await rd.read(); if (done) break; ch.push(value); n += value.length; prog[label] = n; showProg(); }
  return JSON.parse(await new Blob(ch).text());
}
const prog = {};
const showProg = () => { const el = $('pr'); if (el) el.textContent = (Object.values(prog).reduce((a, b) => a + b, 0) / 1e6).toFixed(1) + ' MB geladen'; };

const w = (a, b) => ['interpolate', ['exponential', 1.6], ['zoom'], 11, a, 18, b];
const meters = m => ['interpolate', ['exponential', 2], ['zoom'], 10, m * 1024 / 104500, 20, m * 1048576 / 104500];
const FC = (features = []) => ({type: 'FeatureCollection', features});
const PGL = ['pg_fill', 'h_pg_zeit', 'h_pg_grenze', 'h_pg_grenze2', 'h_pg_start'];

if (map) map.on('load', async () => {
  let roads, bas;
  try {
    [META, bas, roads, HZ] = await Promise.all([getJSON('data/meta.json','m'), getJSON('data/base.json','b'), getJSON('data/roads.json','r'), getJSON('data/hazards.json','h')]);
  } catch (e) { $('load').innerHTML = '<b>Daten konnten nicht geladen werden.</b><span>' + esc(e.message) + '</span>'; return; }
  ROADS = roads;

  /* maxzoom 15: darüber vergrößert MapLibre die Kacheln nur, das spart Rechenzeit auf dem Handy */
  const GJ = {type: 'geojson', maxzoom: 15, tolerance: 0.5};
  map.addSource('base', {...GJ, data: bas});
  map.addSource('roads', {...GJ, data: roads});
  map.addSource('hz', {...GJ, data: HZ});
  map.addSource('unf', {...GJ, data: FC()});
  map.addSource('baupt', {type: 'geojson', data: FC(HZ.features.filter(f => f.properties.k === 'bau').map(f => ({type: 'Feature', geometry: {type: 'Point', coordinates: anchor(f.geometry)}, properties: f.properties})))});
  const add = l => map.addLayer(l);
  add({id: 'park', type: 'fill', source: 'base', filter: ['==', ['get', 'k'], 'park'], paint: {'fill-color': P.park}});
  add({id: 'water', type: 'fill', source: 'base', filter: ['==', ['get', 'k'], 'water'], paint: {'fill-color': P.water}});
  add({id: 'river', type: 'line', source: 'base', filter: ['==', ['get', 'k'], 'river'], paint: {'line-color': P.water, 'line-width': w(1.5, 8)}});
  add({id: 'rail', type: 'line', source: 'base', filter: ['==', ['get', 'k'], 'rail'], paint: {'line-color': P.rail, 'line-width': w(0.8, 3), 'line-dasharray': [4, 2]}});
  /* Flächen unter den Straßen */
  for (const k of ['t30zone', 'fuzo', 'spielf', 'bau']) add({id: 'h_' + k, type: 'fill', source: 'hz', filter: ['==', ['get', 'k'], k], paint: {'fill-color': C[k].c, 'fill-opacity': k === 't30zone' ? .12 : .35, 'fill-outline-color': C[k].c}});
  add({id: 'kids', type: 'circle', source: 'hz', filter: ['match', ['get', 'k'], ['schule', 'kita'], true, false], paint: {'circle-radius': meters(300), 'circle-color': '#e64980', 'circle-opacity': .12, 'circle-blur': .6}});
  /* Straßen wie in Google Maps: Hülle + Füllung je Klasse */
  const cls = (a, b, c, d, e) => ['match', ['get', 'c'], [0, 1], a, 2, b, 3, c, 4, d, e];
  add({id: 'rcase', type: 'line', source: 'roads', layout: {'line-cap': 'round', 'line-join': 'round'}, paint: {'line-color': P.case, 'line-width': ['interpolate', ['exponential', 1.6], ['zoom'], 11, cls(2.6, 2.2, 1.8, 1.4, .8), 18, cls(28, 24, 20, 17, 14)]}});
  add({id: 'road', type: 'line', source: 'roads', layout: {'line-cap': 'round', 'line-join': 'round'}, paint: {'line-color': cls(P.mway, P.major, P.major, P.sec, P.minor), 'line-width': ['interpolate', ['exponential', 1.6], ['zoom'], 11, cls(1.8, 1.5, 1.2, 1, .5), 18, cls(24, 20, 17, 14, 11)], 'line-opacity': ['case', ['==', ['get', 't'], 1], .5, 1]}});
  add({id: 'speed', type: 'line', source: 'roads', layout: {'line-cap': 'round', visibility: 'none'}, paint: {'line-color': ['step', ['coalesce', ['get', 'v'], 0], '#adb5bd', 10, '#7048e8', 30, '#37b24d', 40, '#94d82d', 50, '#fab005', 60, '#f76707', 80, '#e03131'], 'line-width': w(1.5, 9)}});
  add({id: 'oneway', type: 'line', source: 'roads', filter: ['!=', ['coalesce', ['get', 'o'], 0], 0], layout: {visibility: 'none', 'line-cap': 'round'}, paint: {'line-color': C.einbahn.c, 'line-width': w(1.5, 7), 'line-opacity': .8}});
  add({id: 'oneway-arrow', type: 'symbol', source: 'roads', minzoom: 14.5, filter: ['!=', ['coalesce', ['get', 'o'], 0], 0], layout: {visibility: 'none', 'symbol-placement': 'line', 'symbol-spacing': 90, 'text-field': ['case', ['==', ['get', 'o'], 1], '→', '←'], 'text-font': ['NotoSansMedium'], 'text-size': 16, 'text-keep-upright': false, 'text-allow-overlap': true}, paint: {'text-color': '#ffffff', 'text-halo-color': C.einbahn.c, 'text-halo-width': 2}});
  /* Linien-Gefahrstellen */
  for (const k of ['spiel', 'fahrrad', 'tramstr', 'tunnel', 'auffahrt', 'abau', 'kreisel', 'vorfahrt', 'busspur']) add({id: 'h_' + k, type: 'line', source: 'hz', filter: ['all', ['==', ['get', 'k'], k], ['match', ['geometry-type'], ['LineString', 'MultiLineString'], true, false]], layout: {'line-cap': 'round'}, paint: {'line-color': C[k].c, 'line-width': w(k === 'tramstr' ? 2 : 3, k === 'tramstr' ? 6 : 12), 'line-opacity': .85, ...(k === 'tramstr' ? {'line-dasharray': [2, 1]} : {})}});
  add({id: 'bezirk', type: 'line', source: 'base', filter: ['==', ['get', 'k'], 'bezirk'], paint: {'line-color': P.bez, 'line-width': ['case', ['==', ['get', 'z'], S.bez], 3, .8], 'line-dasharray': [3, 2], 'line-opacity': .7}});
  /* Straßennamen */
  add({id: 'labels', type: 'symbol', source: 'roads', minzoom: 13, filter: ['has', 'n'], layout: {'symbol-placement': 'line', 'text-field': ['get', 'n'], 'text-font': ['NotoSansRegular'], 'text-size': ['interpolate', ['linear'], ['zoom'], 13, 10, 18, 14], 'text-max-angle': 30, 'symbol-sort-key': ['get', 'c']}, paint: {'text-color': P.label, 'text-halo-color': P.halo, 'text-halo-width': 1.6}});
  add({id: 'blabels', type: 'symbol', source: 'base', maxzoom: 13.5, filter: ['==', ['get', 'k'], 'bezirk'], layout: {'symbol-placement': 'line', 'symbol-spacing': 400, 'text-field': ['get', 'n'], 'text-font': ['NotoSansItalic'], 'text-size': 12}, paint: {'text-color': P.bez, 'text-halo-color': P.halo, 'text-halo-width': 1.5}});
  /* Unfälle */
  add({id: 'u_heat', type: 'heatmap', source: 'unf', maxzoom: 15, paint: {'heatmap-radius': ['interpolate', ['linear'], ['zoom'], 10, 4, 15, 18], 'heatmap-opacity': ['interpolate', ['linear'], ['zoom'], 13, .8, 15, 0], 'heatmap-intensity': ['interpolate', ['linear'], ['zoom'], 10, .6, 15, 1.5], 'heatmap-color': ['interpolate', ['linear'], ['heatmap-density'], 0, 'rgba(0,0,0,0)', .2, '#ffd8a8', .5, '#ff922b', .8, '#e03131', 1, '#862e9c']}});
  add({id: 'h_unfall', type: 'circle', source: 'unf', minzoom: 13, paint: {'circle-radius': ['interpolate', ['linear'], ['zoom'], 14, 3, 18, 7], 'circle-color': ['match', ['get', 'kat'], 1, '#000000', 2, '#c92a2a', '#ff8787'], 'circle-stroke-color': '#fff', 'circle-stroke-width': 1, 'circle-opacity': ['interpolate', ['linear'], ['zoom'], 13.5, 0, 14.5, 1]}});
  /* Prüfgebiet: Straßen nach Minuten ab Startpunkt */
  map.addSource('pg', {...GJ, data: FC()});
  add({id: 'pg_fill', type: 'fill', source: 'pg', filter: ['==', ['get', 'k'], 'grenze'], paint: {'fill-color': PGLINE, 'fill-opacity': ['case', ['==', ['get', 'm'], 15], .1, .05]}});
  add({id: 'h_pg_zeit', type: 'line', source: 'pg', filter: ['==', ['get', 'k'], 'zeit'], layout: {'line-cap': 'round'}, paint: {'line-color': ['interpolate', ['linear'], ['get', 'm'], 0, PGC[0], 9, PGC[1], 15, PGC[2], 21, PGC[3], 24, PGC[4]], 'line-width': w(1.2, 5), 'line-opacity': .8}});
  add({id: 'h_pg_grenze', type: 'line', source: 'pg', filter: ['all', ['==', ['get', 'k'], 'grenze'], ['==', ['get', 'm'], 15]], paint: {'line-color': PGC[0], 'line-width': 3}});
  add({id: 'h_pg_grenze2', type: 'line', source: 'pg', filter: ['all', ['==', ['get', 'k'], 'grenze'], ['!=', ['get', 'm'], 15]], paint: {'line-color': PGC[0], 'line-width': 2.5, 'line-dasharray': [3, 2]}});
  add({id: 'h_pg_start', type: 'circle', source: 'pg', filter: ['==', ['get', 'k'], 'pgstart'], paint: {'circle-color': PGC[0], 'circle-radius': 8, 'circle-stroke-color': '#fff', 'circle-stroke-width': 3}});
  /* Häufige Prüfungsstraßen: Stufe 1 (hell) bis 6 (kräftig) */
  map.addSource('dichte', {...GJ, data: FC()});
  add({id: 'h_dichte', type: 'line', source: 'dichte', layout: {'line-cap': 'round', visibility: 'none'}, paint: {'line-color': ['match', ['get', 's'], 1, '#d3f9d8', 2, '#8ce99a', 3, '#40c057', 4, '#1c7ed6', 5, '#1864ab', '#0b3d91'], 'line-width': ['interpolate', ['linear'], ['zoom'], 11, ['*', .4, ['get', 's']], 18, ['+', 4, ['get', 's']]], 'line-opacity': .85}});
  /* Punkte */
  for (const k of ['spielplatz', 'bus', 'ampel', 'zebra', 'kita', 'schule', 'rvl', 'stop', 'tramx', 'tramhalt', 'bue', 'minikreisel', 'beruhigung', 'fuzo_pt', 'vfa', 'vfs', 'kinderschild', 'engstelle', 'gruenpfeil', 'abbiegen', 'busfahrbahn']) {
    if (!C[k]) continue;
    /* auf jeder Zoomstufe sichtbar: herausgezoomt kleine Punkte, nah größere mit Rand */
    add({id: 'h_' + k + '_pt', type: 'circle', source: 'hz', filter: ['all', ['==', ['get', 'k'], k], ['==', ['geometry-type'], 'Point']], paint: k === 'vfa' ? {'circle-color': '#fff', 'circle-radius': ['interpolate', ['linear'], ['zoom'], 10, 1.8, 12, 2.8, 14, 4.5, 16, 7, 18, 10], 'circle-stroke-color': C.vfa.c, 'circle-stroke-width': ['interpolate', ['linear'], ['zoom'], 10, 1, 14, 2, 18, 3.5]} : {'circle-color': C[k].c, 'circle-radius': ['interpolate', ['linear'], ['zoom'], 10, 1.6, 12, 2.6, 14, 4.5, 16, 7, 18, 10], 'circle-stroke-color': '#fff', 'circle-stroke-width': ['interpolate', ['linear'], ['zoom'], 11, 0, 13, 1], 'circle-opacity': .9}});
  }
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
  BAS = bas;
  apply(); render(); recolor(); area(false);
  if (S.mode === 'pruef') { loadPGIndex(); if (S.pg) showPG(S.pg, true); }
  $('load').remove();
  const at = document.querySelector('.maplibregl-ctrl-attrib');
  if (at) { at.classList.remove('maplibregl-compact-show'); at.removeAttribute('open'); }
  map.on('click', onClick);
});

/* Welche Kartenebenen gehören zu welchem Thema */
function layersFor(id) {
  const g = wOf(id); const out = [];
  for (const k of g.k) for (const suf of ['', '_pt']) out.push('h_' + k + suf);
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

/* Häufige Prüfungsstraßen erst laden, wenn die Ebene zum ersten Mal eingeschaltet wird */
let dichteLoading = null, DICHTE = null;
function loadDichte() {
  dichteLoading = dichteLoading || getJSON('data/pruefdichte.json', 'd').then(d => {
    DICHTE = d; map.getSource('dichte').setData(d);
  }).catch(() => { dichteLoading = null; });
  return dichteLoading;
}

/* ---------- Prüfgebiet: erst Startpunkt wählen, dann Fläche laden ---------- */
let pgLoading = null, PGFS = null, NEAR = null, PGSEQ = 0;
const BELEG = ['Nicht belegt', 'Von Fahrschulen genannt', 'Belegt'];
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
    return `<li><button role="option" data-pg="${esc(s.id)}" aria-selected="false"><b>${esc(p.title)}</b><small>${esc(p.street)}${bz ? ' · ' + esc(bz) : ''}</small><span class="badge b${s.b}">${BELEG[s.b]}</span></button></li>`;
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
async function showPG(id, fit) {
  const seq = ++PGSEQ;
  $('pgname').textContent = pgTitle(id); $('pgbadge').innerHTML = ''; $('pginfo').textContent = 'Wird geladen …';
  try {
    await loadPGIndex(); if (!PG) return;
    $('pgname').textContent = pgTitle(id); renderSum();
    const [a, b] = PG.modell.grenzen_min, weit = x => x.rand ? 'reicht über unser Kartennetz hinaus' : `rund ${nf(x.km)} km Luftlinie`;
    let feats, st, h, badge;
    if (id.startsWith('fs')) {
      const f = PG.fahrschulen[+id.slice(2)]; if (!f) throw new Error('unbekannt');
      PGFS = PGFS || await getJSON('data/pg/fahrschulen.json', 'g');
      feats = PGFS.features.filter(x => x.properties.i === f.i); st = {n: f.n, c: f.c};
      badge = '<span class="badge">Fahrschule</span>';
      h = `${f.a ? esc(f.a) + '. ' : ''}Laut einer Münchner Fahrschule startet nur die erste Prüfung des Tages am TÜV, weitere an der Fahrschule. Dunkel: bis ${fmtMin(a)} Hinweg, hell: bis ${fmtMin(b)}.`;
    } else {
      st = PG.starts.find(x => x.id === id); if (!st) throw new Error('unbekannt');
      feats = (await getJSON('data/pg/' + id + '.json', 'g')).features;
      const g = Object.fromEntries(feats.filter(f => f.properties.k === 'grenze').map(f => [f.properties.m, f.properties]));
      badge = `<span class="badge b${st.b}">${BELEG[st.b]}</span>`;
      h = `${esc(tuevParts(st).street)}. ${esc(st.bt)}` + (st.src ? ` (<a href="${esc(st.src)}" target="_blank" rel="noopener">Quelle</a>)` : '') + '.' +
        (g[a] ? ` 30-Minuten-Fahrt: Wendepunkt bis ${fmtMin(a)} entfernt, ${weit(g[a])}.` : '') + (g[b] ? ` 45 Minuten: bis ${fmtMin(b)}, ${weit(g[b])}.` : '');
    }
    if (seq !== PGSEQ) return;
    feats = feats.concat([{type: 'Feature', geometry: {type: 'Point', coordinates: st.c}, properties: {k: 'pgstart', n: st.n}}]);
    map.getSource('pg').setData(FC(feats));
    $('pgbadge').innerHTML = badge; $('pginfo').innerHTML = h;
    apply();
    const bb = feats.find(f => f.properties.k === 'grenze' && f.properties.m === a);
    if (fit && bb && !S.bez) { const c = bb.geometry.coordinates.flat(Infinity); let x0 = 180, y0 = 90, x1 = -180, y1 = -90; for (let i = 0; i < c.length; i += 2) { x0 = Math.min(x0, c[i]); x1 = Math.max(x1, c[i]); y0 = Math.min(y0, c[i + 1]); y1 = Math.max(y1, c[i + 1]); } map.fitBounds([[x0, y0], [x1, y1]], {padding: fitPad()}); }
  } catch (e) { if (seq === PGSEQ) $('pginfo').textContent = 'Prüfgebiet konnte nicht geladen werden.'; }
}
function fmtMin(m) { return String(m).replace('.', ',') + ' Minuten'; }
/* Rand beim Zoomen: auf dem Handy liegen oben Suche/Chips und unten das Blatt */
function fitPad() { return mobile() ? {top: 130, bottom: Math.round(($('app').offsetHeight || 800) * .5) + 10, left: 20, right: 20} : 40; }

function apply() {
  if (!map || !map.getLayer('road')) return;
  const hzOn = S.mode === 'gefahr' || S.pgHz;
  if (hzOn && S.on.includes('unfall') && !UNF) loadUnf();
  if (hzOn && S.on.includes('dichte') && !DICHTE) loadDichte();
  for (const g of W) for (const l of layersFor(g.id)) if (map.getLayer(l)) map.setLayoutProperty(l, 'visibility', hzOn && S.on.includes(g.id) ? 'visible' : 'none');
  /* zuletzt gewähltes Thema oben */
  if (LAST && S.on.includes(LAST) && map.moveLayer) { for (const l of layersFor(LAST)) { const L = map.getLayer(l); if (L && L.type !== 'fill') map.moveLayer(l, 'mask'); } LAST = null; }
  /* Prüfgebiet nur im Modus Prüfgebiet; ohne gewählten Start blass als Kontext */
  for (const l of PGL) map.setLayoutProperty(l, 'visibility', S.mode === 'pruef' ? 'visible' : 'none');
  map.setPaintProperty('h_pg_zeit', 'line-opacity', S.pg ? .8 : .25);
  for (const l of ['h_pg_grenze', 'h_pg_grenze2', 'h_pg_start']) map.setPaintProperty(l, l === 'h_pg_start' ? 'circle-opacity' : 'line-opacity', S.pg ? 1 : .3);
  /* Tempo: nur gewählte Stufen */
  const sp = S.speeds.length ? S.speeds : [-1];
  const band = ['step', ['coalesce', ['get', 'v'], 0], 0, 10, 10, 30, 30, 40, 40, 50, 50, 60, 60, 80, 80];
  map.setFilter('speed', ['in', band, ['literal', sp]]);
  /* Unfälle: Unfalltypen */
  const uf = ['in', ['get', 'typ'], ['literal', S.utyp.length ? S.utyp : [-1]]];
  map.setFilter('u_heat', uf); map.setFilter('h_unfall', uf);
  /* Baustellen am gewählten Tag */
  const day = $('bday').value || isoDay(new Date());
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
  if (map && map.getLayer('kids')) map.setPaintProperty('kids', 'circle-opacity', .05 + .35 * k);
}
for (const id of ['kday', 'khour']) $(id).addEventListener('input', kids);
$('bday').addEventListener('input', () => { apply(); render(); });

/* Gesamtzahlen je Thema: ganz München oder gewählter Bezirk */
function anchor(g) { return g.type === 'Point' ? g.coordinates : g.type === 'LineString' ? g.coordinates[0] : g.type === 'Polygon' || g.type === 'MultiLineString' ? g.coordinates[0][0] : g.coordinates[0][0][0]; }
let TOT = {};
function totals() {
  if (!HZ || !META) return {};
  const key = S.bez + '|' + S.utyp.join() + '|' + (UNF ? 1 : 0) + '|' + ($('bday').value || '');
  if (TOT.key === key) return TOT.v;
  const n = {}, day = $('bday').value || isoDay(new Date());
  for (const f of HZ.features) {
    const p = f.properties;
    if (S.bez && p.z !== S.bez) continue;
    if (p.k === 'bau' && !((p.s || '0000') <= day && (p.e || '9999') >= day)) continue;
    n[p.k] = (n[p.k] || 0) + 1;
  }
  const v = {};
  for (const g of W) v[g.id] = g.k.length ? g.k.reduce((a, k) => a + (n[k] || 0), 0) : null;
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
function onClick(e) {
  const b = 10, ids = map.getStyle().layers.map(l => l.id).filter(id => (id.startsWith('h_') || id === 'oneway') && map.getLayoutProperty(id, 'visibility') !== 'none');
  const fs = map.queryRenderedFeatures([[e.point.x - b, e.point.y - b], [e.point.x + b, e.point.y + b]], {layers: ids});
  if (!fs.length) { hide(); return; }
  const order = f => f.layer.type === 'circle' ? 0 : f.layer.type === 'line' ? 1 : 2;
  fs.sort((a, b) => order(a) - order(b));
  const f = fs[0];
  setSel([f.geometry]);
  show(f.layer.id === 'h_unfall' ? {k: 'unfall', ...f.properties} : f.layer.id === 'oneway' ? {k: 'einbahn', n: f.properties.n} : f.properties);
  reveal(f.geometry.type === 'Point' ? f.geometry.coordinates : [e.lngLat.lng, e.lngLat.lat]);
}
/* Angetippte Stelle aus dem verdeckten Bereich (Karte bzw. Blatt) schieben */
function reveal(ll) {
  const pt = map.project(ll), H = map.getContainer().clientHeight;
  const cover = mobile() ? Math.round(H * .5) : $('card').offsetHeight + 32;
  if (pt.y > H - cover - 24 || pt.y < (mobile() ? 150 : 20)) map.easeTo({center: ll, offset: [0, -cover / 2 + (mobile() ? 40 : 0)], duration: 400});
}
function show(p) {
  const c = C[p.k] || C.beleg; let h = `<div class="k" style="color:${c.c}">${esc(c.t)}${p.ev && p.ev !== 'belegt' ? ' · ' + esc(p.ev) : ''}</div>`;
  if (p.k === 'unfall') {
    h += `<h3>${esc(UTYP[p.typ] || 'Unfall')}</h3><p>${esc(UART[p.art] || '')}, ${esc(UKAT[p.kat] || '')}. ${pad(p.m)}/${p.j}, gegen ${p.h} Uhr${p.rad ? ', Radfahrer beteiligt' : ''}${p.fuss ? ', Fußgänger beteiligt' : ''}.</p>`;
    h += `<p class="tip"><b>Lehre daraus:</b> ${esc(LEHRE[p.typ] || 'Aufmerksam fahren.')}</p><p class="note">Quelle: Unfallatlas, Statistische Ämter des Bundes und der Länder.</p>`;
  } else if (p.k === 'bau' || p.k === 'abau') {
    h += `<h3>${esc(p.n || 'Baustelle')}</h3>${p.sub ? `<p>${esc(p.sub)}</p>` : ''}${p.s || p.e ? `<p><b>${fmtDay(p.s)} bis ${fmtDay(p.e)}</b></p>` : ''}${p.bt ? `<p>${esc(p.bt)}</p>` : ''}${p.why ? `<p class="note">${esc(p.why)}</p>` : ''}<p class="tip"><b>So machst du es richtig:</b> ${esc(c.tip)}</p><p class="note">Quelle: ${p.k === 'bau' ? 'Landeshauptstadt München, Mobilitätsreferat' : 'Autobahn GmbH des Bundes'}.</p>`;
  } else {
    let title = p.n || c.t; if (p.k === 'fahrrad' && p.von) title += ` (${p.von} bis ${p.bis})`;
    if (p.k === 'zeit') title = `Etwa ${p.m} bis ${p.m + 3} Minuten ab Startpunkt`;
    if (p.k === 'dichte') title = `Stufe ${p.s} von 6`;
    if (p.k === 'grenze') title = `Grenze: ${fmtMin(p.m)} Hinweg`;
    h += `<h3>${esc(title)}</h3>${p.art ? `<p>${esc(p.art)}</p>` : ''}<p>${esc(p.why || c.why)}</p>`;
    if (p.k === 'rvl' && p.b) h += `<p><b>Durch Warnschild (Zeichen 102) bestätigt</b></p>`;
    if (p.tph && (p.k === 'bus' || p.k === 'tramhalt')) { const n = Math.max(1, Math.round(p.tph)), tr = p.k === 'tramhalt'; h += `<p><b>Etwa ${n} ${tr ? (n === 1 ? 'Tram' : 'Trams') : (n === 1 ? 'Bus' : 'Busse')} pro Stunde</b>${p.lin ? ` (${p.lin.includes(',') ? 'Linien' : 'Linie'} ${esc(p.lin.replace(/,/g, ', '))})` : ''}, werktags 7 bis 19 Uhr laut Fahrplan.</p><p class="note">Quelle: Münchner Verkehrs- und Tarifverbund GmbH (MVV), Soll-Fahrplan (CC BY 4.0).</p>`; }
    const tip = p.k === 'uschwer' ? (LEHRE[p.ut] || '') + ' ' + c.tip : p.tip || c.tip; if (tip) h += `<p class="tip"><b>So machst du es richtig:</b> ${esc(tip)}</p>`;
    if (p.q === 'foto' || ['vfa', 'vfs', 'kinderschild', 'engstelle'].includes(p.k)) h += `<p class="note">Quelle: Mapillary, automatisch auf Straßenfotos erkannt (CC BY-SA 4.0). Schilder vor Ort gehen vor.</p>`;
    if (p.src && /^https:\/\//.test(p.src)) h += `<p class="note">Quelle: <a href="${esc(p.src)}" target="_blank" rel="noopener">${esc(new URL(p.src).hostname.replace('www.', ''))}</a></p>`;
  }
  $('cb').innerHTML = h; $('card').hidden = false;
  sheet.classList.add('card-open');
  if (mobile()) { if (detentBeforeCard == null) detentBeforeCard = detent; setSheet('half'); $('sc').scrollTop = 0; }
}
function hide() {
  if ($('card').hidden) return;
  $('card').hidden = true; sheet.classList.remove('card-open'); setSel([]);
  if (mobile() && detentBeforeCard != null) setSheet(detentBeforeCard);
  detentBeforeCard = null;
}
$('cx').onclick = hide;

/* ---------- Suche: Bezirke, Straßen, Gefahrstellen (gruppiert) ---------- */
let IDX = null, HITS = [], ACT = -1;
function buildIdx() {
  const st = new Map(), hz = new Map();
  if (ROADS) ROADS.features.forEach((f, i) => { const n = f.properties.n; if (!n) return; const k = norm(n); let e = st.get(k); if (!e) st.set(k, e = {n, ids: []}); e.ids.push(i); });
  HZ.features.forEach((f, i) => { const p = f.properties; if (!p.n) return; const key = norm(p.n) + '|' + p.k; let e = hz.get(key); if (!e) hz.set(key, e = {n: p.n, k: p.k, s: norm(p.n), ids: []}); e.ids.push(i); });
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
  if (q.length < 2 || !HZ) { res.innerHTML = ''; HITS = []; $('q').setAttribute('aria-expanded', 'false'); return; }
  if (!IDX) buildIdx();
  HITS = find(q); ACT = -1;
  const T = {b: 'Bezirke', s: 'Straßen', h: 'Gefahrstellen'}; let last = '', h = '';
  HITS.forEach((x, i) => {
    if (x.t !== last) { h += `<li class="grp" role="presentation">${T[x.t]}</li>`; last = x.t; }
    let sub, dot;
    if (x.t === 'b') { sub = 'Stadtbezirk'; dot = '<i class="sq" style="--c:var(--acc)"></i>'; }
    else if (x.t === 's') { sub = 'Straße'; dot = '<i class="sq" style="--c:var(--mute)"></i>'; }
    else { const c = C[x.k] || C.beleg; sub = c.t + (x.ids.length > 1 ? ` · ${x.ids.length} ${/Line/.test(HZ.features[x.ids[0]].geometry.type) ? 'Abschnitte' : 'Stellen'}` : ''); dot = `<i style="--c:${c.c}"></i>`; }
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
function pick(i) {
  const x = HITS[i]; if (!x) return;
  $('res').innerHTML = ''; $('q').value = x.n; $('qx').hidden = false; $('q').blur(); $('q').setAttribute('aria-expanded', 'false');
  if (x.t === 'b') { hide(); setBez(x.z); return; }
  if (S.bez) setBez(0);
  if (x.t === 's') {
    hide(); const gs = x.ids.map(i => ROADS.features[i].geometry); setSel(gs);
    map.fitBounds(bboxOf(gs), {padding: fitPad(), maxZoom: 17}); return;
  }
  const fs = x.ids.map(i => HZ.features[i]), w0 = W.find(g => g.k.includes(x.k));
  if (S.mode !== 'gefahr') setMode('gefahr');
  if (w0 && !S.on.includes(w0.id)) toggleTopic(w0.id, true);
  show(fs[0].properties); setSel(fs.map(f => f.geometry));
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
  if (map.getLayer('sel_pt')) { map.setPaintProperty('sel_pt', 'circle-stroke-color', q.sel); map.setPaintProperty('sel_line', 'line-color', q.sel); }
}
new MutationObserver(recolor).observe(document.documentElement, {attributes: true, attributeFilter: ['data-theme']});
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', recolor);

render(); setSheet(S.mode === 'pruef' ? (S.pg ? 'half' : 'full') : 'peek');
if (S.mode === 'pruef') loadPGIndex();
}
