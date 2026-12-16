{
/* ---------- Kategorien: Erklärung und Tipp für Fahrschüler ---------- */
const C = {
  rvl:{t:'Rechts vor links (geschätzt)',c:'#1971c2',why:'Kreuzung zweier Wohnstraßen ohne Ampel und ohne Vorfahrtsschild in den Kartendaten. In Münchner Wohngebieten ist das der Normalfall und ein Prüfungsklassiker.',tip:'Schon vorher Tempo raus und deutlich nach rechts schauen, Rechtskommende vorlassen. Auch nach links schauen: Wer von links kommt, muss dich lassen, tut es aber nicht immer. Schilder vor Ort gehen vor (§ 8 Abs. 1 StVO).'},
  spiel:{t:'Spielstraße',c:'#2f9e44',why:'Verkehrsberuhigter Bereich (blaues Schild mit spielenden Kindern).',tip:'Schrittgeschwindigkeit, also etwa 4 bis 7 km/h. Kinder dürfen überall spielen. Parken nur auf markierten Flächen. Beim Herausfahren hast du keine Vorfahrt: alle anderen lassen (§ 10 StVO).'},
  spielf:{t:'Spielstraße (amtliche Fläche)',c:'#2f9e44',why:'Verkehrsberuhigter Bereich laut Mobilitätsreferat der Stadt München.',tip:'Schrittgeschwindigkeit. Beim Verlassen des Bereichs alle anderen vorlassen (§ 10 StVO).'},
  einbahn:{t:'Einbahnstraße',c:'#ae3ec9',why:'Nur in Pfeilrichtung befahrbar.',tip:'Auf das blaue Pfeilschild achten. Radfahrer dürfen oft entgegenkommen (Zusatzzeichen „Radverkehr frei“): beim Abbiegen auch gegen die Fahrtrichtung schauen. Linksabbiegen aus der Einbahnstraße: weit links einordnen (§ 9 Abs. 1 StVO).'},
  tempo:{t:'Tempolimit',c:'#f59f00',why:'Erlaubtes Höchsttempo laut Kartendaten.',tip:'Wo kein Schild steht, gilt innerorts 50 km/h (§ 3 Abs. 3 StVO). In Tempo-30-Zonen gilt grundsätzlich rechts vor links. Schilder vor Ort gehen vor.'},
  t30zone:{t:'Tempo-30-Zone (amtlich)',c:'#37b24d',why:'Tempo-30-Zone laut Stadt München.',tip:'Höchstens 30 km/h und in der Regel rechts vor links an jeder Kreuzung ohne Schild.'},
  schule:{t:'Schule',c:'#e64980',why:'Schule in der Nähe.',tip:'Morgens zwischen 7 und 8 Uhr und mittags mit vielen Kindern rechnen, die plötzlich zwischen Autos auf die Straße laufen. Oft gilt Tempo 30. Steht ein Schulbus mit Warnblinker: nur mit Schrittgeschwindigkeit vorbei, auch auf der Gegenseite (§ 20 Abs. 4 StVO).'},
  kita:{t:'Kita',c:'#f06595',why:'Kindertageseinrichtung (Liste der Stadt München).',tip:'Bring- und Abholzeiten morgens und nachmittags: Eltern halten in zweiter Reihe, kleine Kinder sind schwer zu sehen.'},
  spielplatz:{t:'Spielplatz',c:'#faa2c1',why:'Spielplatz in der Nähe.',tip:'Mit Kindern rechnen, die einem Ball hinterherlaufen. Langsam und bremsbereit.'},
  zebra:{t:'Zebrastreifen',c:'#495057',why:'Fußgängerüberweg ohne Ampel.',tip:'Wer erkennbar über die Straße will, hat Vorrang: anhalten. Mäßig heranfahren, am Zebrastreifen nicht überholen und nicht darauf anhalten (§ 26 StVO).'},
  ampel:{t:'Ampel',c:'#fd7e14',why:'Lichtzeichenanlage.',tip:'Bei Gelb anhalten, wenn es gefahrlos geht. Beim Abbiegen auf Fußgänger und Radler achten, die gleichzeitig Grün haben. Grüner Pfeil: erst an der Haltlinie anhalten, dann vortasten (§ 37 StVO).'},
  tramstr:{t:'Tram in der Fahrbahn',c:'#f08c00',why:'Hier fährt die Tram auf oder direkt neben deiner Fahrbahn.',tip:'Nie auf den Gleisen anhalten. Vor jedem Linksabbiegen oder Wenden über die Gleise: Innenspiegel, Außenspiegel, Schulterblick, die Tram kommt oft von hinten. Radler weichen den Schienen aus: mit Abstand überholen.'},
  tramx:{t:'Tram kreuzt',c:'#f08c00',why:'Die Straße kreuzt Tramgleise.',tip:'Die Tram hat hier nicht automatisch Vorfahrt: Es gelten Ampel und Schilder. Steht ein Andreaskreuz, hat sie Vorrang (§ 19 StVO). Wenn du über die Gleise abbiegst, hat die Tram aus beiden Richtungen Vorrang (§ 9 Abs. 3 StVO). Gleise nur überqueren, wenn dahinter Platz ist.'},
  tramhalt:{t:'Tram-Halt ohne Insel (geschätzt)',c:'#e8590c',why:'Haltestelle, an der vermutlich keine Haltestelleninsel existiert: Fahrgäste steigen auf die Fahrbahn aus.',tip:'Hält die Tram und Leute steigen ein oder aus: rechts nur mit Schrittgeschwindigkeit und Abstand vorbei, notfalls warten (§ 20 StVO).'},
  fahrrad:{t:'Fahrradstraße',c:'#0c8599',why:'Amtliche Fahrradstraße der Stadt München.',tip:'Autos nur, wenn ein Zusatzschild es erlaubt. Höchstens 30 km/h, Radler dürfen nebeneinander fahren, das Tempo bestimmt der Radverkehr. Überholen nur mit 1,5 m Abstand (Zeichen 244.1, § 5 Abs. 4 StVO).'},
  fuzo:{t:'Fußgängerzone',c:'#868e96',why:'Fußgängerbereich.',tip:'Einfahrt nur, wenn ein Zusatzschild es erlaubt (z. B. Lieferverkehr), dann Schrittgeschwindigkeit.'},
  bue:{t:'Bahnübergang',c:'#a61e4d',why:'Straße kreuzt eine Bahnstrecke auf gleicher Höhe.',tip:'Andreaskreuz: Zug hat Vorrang. Bei Rotlicht oder sich senkender Schranke halten. Nie auf den Gleisen stehen bleiben (§ 19 StVO).'},
  kreisel:{t:'Kreisverkehr',c:'#3b5bdb',why:'Kreisverkehr laut OpenStreetMap (Zeichen 215).',tip:'Beim Einfahren nicht blinken. Steht davor „Vorfahrt gewähren“, haben Fahrzeuge im Kreis Vorfahrt. Beim Ausfahren rechts blinken und auf Fußgänger und Radler an der Ausfahrt achten. Im Kreis nicht halten (§ 9a StVO).'},
  minikreisel:{t:'Mini-Kreisel',c:'#3b5bdb',why:'Kleiner Kreisel mit überfahrbarer Mittelinsel laut OpenStreetMap.',tip:'Regeln wie im Kreisverkehr. Über die Mittelinsel dürfen nur große Fahrzeuge, wenn es nicht anders geht. Mit dem Auto außen herum fahren (§ 9a StVO).'},
  vorfahrt:{t:'Vorfahrtstraße (lückenhaft)',c:'#e8a200',why:'Vorfahrtstraße (Zeichen 306) laut OpenStreetMap. In München ist nur ein kleiner Teil erfasst: Fehlt die Linie, heißt das nichts.',tip:'Vorfahrt gilt bis Zeichen 307. Trotzdem bremsbereit bleiben. Knickt die Vorfahrt ab und du folgst ihr, blinken (§ 9 Abs. 1 StVO).'},
  stop:{t:'Stoppschild',c:'#e03131',why:'Halt. Vorfahrt gewähren.',tip:'An der Haltlinie komplett anhalten, die Räder müssen stehen. Rollend durchfahren ist in der Prüfung ein schwerer Fehler (Zeichen 206).'},
  tunnel:{t:'Tunnel',c:'#5f3dc4',why:'Straßentunnel, etwa am Mittleren Ring.',tip:'Abblendlicht an, auch am Tag (§ 17 StVO). Abstand halten, nicht wenden, nicht halten, Spur halten.'},
  auffahrt:{t:'Auffahrt & Einfädeln',c:'#1098ad',why:'Auf- oder Abfahrt einer Autobahn oder Schnellstraße.',tip:'Beschleunigungsstreifen ganz nutzen, Spiegel und Schulterblick, dann zügig einfädeln. Der Verkehr auf der Hauptfahrbahn hat Vorfahrt (§ 18 Abs. 3 StVO).'},
  bus:{t:'Bushaltestelle',c:'#0ca678',why:'Bushaltestelle.',tip:'Fährt ein Bus mit Warnblinker an die Haltestelle heran: nicht überholen. Steht er mit Warnblinker: nur mit Schrittgeschwindigkeit vorbei, auch im Gegenverkehr. Blinkt der Bus innerorts zum Abfahren: Abfahren ermöglichen, notfalls warten (§ 20 StVO).'},
  bau:{t:'Baustelle (Stadt)',c:'#ff6b00',why:'',tip:'Auf geänderte Spuren, Baustellenampeln und gelbe Markierungen achten: Gelb geht vor Weiß. Tempo anpassen.'},
  abau:{t:'Baustelle (Autobahn)',c:'#ff6b00',why:'',tip:'Gelbe Markierung gilt, Abstand halten, Tempolimit genau einhalten.'},
  unfall:{t:'Unfall mit Verletzten',c:'#c92a2a',why:'',tip:''},
  beleg:{t:'Belegte Gefahrstelle',c:'#d7263d',why:'',tip:''},
  fsunfall:{t:'Prüfung & Fahrschule',c:'#7b2cbf',why:'',tip:''},
  tuev:{t:'TÜV',c:'#7b2cbf',why:'',tip:''}
};
/* Schwachstellen-Auswahl: jede fasst eine oder mehrere Kategorien zusammen */
const W = [
  {id:'rvl',t:'Rechts vor links',c:'#1971c2',k:['rvl']},
  {id:'spiel',t:'Spielstraßen',c:'#2f9e44',k:['spiel','spielf']},
  {id:'einbahn',t:'Einbahnstraßen',c:'#ae3ec9',k:[]},
  {id:'tempo',t:'Tempolimits',c:'#f59f00',k:['t30zone']},
  {id:'kinder',t:'Kinder, Schulen, Kitas',c:'#e64980',k:['schule','kita','spielplatz']},
  {id:'zebra',t:'Zebrastreifen',c:'#495057',k:['zebra']},
  {id:'ampel',t:'Ampeln',c:'#fd7e14',k:['ampel']},
  {id:'tram',t:'Straßenbahn',c:'#f08c00',k:['tramstr','tramx','tramhalt']},
  {id:'rad',t:'Fahrradstraßen',c:'#0c8599',k:['fahrrad']},
  {id:'bue',t:'Bahnübergänge',c:'#a61e4d',k:['bue']},
  {id:'kreisel',t:'Kreisverkehre',c:'#3b5bdb',k:['kreisel','minikreisel']},
  {id:'vorfahrt',t:'Vorfahrtstraßen (lückenhaft)',c:'#e8a200',k:['vorfahrt']},
  {id:'stop',t:'Stoppschilder',c:'#e03131',k:['stop']},
  {id:'schnell',t:'Tunnel & Auffahrten',c:'#5f3dc4',k:['tunnel','auffahrt']},
  {id:'bus',t:'Bushaltestellen',c:'#0ca678',k:['bus']},
  {id:'fuzo',t:'Fußgängerzonen',c:'#868e96',k:['fuzo']},
  {id:'bau',t:'Baustellen',c:'#ff6b00',k:['bau','abau']},
  {id:'unfall',t:'Unfälle',c:'#c92a2a',k:[]},
  {id:'beleg',t:'Belegte Gefahrstellen',c:'#d7263d',k:['beleg','fsunfall','tuev']}
];
const SPEEDS = [[10,'≤ 20','#7048e8'],[30,'30','#37b24d'],[40,'40','#94d82d'],[50,'50','#fab005'],[60,'60–70','#f76707'],[80,'≥ 80','#e03131']];
const UTYP = {1:'Fahrunfall',2:'Abbiegen',3:'Einbiegen / Kreuzen',4:'Fußgänger quert',5:'Ruhender Verkehr',6:'Längsverkehr',7:'Sonstiges'};
const UART = {1:'Zusammenstoß mit anfahrendem/haltendem Fahrzeug',2:'Auffahren auf Vorausfahrenden',3:'Seitlicher Zusammenstoß gleiche Richtung',4:'Gegenverkehr',5:'Einbiegen / Kreuzen',6:'Zusammenstoß mit Fußgänger',7:'Aufprall auf Hindernis',8:'Abkommen rechts',9:'Abkommen links',0:'Sonstige Art'};
const UKAT = {1:'tödlich',2:'schwer verletzt',3:'leicht verletzt'};
/* Anteil der Kinderunfälle je Stunde an Werktagen (Destatis 2025: Spitze 7–8 Uhr 12 %, 13–17 Uhr je 9 %), normiert auf 1 */
const KIDS = {6:.15,7:1,8:.55,9:.2,10:.2,11:.4,12:.6,13:.75,14:.65,15:.75,16:.75,17:.5,18:.3,19:.15};

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $ = id => document.getElementById(id);
const pad = n => String(n).padStart(2,'0');
const isoDay = d => `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const fmtDay = s => s ? s.split('-').reverse().join('.') : '';
const nf = n => n.toLocaleString('de-DE');

/* ---------- Zustand (im Browser gemerkt) ---------- */
let S = {on:['rvl','spiel','beleg'], speeds:[30], utyp:[2,3,4], bez:0};
try { S = {...S, ...JSON.parse(localStorage.getItem('gfm2') || '{}')}; } catch (e) {}
const saveS = () => { try { localStorage.setItem('gfm2', JSON.stringify(S)); } catch (e) {} };
const now = new Date();
$('kday').value = isoDay(now); $('bday').value = isoDay(now);
$('khour').value = Math.min(21, Math.max(5, now.getHours()));

let META = null, HZ = null, UNF = null;

/* ---------- Seitenleiste ---------- */
function renderWeak() {
  $('weak').innerHTML = W.map(w => `<button data-w="${w.id}" style="--c:${w.c}" aria-pressed="${S.on.includes(w.id)}"><span class="dot"></span>${esc(w.t)}</button>`).join('');
  for (const id of ['tempo','kinder','bau','unfall']) $('opt-' + id).hidden = !S.on.includes(id);
}
$('weak').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  const id = b.dataset.w;
  S.on = S.on.includes(id) ? S.on.filter(x => x !== id) : [...S.on, id];
  saveS(); renderWeak(); apply(); count();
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
  b.setAttribute('aria-pressed', S.utyp.includes(v)); saveS(); apply(); count();
});
renderWeak();

/* ---------- Karte ---------- */
const dark = () => { const t = document.documentElement.dataset.theme; return t ? t === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches; };
const PAL = () => dark()
  ? {bg:'#0f1714',park:'#16301f',water:'#123a4f',rail:'#56625c',case:'#05080a',minor:'#3a4741',sec:'#58676a',major:'#8a6d2c',mway:'#a35d32',label:'#d8e2dc',halo:'#0f1714',bez:'#9fb2a8'}
  : {bg:'#f2efe9',park:'#cfe8c8',water:'#aad3df',rail:'#a5a9a7',case:'#c6c1b6',minor:'#ffffff',sec:'#ffffff',major:'#fcd68a',mway:'#f6a96b',label:'#3c4043',halo:'#ffffff',bez:'#5f6b66'};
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
  attributionControl: {compact: true, customAttribution: '© OpenStreetMap-Mitwirkende · Overture Maps · LH München · Unfallatlas'},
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
const PT = {rvl:12.5, bus:14, zebra:13, ampel:13, stop:12.5, spielplatz:13.5, kita:11.5, schule:11, tramx:12, tramhalt:11, bue:11};

if (map) map.on('load', async () => {
  let roads, bas;
  try {
    [META, bas, roads, HZ] = await Promise.all([getJSON('data/meta.json','m'), getJSON('data/base.json','b'), getJSON('data/roads.json','r'), getJSON('data/hazards.json','h')]);
  } catch (e) { $('load').innerHTML = '<b>Daten konnten nicht geladen werden.</b><span>' + esc(e.message) + '</span>'; return; }
  for (const b of META.bezirke) $('bez').insertAdjacentHTML('beforeend', `<option value="${b[0]}">${esc(b[1])}</option>`);
  $('bez').value = S.bez;

  /* maxzoom 15: darüber vergrößert MapLibre die Kacheln nur, das spart Rechenzeit auf dem Handy */
  const GJ = {type: 'geojson', maxzoom: 15, tolerance: 0.5};
  map.addSource('base', {...GJ, data: bas});
  map.addSource('roads', {...GJ, data: roads});
  map.addSource('hz', {...GJ, data: HZ});
  map.addSource('unf', {...GJ, data: {type: 'FeatureCollection', features: []}});
  map.addSource('baupt', {type: 'geojson', data: {type: 'FeatureCollection', features: HZ.features.filter(f => f.properties.k === 'bau').map(f => ({type: 'Feature', geometry: {type: 'Point', coordinates: anchor(f.geometry)}, properties: f.properties}))}});
  const add = l => map.addLayer(l);
  add({id: 'park', type: 'fill', source: 'base', filter: ['==', ['get', 'k'], 'park'], paint: {'fill-color': P.park}});
  add({id: 'water', type: 'fill', source: 'base', filter: ['==', ['get', 'k'], 'water'], paint: {'fill-color': P.water}});
  add({id: 'river', type: 'line', source: 'base', filter: ['==', ['get', 'k'], 'river'], paint: {'line-color': P.water, 'line-width': w(1.5, 8)}});
  add({id: 'rail', type: 'line', source: 'base', filter: ['==', ['get', 'k'], 'rail'], paint: {'line-color': P.rail, 'line-width': w(0.8, 3), 'line-dasharray': [4, 2]}});
  /* Flächen unter den Straßen */
  for (const k of ['t30zone', 'fuzo', 'spielf', 'bau']) add({id: 'h_' + k, type: 'fill', source: 'hz', filter: ['==', ['get', 'k'], k], paint: {'fill-color': C[k].c, 'fill-opacity': k === 't30zone' ? .12 : .35, 'fill-outline-color': C[k].c}});
  add({id: 'kids', type: 'circle', source: 'hz', minzoom: 11, filter: ['match', ['get', 'k'], ['schule', 'kita'], true, false], paint: {'circle-radius': meters(300), 'circle-color': '#e64980', 'circle-opacity': .12, 'circle-blur': .6}});
  /* Straßen wie in Google Maps: Hülle + Füllung je Klasse */
  const cls = (a, b, c, d, e) => ['match', ['get', 'c'], [0, 1], a, 2, b, 3, c, 4, d, e];
  add({id: 'rcase', type: 'line', source: 'roads', layout: {'line-cap': 'round', 'line-join': 'round'}, paint: {'line-color': P.case, 'line-width': ['interpolate', ['exponential', 1.6], ['zoom'], 11, cls(2.6, 2.2, 1.8, 1.4, .8), 18, cls(28, 24, 20, 17, 14)]}});
  add({id: 'road', type: 'line', source: 'roads', layout: {'line-cap': 'round', 'line-join': 'round'}, paint: {'line-color': cls(P.mway, P.major, P.major, P.sec, P.minor), 'line-width': ['interpolate', ['exponential', 1.6], ['zoom'], 11, cls(1.8, 1.5, 1.2, 1, .5), 18, cls(24, 20, 17, 14, 11)], 'line-opacity': ['case', ['==', ['get', 't'], 1], .5, 1]}});
  add({id: 'speed', type: 'line', source: 'roads', layout: {'line-cap': 'round', visibility: 'none'}, paint: {'line-color': ['step', ['coalesce', ['get', 'v'], 0], '#adb5bd', 10, '#7048e8', 30, '#37b24d', 40, '#94d82d', 50, '#fab005', 60, '#f76707', 80, '#e03131'], 'line-width': w(1.5, 9)}});
  add({id: 'oneway', type: 'line', source: 'roads', filter: ['!=', ['coalesce', ['get', 'o'], 0], 0], layout: {visibility: 'none', 'line-cap': 'round'}, paint: {'line-color': C.einbahn.c, 'line-width': w(1.5, 7), 'line-opacity': .8}});
  add({id: 'oneway-arrow', type: 'symbol', source: 'roads', minzoom: 14.5, filter: ['!=', ['coalesce', ['get', 'o'], 0], 0], layout: {visibility: 'none', 'symbol-placement': 'line', 'symbol-spacing': 90, 'text-field': ['case', ['==', ['get', 'o'], 1], '→', '←'], 'text-font': ['NotoSansMedium'], 'text-size': 16, 'text-keep-upright': false, 'text-allow-overlap': true}, paint: {'text-color': '#ffffff', 'text-halo-color': C.einbahn.c, 'text-halo-width': 2}});
  /* Linien-Gefahrstellen */
  for (const k of ['spiel', 'fahrrad', 'tramstr', 'tunnel', 'auffahrt', 'abau', 'kreisel', 'vorfahrt']) add({id: 'h_' + k, type: 'line', source: 'hz', filter: ['all', ['==', ['get', 'k'], k], ['match', ['geometry-type'], ['LineString', 'MultiLineString'], true, false]], layout: {'line-cap': 'round'}, paint: {'line-color': C[k].c, 'line-width': w(k === 'tramstr' ? 2 : 3, k === 'tramstr' ? 6 : 12), 'line-opacity': .85, ...(k === 'tramstr' ? {'line-dasharray': [2, 1]} : {})}});
  add({id: 'bezirk', type: 'line', source: 'base', filter: ['==', ['get', 'k'], 'bezirk'], paint: {'line-color': P.bez, 'line-width': ['case', ['==', ['get', 'z'], S.bez], 3, .8], 'line-dasharray': [3, 2], 'line-opacity': .7}});
  /* Straßennamen */
  add({id: 'labels', type: 'symbol', source: 'roads', minzoom: 13, filter: ['has', 'n'], layout: {'symbol-placement': 'line', 'text-field': ['get', 'n'], 'text-font': ['NotoSansRegular'], 'text-size': ['interpolate', ['linear'], ['zoom'], 13, 10, 18, 14], 'text-max-angle': 30, 'symbol-sort-key': ['get', 'c']}, paint: {'text-color': P.label, 'text-halo-color': P.halo, 'text-halo-width': 1.6}});
  add({id: 'blabels', type: 'symbol', source: 'base', maxzoom: 13.5, filter: ['==', ['get', 'k'], 'bezirk'], layout: {'symbol-placement': 'line', 'symbol-spacing': 400, 'text-field': ['get', 'n'], 'text-font': ['NotoSansItalic'], 'text-size': 12}, paint: {'text-color': P.bez, 'text-halo-color': P.halo, 'text-halo-width': 1.5}});
  /* Unfälle */
  add({id: 'u_heat', type: 'heatmap', source: 'unf', maxzoom: 15, paint: {'heatmap-radius': ['interpolate', ['linear'], ['zoom'], 10, 4, 15, 18], 'heatmap-opacity': ['interpolate', ['linear'], ['zoom'], 13, .8, 15, 0], 'heatmap-intensity': ['interpolate', ['linear'], ['zoom'], 10, .6, 15, 1.5], 'heatmap-color': ['interpolate', ['linear'], ['heatmap-density'], 0, 'rgba(0,0,0,0)', .2, '#ffd8a8', .5, '#ff922b', .8, '#e03131', 1, '#862e9c']}});
  add({id: 'h_unfall', type: 'circle', source: 'unf', minzoom: 13.5, paint: {'circle-radius': ['interpolate', ['linear'], ['zoom'], 14, 3, 18, 7], 'circle-color': ['match', ['get', 'kat'], 1, '#000000', 2, '#c92a2a', '#ff8787'], 'circle-stroke-color': '#fff', 'circle-stroke-width': 1, 'circle-opacity': ['interpolate', ['linear'], ['zoom'], 13.5, 0, 14.5, 1]}});
  /* Punkte */
  for (const k of ['spielplatz', 'bus', 'ampel', 'zebra', 'kita', 'schule', 'rvl', 'stop', 'tramx', 'tramhalt', 'bue', 'minikreisel', 'fuzo_pt']) {
    if (!C[k]) continue;
    add({id: 'h_' + k + '_pt', type: 'circle', source: 'hz', minzoom: PT[k] || 11, filter: ['all', ['==', ['get', 'k'], k], ['==', ['geometry-type'], 'Point']], paint: {'circle-color': C[k].c, 'circle-radius': ['interpolate', ['linear'], ['zoom'], 12, 2.5, 16, 7, 18, 10], 'circle-stroke-color': '#fff', 'circle-stroke-width': 1}});
  }
  add({id: 'h_bau_pt', type: 'circle', source: 'baupt', maxzoom: 14, filter: ['==', ['get', 'k'], 'bau'], paint: {'circle-color': C.bau.c, 'circle-radius': 3.5, 'circle-stroke-color': '#fff', 'circle-stroke-width': 1}});
  for (const k of ['beleg', 'fsunfall', 'tuev']) add({id: 'h_' + k + '_pt', type: 'circle', source: 'hz', filter: ['==', ['get', 'k'], k], paint: {'circle-color': C[k].c, 'circle-radius': ['interpolate', ['linear'], ['zoom'], 10, 6, 16, 12], 'circle-stroke-color': '#fff', 'circle-stroke-width': 3}});

  apply(); count(); recolor();
  $('load').remove();
  map.on('moveend', count);
  map.on('click', onClick);
  if (S.bez) fly(S.bez, false);
});

/* Welche Kartenebenen gehören zu welcher Schwachstelle */
function layersFor(id) {
  const g = W.find(x => x.id === id); const out = [];
  for (const k of g.k) for (const suf of ['', '_pt']) out.push('h_' + k + suf);
  if (id === 'einbahn') out.push('oneway', 'oneway-arrow');
  if (id === 'tempo') out.push('speed');
  if (id === 'kinder') out.push('kids');
  if (id === 'unfall') out.push('u_heat', 'h_unfall');
  if (id === 'bau') out.push('h_bau_pt');
  return out;
}
/* Unfalldaten erst laden, wenn die Ebene zum ersten Mal eingeschaltet wird */
let unfLoading = null;
function loadUnf() {
  unfLoading = unfLoading || getJSON('data/unfaelle.json', 'u').then(d => {
    UNF = d;
    map.getSource('unf').setData({type: 'FeatureCollection', features: d.rows.map(r => ({type: 'Feature', geometry: {type: 'Point', coordinates: [r[0], r[1]]}, properties: {j: r[2], m: r[3], h: r[4], wd: r[5], kat: r[6], art: r[7], typ: r[8], rad: r[9], fuss: r[11]}}))});
    count();
  }).catch(() => { unfLoading = null; });
  return unfLoading;
}

function apply() {
  if (!map || !map.getLayer('road')) return;
  if (S.on.includes('unfall') && !UNF) loadUnf();
  for (const g of W) for (const l of layersFor(g.id)) if (map.getLayer(l)) map.setLayoutProperty(l, 'visibility', S.on.includes(g.id) ? 'visible' : 'none');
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
  $('kinfo').textContent = `${pad(h)}:00 Uhr: ${why}`;
  if (map && map.getLayer('kids')) map.setPaintProperty('kids', 'circle-opacity', .05 + .35 * k);
}
for (const id of ['kday', 'khour']) $(id).addEventListener('input', kids);
$('bday').addEventListener('input', () => { apply(); count(); });

/* Zähler für Ausschnitt oder Stadtbezirk */
function anchor(g) { return g.type === 'Point' ? g.coordinates : g.type === 'LineString' ? g.coordinates[0] : g.type === 'Polygon' || g.type === 'MultiLineString' ? g.coordinates[0][0] : g.coordinates[0][0][0]; }
function count() {
  if (!HZ || !map) return;
  const bb = map.getBounds(), z = S.bez, n = {};
  const inside = (f, c) => z ? f.properties.z === z : bb.contains(c);
  for (const f of HZ.features) { const k = f.properties.k; if (inside(f, anchor(f.geometry))) n[k] = (n[k] || 0) + 1; }
  let un = 0;
  if (S.on.includes('unfall') && UNF) for (const r of UNF.rows) if (S.utyp.includes(r[8]) && (z ? false : bb.contains([r[0], r[1]]))) un++;
  const li = [];
  for (const g of W) {
    if (!S.on.includes(g.id)) continue;
    let v = g.k.reduce((a, k) => a + (n[k] || 0), 0);
    if (g.id === 'unfall') { if (z) continue; v = un; }
    if (g.id === 'einbahn') { li.push(`<li><span>${esc(g.t)}</span><b>${nf(META.anzahl.einbahn)} Abschnitte (Stadt)</b></li>`); continue; }
    if (g.id === 'tempo') continue;
    li.push(`<li><span>${esc(g.t)}</span><b>${nf(v)}</b></li>`);
  }
  $('vt').textContent = z ? 'Im Bezirk ' + (META.bezirke.find(b => b[0] === z) || [0, ''])[1] : 'In diesem Kartenausschnitt';
  $('vl').innerHTML = li.join('') || '<li>Wähle oben eine Schwachstelle.</li>';
}

/* Stadtbezirk wählen */
function fly(z, animate = true) {
  const b = META.bezirke.find(x => x[0] === z); if (!b) return;
  map.fitBounds([[b[2][0], b[2][1]], [b[2][2], b[2][3]]], {padding: 30, animate});
}
$('bez').addEventListener('change', e => {
  S.bez = +e.target.value; saveS(); apply();
  if (S.bez) fly(S.bez); else map.flyTo({center: [11.565, 48.14], zoom: 12});
  count();
});

/* Detailkarte */
function onClick(e) {
  const b = 10, ids = map.getStyle().layers.map(l => l.id).filter(id => (id.startsWith('h_') || id === 'oneway') && map.getLayoutProperty(id, 'visibility') !== 'none');
  const fs = map.queryRenderedFeatures([[e.point.x - b, e.point.y - b], [e.point.x + b, e.point.y + b]], {layers: ids});
  if (!fs.length) { hide(); return; }
  const order = f => f.layer.type === 'circle' ? 0 : f.layer.type === 'line' ? 1 : 2;
  fs.sort((a, b) => order(a) - order(b));
  const f = fs[0];
  show(f.layer.id === 'h_unfall' ? {k: 'unfall', ...f.properties} : f.layer.id === 'oneway' ? {k: 'einbahn', n: f.properties.n} : f.properties);
}
function show(p) {
  const c = C[p.k] || C.beleg; let h = `<div class="k" style="color:${c.c}">${esc(c.t)}${p.ev && p.ev !== 'belegt' ? ' · ' + esc(p.ev) : ''}</div>`;
  if (p.k === 'unfall') {
    h += `<h3>${esc(UTYP[p.typ] || 'Unfall')}</h3><p>${esc(UART[p.art] || '')}, ${esc(UKAT[p.kat] || '')}. ${pad(p.m)}/${p.j}, gegen ${p.h} Uhr${p.rad ? ', Radfahrer beteiligt' : ''}${p.fuss ? ', Fußgänger beteiligt' : ''}.</p>`;
    h += `<p class="tip"><b>Lehre daraus:</b> ${esc({2: 'Beim Abbiegen Schulterblick und Fußgänger/Radler durchlassen.', 3: 'Vorfahrt klären: Schilder lesen, langsam vortasten.', 4: 'Hier queren oft Fußgänger: bremsbereit fahren.', 6: 'Abstand halten und Spurwechsel mit Schulterblick.', 1: 'Geschwindigkeit an die Strecke anpassen.', 5: 'Mit öffnenden Türen und ausparkenden Autos rechnen.'}[p.typ] || 'Aufmerksam fahren.')}</p><p class="note">Quelle: Unfallatlas, Statistische Ämter des Bundes und der Länder.</p>`;
  } else if (p.k === 'bau' || p.k === 'abau') {
    h += `<h3>${esc(p.n || 'Baustelle')}</h3>${p.sub ? `<p>${esc(p.sub)}</p>` : ''}${p.s || p.e ? `<p><b>${fmtDay(p.s)} bis ${fmtDay(p.e)}</b></p>` : ''}${p.bt ? `<p>${esc(p.bt)}</p>` : ''}${p.why ? `<p class="note">${esc(p.why)}</p>` : ''}<p class="tip"><b>So machst du es richtig:</b> ${esc(c.tip)}</p><p class="note">Quelle: ${p.k === 'bau' ? 'Landeshauptstadt München, Mobilitätsreferat' : 'Autobahn GmbH des Bundes'}.</p>`;
  } else {
    let title = p.n || c.t; if (p.k === 'fahrrad' && p.von) title += ` (${p.von} bis ${p.bis})`;
    h += `<h3>${esc(title)}</h3>${p.art ? `<p>${esc(p.art)}</p>` : ''}<p>${esc(p.why || c.why)}</p>`;
    const tip = p.tip || c.tip; if (tip) h += `<p class="tip"><b>So machst du es richtig:</b> ${esc(tip)}</p>`;
    if (p.src && /^https:\/\//.test(p.src)) h += `<p class="note">Quelle: <a href="${esc(p.src)}" target="_blank" rel="noopener">${esc(new URL(p.src).hostname.replace('www.', ''))}</a></p>`;
  }
  $('cb').innerHTML = h; $('card').style.display = 'block';
}
function hide() { $('card').style.display = 'none'; }
$('cx').onclick = hide;

/* Suche */
$('q').addEventListener('input', () => {
  const s = $('q').value.trim().toLowerCase(), res = $('res');
  if (s.length < 3 || !HZ) { res.innerHTML = ''; return; }
  const out = [];
  for (let i = 0; i < HZ.features.length && out.length < 50; i++) { const f = HZ.features[i]; if ((f.properties.n || '').toLowerCase().includes(s)) out.push(i); }
  res.innerHTML = out.map(i => { const p = HZ.features[i].properties, c = C[p.k] || C.beleg; return `<li><button data-i="${i}"><b style="color:${c.c}">●</b> ${esc(p.n)} <span class="note">${esc(c.t)}</span></button></li>`; }).join('') || '<li class="note">Keine Treffer</li>';
});
$('res').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return; const f = HZ.features[+b.dataset.i];
  const w0 = W.find(g => g.k.includes(f.properties.k));
  if (w0 && !S.on.includes(w0.id)) { S.on.push(w0.id); saveS(); renderWeak(); apply(); }
  map.flyTo({center: anchor(f.geometry), zoom: 17}); show(f.properties); side.classList.remove('open');
});

/* Mobil: Seitenleiste als Blatt */
const side = $('side'), tog = $('tog');
tog.onclick = () => { const o = side.classList.toggle('open'); tog.setAttribute('aria-expanded', o); };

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
}
new MutationObserver(recolor).observe(document.documentElement, {attributes: true, attributeFilter: ['data-theme']});
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', recolor);
}
