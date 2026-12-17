import fs from 'fs';
import {validateStyleMin} from '@maplibre/maplibre-gl-style-spec';
const WEB=new URL('../web/', import.meta.url).pathname;
const el=()=>({value:'',hidden:false,checked:false,innerHTML:'',textContent:'',offsetHeight:0,style:{setProperty(){},removeProperty(){}},dataset:{},classList:{toggle(){},remove(){},add(){},contains(){return false}},setAttribute(){},removeAttribute(){},addEventListener(){},insertAdjacentHTML(){},appendChild(){},remove(){},closest(){return null},querySelector(){return null}});
const els={};
globalThis.document={getElementById:id=>els[id]||(els[id]=el()),createElement:()=>({getContext:()=>({})}),documentElement:{dataset:{}},body:el(),querySelector:()=>null,querySelectorAll:()=>[],addEventListener(){}};
globalThis.localStorage={getItem:()=>null,setItem(){}};
globalThis.location={href:'https://x/y/index.html'};
globalThis.matchMedia=()=>({matches:false,addEventListener(){}});
globalThis.MutationObserver=class{observe(){}};
globalThis.Blob=class{constructor(c){this.c=c}async text(){return Buffer.concat(this.c).toString()}};
const FETCHED=[];globalThis.fetch=async u=>{FETCHED.push(u);const b=fs.readFileSync(WEB+u);let done=false;return{ok:true,body:{getReader:()=>({read:async()=>done?{done:true}:(done=true,{done:false,value:b})})}}};
const layers=[],sources={};let handlers={};let style;
globalThis.window={};
const images=new Set();
globalThis.Image=class{constructor(){}set src(v){this._s=v;if(!/^data:image\/svg\+xml/.test(v))throw new Error('Symbol nicht als data:-SVG: '+v.slice(0,40));setTimeout(()=>this.onload&&this.onload(),0)}get src(){return this._s}};
globalThis.performance=globalThis.performance||{mark(){}};
globalThis.maplibregl={addProtocol(){},NavigationControl:class{},Map:class{constructor(o){style=o.style}addControl(){}on(e,f){handlers[e]=f}hasImage(i){return images.has(i)}addImage(i,img,o){if(!o||o.pixelRatio!==2)throw new Error('addImage ohne pixelRatio 2');images.add(i)}addSource(i,s){sources[i]={type:s.type,data:{type:'FeatureCollection',features:[]}}}addLayer(l){layers.push(l)}getLayer(i){return layers.find(l=>l.id===i)||style.layers.find(l=>l.id===i)}moveLayer(i,b){if(!this.getLayer(i)||!this.getLayer(b))throw new Error('moveLayer '+i)}setLayoutProperty(i,k,v){const l=this.getLayer(i);if(!l)throw new Error('no layer '+i);(l.layout=l.layout||{})[k]=v}setPaintProperty(i,k,v){const l=this.getLayer(i);if(!l)throw new Error('no layer '+i);(l.paint=l.paint||{})[k]=v}setFilter(i,f){const l=this.getLayer(i);if(!l)throw new Error('no layer '+i);l.filter=f}getBounds(){return{contains:()=>true}}fitBounds(){}flyTo(){}easeTo(){}setMaxBounds(){}once(){}getSource(i){return{setData(d){sources[i].data=d}}}getStyle(){return{layers}}getContainer(){return{clientHeight:800}}project(){return{x:0,y:0}}}};
window.maplibregl=globalThis.maplibregl;
eval(fs.readFileSync(WEB+'app.js','utf8'));
await handlers.load();
await new Promise(r=>setTimeout(r,50));
style.sources=sources; style.layers=[...style.layers,...layers];
const errs=validateStyleMin(style);
console.log('layers',style.layers.length,'errors',errs.length);if(errs.length)process.exitCode=1;for(const e of errs.slice(0,20))console.log(e.message);
console.log('view:',els.vl.innerHTML.slice(0,300));
console.log('chips:',els.weak.innerHTML.slice(0,200));
console.log('kinfo:',els.kinfo.textContent);

/* UX-Regeln */
const fail=m=>{console.log('FEHLER:',m);process.exitCode=1;};
const chips=els.weak.innerHTML;
const nChips=(chips.match(/data-w="/g)||[]).length, nOn=(chips.match(/aria-pressed="true"/g)||[]).length;
if(nChips>8) fail(`zu viele Chips beim Start: ${nChips} (höchstens 8, Rest unter „Alle Themen“)`);
if(nOn!==1||!/data-w="rvl"[^>]*aria-pressed="true"/.test(chips)) fail('ruhiger Start: standardmäßig nur „Rechts vor links“ an');
if(!/data-more/.test(chips)) fail('Chip „Alle Themen“ fehlt');
if(/<small>/.test(chips)) fail('Zahlen gehören nicht in die Chips');
/* Prüfgebiet-Skala ohne Rot (Rot heißt in der App „Gefahr“) */
const hue=h=>{const [r,g,b]=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255),mx=Math.max(r,g,b),mn=Math.min(r,g,b),d=mx-mn;if(!d)return null;let x=mx===r?((g-b)/d)%6:mx===g?(b-r)/d+2:(r-g)/d+4;return (x*60+360)%360;};
const pz=layers.find(l=>l.id==='h_pg_zeit');
for(const c of JSON.stringify(pz.paint['line-color']).match(/#[0-9a-fA-F]{6}/g)){const h=hue(c);if(h!=null&&(h<25||h>335))fail('Prüfgebiet-Farbe ist rot: '+c);}
/* Schrift: keine externen Schriftdienste (DSGVO) */
const html=fs.readFileSync(WEB+'index.html','utf8'), css=fs.readFileSync(WEB+'style.css','utf8');
if(/fonts\.(googleapis|gstatic)\.com/.test(html+css)) fail('Google Fonts wird geladen, bitte System-Schrift nutzen');
/* Dunkelmodus: keine harten Hintergrund-/Textfarben außerhalb von :root */
const body=css.replace(/^:root[^\n]*\n/gm,'');
for(const m of body.matchAll(/(?:^|[;{])\s*(background|color|border(?:-color)?)\s*:\s*([^;}]*#[0-9a-fA-F]{3,6}[^;}]*)/g)){
  if(/#fff\b|#ffffff\b/i.test(m[2])&&/::?before|\.sw|\.switch/.test(body.slice(Math.max(0,m.index-120),m.index)))continue; /* weißer Schalter-Knopf */
  fail(`harte Farbe in style.css: ${m[1]}:${m[2]}`);
}
/* Themen: jede Gruppe bekannt oder „Weitere“ */
const W=eval(fs.readFileSync(WEB+'app.js','utf8').match(/const W = (\[[\s\S]*?\n\]);/)[1]);
const G=new Set(['vorfahrt','strasse','fuss','tram','schnell','aktuell','weitere']);
const unbekannt=W.filter(w=>!G.has(w.g)).map(w=>w.id);
if(unbekannt.length) console.log('Hinweis: Themen ohne bekannte Gruppe landen in „Weitere“:',unbekannt.join(', '));
/* Verkehrszeichen-Symbole ab Zoom 14, herausgezoomt Punkte */
const SIGNCATS={stop:'z206',kinderschild:'z136',bue:'z201',minikreisel:'z215',gruenpfeil:'z720',zebra:'z350',rvl:'z102',kreisel:'z215',spiel:'z3251',spielf:'z3251',vorfahrt:'z306'};
for(const [k,ic] of Object.entries(SIGNCATS)){
  const sym=layers.find(l=>l.id==='h_'+k+'_sym');
  if(!sym||sym.type!=='symbol'){fail('Symbol-Ebene fehlt: h_'+k+'_sym');continue;}
  if(!(sym.minzoom>=13&&sym.minzoom<=15))fail('Symbol-Ebene '+sym.id+' soll ab Zoom ~14 erscheinen');
  if(!JSON.stringify(sym.layout['icon-image']).includes(ic))fail('falsches Zeichen für '+k+': erwartet '+ic);
  const pt=layers.find(l=>l.id==='h_'+k+'_pt');
  if(pt&&pt.maxzoom!==sym.minzoom)fail('Punkte '+pt.id+' sollen ab Zoom '+sym.minzoom+' den Symbolen weichen');
  if(!images.has(ic))fail('Bild nicht registriert: '+ic);
}
if(/icons\/|\.svg['"]/.test(fs.readFileSync(WEB+'app.js','utf8')))fail('Symbole sollen nicht als externe Datei geladen werden');
/* Farben: Kontrast ≥ 3:1 auf hellem und dunklem Kartengrund, Rot nur für Stopp und Unfälle */
const src=fs.readFileSync(WEB+'app.js','utf8');
const C=eval('('+src.match(/const C = (\{[\s\S]*?\n\});/)[1]+')');
const lum=h=>{const f=c=>c<=.03928?c/12.92:((c+.055)/1.055)**2.4;const [r,g,b]=[1,3,5].map(i=>f(parseInt(h.slice(i,i+2),16)/255));return .2126*r+.7152*g+.0722*b;};
const cr=(a,b)=>{const [x,y]=[lum(a),lum(b)].sort((p,q)=>p-q);return (y+.05)/(x+.05);};
const BG=[['hellem','#f3f2ee'],['dunklem','#0f1714']];
const NOCHECK=new Set(['t30zone','zeit','pgstart','grenze']); /* Fläche bzw. eigene Prüfgebiet-Skala */
const ROT=new Set(['stop','unfall','uschwer','beleg','fsunfall','tuev']);
const cols=[...Object.entries(C).map(([k,v])=>[k,v.c]),...W.map(w=>[w.id,w.c])];
for(const [k,c] of cols){
  if(NOCHECK.has(k))continue;
  for(const [n,bg] of BG){const r=cr(c,bg);if(r<3)fail(`Farbe ${k} ${c}: Kontrast ${r.toFixed(2)} auf ${n} Grund (< 3)`);}
  const h=hue(c);if(h!=null&&(h<15||h>345)&&!ROT.has(k))fail(`Rot ist für Stopp und Unfälle reserviert: ${k} ${c}`);
}
/* Gruppen: Themen einer Gruppe in verwandten Farbtönen (Abstand ≤ 45°) */
const gh={};for(const w of W){if(['stop','dichte','tempo'].includes(w.id))continue;(gh[w.g]=gh[w.g]||[]).push([w.id,hue(w.c)]);}
const hd=(a,b)=>Math.min(Math.abs(a-b),360-Math.abs(a-b));
for(const [g,l] of Object.entries(gh))for(const [i,a] of l)for(const [j,b] of l)if(hd(a,b)>45&&!(g==='aktuell'&&(i==='bau'||j==='bau')))fail(`Gruppe ${g}: ${i} und ${j} liegen farblich zu weit auseinander`);
/* Runde 3: Haltestellen nach Takt, Tempo-Herkunft, Standort-Knopf, Prüfgebiet im Dunkelmodus sichtbar */
if(!JSON.stringify(layers.find(l=>l.id==='h_bus_pt').paint['circle-radius']).includes('tph'))fail('Bushaltestellen-Punkt soll nach Takt (tph) gewichtet sein');
if(!/Schild gesehen/.test(src)||!/vs/.test(src))fail('Tempo aus Schild (vs:1) soll im Popup als „Schild gesehen“ erscheinen');
if(!/GeolocateControl/.test(src))fail('Standort-Knopf fehlt');
const PGD=eval(src.match(/const PGC_D = (\[[^\]]*\])/)[1]);
for(const c of PGD){const r=cr(c,'#0f1714');if(r<3)fail(`Prüfgebiet-Farbe ${c} im Dunkelmodus zu dunkel (${r.toFixed(2)})`);const h=hue(c);if(h!=null&&(h<25||h>335))fail('Prüfgebiet-Farbe ist rot: '+c);}
if(/BELEG = \[[^\]]*'(Nicht belegt|Belegt)'/.test(src))fail('Startpunkt-Etiketten ohne Daten-Jargon („Belegt“)');
/* Runde 4: Vorfahrt-Schilder ausgeblendet, Tempo-Legende und -Auswahl, Baustellen live mit Rückfall */
for (const k of ['vfa','vfs']) {
  if (W.some(w=>w.k.includes(k))) fail(`Kategorie ${k} soll in keinem Thema (Chips, „Alle Themen“) vorkommen`);
  if (layers.some(l=>l.id.startsWith('h_'+k+'_'))) fail(`Kartenebene für ${k} soll es nicht mehr geben`);
}
if (/data-w="[^"]*"[^>]*>[^<]*<span class="dot"><\/span>Vorfahrt gewähren/.test(chips)) fail('„Vorfahrt gewähren“ als Chip');
if (!/HIDDEN = new Set\(\[[^\]]*'vfa'/.test(src)) fail('vfa soll auch in Suche und Vorige/Nächste ausgeblendet sein (HIDDEN)');
const spButtons=(els.speeds.innerHTML.match(/data-sp="[^"]+"/g)||[]).map(x=>x.slice(9,-1));
if (spButtons.join()!=='all,20,30,50,60') fail('Tempo-Auswahl soll „Alle · ≤ 20 · 30 · 40–50 · ≥ 60“ sein, ist: '+spButtons.join());
if (!/aria-pressed="true"/.test(els.speeds.innerHTML)) fail('Tempo-Auswahl ohne gewählte Stufe');
const leg=els.spleg.innerHTML;
if ((leg.match(/<li/g)||[]).length<6) fail('Tempo-Legende unvollständig (4 Stufen, unbekannt, Tempo-30-Zone)');
if (!/ohne Schild 50/.test(leg)) fail('Tempo-Legende: Hinweis „innerorts gilt ohne Schild 50“ fehlt');
if (!/Tempo-30-Zone/.test(leg)) fail('Tempo-Legende: Tempo-30-Zone fehlt');
const sp=layers.find(l=>l.id==='speed');
if (!sp || JSON.stringify(sp.filter)!=='["all"]') fail('Tempo startet mit „Alle“');
const SPD=eval(src.match(/const SPD = (\[[\s\S]*?\n\]);/)[1]);
for (const x of SPD){ if(!JSON.stringify(sp.paint['line-color']).includes(x.c[0])) fail('Tempo-Farbe fehlt auf der Karte: '+x.l);
  const r=cr(x.c[1],'#0f1714'); if(r<3) fail(`Tempo ${x.l} im Dunkelmodus zu dunkel (${r.toFixed(2)})`);}
for (let i=0;i<SPD.length;i++) for (let j=i+1;j<SPD.length;j++) if (hd(hue(SPD[i].c[0]),hue(SPD[j].c[0]))<30) fail(`Tempo ${SPD[i].l} und ${SPD[j].l} farblich zu ähnlich`);
const {expression:ex}=await import('@maplibre/maplibre-gl-style-spec');
const band=ex.createExpression(eval(src.match(/const SPD_BAND = (\[.*\]);/)[1])).value;
for (const [v,want] of [[5,'20'],[10,'20'],[20,'20'],[30,'30'],[40,'50'],[50,'50'],[60,'60'],[100,'60'],[null,'0']]) {
  const got=band.evaluate({zoom:14},{properties:v==null?{}:{v}}); if(got!==want) fail(`Tempo ${v} landet in Stufe ${got}, erwartet ${want}`);
}
const t30=layers.find(l=>l.id==='h_t30zone'); if(!(t30.paint['fill-opacity']<=.1)) fail('Tempo-30-Zonen-Fläche soll die Tempo-Farben nicht übertönen (Deckkraft ≤ 0,1)');
/* Baustellen live: beide Quellen, Zeitlimit, Rückfall auf gespeicherte Daten, Stand im Blatt */
if (!/geoportal\.muenchen\.de\/geoserver\/mor_wfs[^'"]*baustellen_opendata/.test(src)) fail('Live-Abruf Stadt-Baustellen (WFS) fehlt');
if (!/verkehr\.autobahn\.de\/o\/autobahn\/\$\{a\}\/services\/roadworks/.test(src)) fail('Live-Abruf Autobahn-Baustellen fehlt');
if (!/BAU_TIMEOUT = [3-8]\d{3}\b/.test(src)||!/AbortController/.test(src)) fail('Live-Abruf ohne Zeitlimit');
if (!/\.catch\(\(\) => null\)/.test(src)||!/\(gespeichert\)/.test(src)) fail('Rückfall auf gespeicherte Baustellen fehlt');
if (!/, live/.test(src)) fail('Stand „live“ im Blatt fehlt');
if (/id="bday"/.test(html)) fail('Datumswahl für Baustellen passt nicht zu „heute live“');
const pad=n=>String(n).padStart(2,'0');
const deDay=eval('('+src.match(/function deDay[\s\S]*?\n\}/)[0]+')');
for (const [t,want] of [['17.12.2026 23:59','2026-12-17'],['18.12.26','2026-12-18'],['1.5.2026','2026-05-01'],['Beginn vor mehr als einem Jahr',null]]) if(deDay(t)!==want) fail(`Datum ${t} → ${deDay(t)}, erwartet ${want}`);
/* Stoppschild-Hinweis ehrlich */
if (!/es gibt mehr/.test(html)) fail('Stoppschilder: Hinweis „es gibt mehr“ fehlt');
if (!/fast an jeder Ecke rechts vor links/.test(html)) fail('Rechts vor links: Hinweis für Wohnviertel fehlt');
/* Sprint 6: schneller Start (#3) und offline (PWA) */
if (FETCHED.some(u=>/hazards\.json/.test(u))||/hazards\.json'/.test(src)) fail('hazards.json gibt es nicht mehr: Gefahrstellen je Thema aus data/hz/<kategorie>.json laden');
const hzStart=FETCHED.filter(u=>u.startsWith('data/hz/'));
if (hzStart.join()!=='data/hz/rvl.json') fail('Start soll nur die Gefahrstellen des Start-Themas laden, lädt: '+hzStart.join());
if (FETCHED.includes('data/roads_wohn.json')) fail('Wohnstraßen (roads_wohn.json) erst bei Bedarf laden, nicht beim Start');
if (FETCHED.includes('data/suche.json')) fail('Suchindex erst beim Tippen laden');
if (!/fonts\/glyphs\.json/.test(src)||!fs.existsSync(WEB+'fonts/glyphs.json')) fail('Schrift: fonts/glyphs.json wird für die Vorschau gebraucht (keine .pbf)');
if (!/<link rel="manifest" href="manifest\.webmanifest">/.test(html)) fail('Manifest nicht verlinkt');
const man=JSON.parse(fs.readFileSync(WEB+'manifest.webmanifest','utf8'));
for (const k of ['start_url','scope','id']) if (man[k]!=='./') fail(`Manifest ${k} soll relativ „./“ sein (GitHub Pages /gefahrstellen-muenchen/)`);
for (const [sz,pur] of [['192x192','any'],['512x512','any'],['512x512','maskable']]) { const i=man.icons.find(x=>x.sizes===sz&&x.purpose===pur); if(!i||i.src.startsWith('/')||!fs.existsSync(WEB+i.src)) fail(`Icon ${sz} ${pur} fehlt oder hat absoluten Pfad`); }
const sw=fs.readFileSync(WEB+'sw.js','utf8');
if (!/serviceWorker\.register\('sw\.js'\)/.test(src)) fail('Service Worker nicht (relativ) angemeldet');
if (/['"]\/[a-z]/.test(sw.replace(/\/\*[\s\S]*?\*\//g,''))) fail('Service Worker: nur relative Pfade');
if (!/startsWith\(SCOPE\)/.test(sw)) fail('Service Worker darf fremde Server (Live-Baustellen) nicht speichern');
for (const f of eval(sw.match(/const SHELL = (\[[\s\S]*?\]);/)[1])) if (f!=='./'&&!fs.existsSync(WEB+f)) fail('Service Worker: Datei der App-Hülle fehlt: '+f);
console.log('UX-Prüfungen:',process.exitCode?'FEHLER':'ok',`(${nChips} Chips, ${nOn} an)`);
/* Release: Namensnennung (Lizenzpflichten), Quellen-Seite, Datenschutz, Impressum */
{
  const attr = (src.match(/customAttribution: '([^']*)'/) || [])[1] || '';
  if (!/openstreetmap\.org\/copyright/.test(attr)) fail('Karten-Attribution: Link auf openstreetmap.org/copyright fehlt (ODbL)');
  for (const t of ['Overture', 'Mapillary', 'München', 'Unfallatlas', 'MVV', 'info.html']) if (!attr.includes(t)) fail('Karten-Attribution ohne ' + t);
  if (!/href="info\.html"/.test(html)) fail('Info-Dialog verlinkt nicht auf info.html');
  const info = fs.readFileSync(WEB + 'info.html', 'utf8');
  const PFLICHT = [
    ['OpenStreetMap-Mitwirkende', 'ODbL'], ['Overture Maps Foundation', 'CDLA-Permissive 2.0'], ['Foursquare Labs', 'Apache 2.0'],
    ['© Mapillary', 'CC BY-SA 4.0'], ['Landeshauptstadt München', 'dl-de/by-2-0'], ['Unfallatlas', 'dl-de/by-2-0'],
    ['Destatis', 'dl-de/by-2-0'], ['Münchner Verkehrs- und Tarifverbund', 'CC BY 4.0'], ['Autobahn GmbH', ''], ['OpenHolidays', 'ODbL'],
    ['MapLibre', 'BSD 3-Clause'], ['Noto Sans', 'Open Font License']
  ];
  for (const [wer, lz] of PFLICHT) {
    const i = info.indexOf(wer);
    if (i < 0) { fail('info.html: Quelle fehlt: ' + wer); continue; }
    const li = info.slice(info.lastIndexOf('<li', i), info.indexOf('</li>', i));
    if (lz && !li.includes(lz) && !(lz === 'dl-de/by-2-0' && li.includes('govdata.de/dl-de/by-2-0'))) fail(`info.html: Lizenz ${lz} bei ${wer} fehlt`);
  }
  for (const id of ['hinweis', 'quellen', 'datenschutz', 'impressum']) if (!info.includes(`id="${id}"`)) fail('info.html: Abschnitt fehlt: ' + id);
  if (!/Kein Ersatz für die Fahrschule/.test(info) || !/ohne Gewähr/.test(info) || !/geschätzt/.test(info)) fail('info.html: Haftungshinweis unvollständig');
  for (const h of ['geoportal.muenchen.de', 'verkehr.autobahn.de', 'GitHub', 'localStorage']) if (!info.includes(h)) fail('Datenschutz: ' + h + ' nicht erwähnt');
  if (/<script\b|<link\b[^>]*stylesheet|@import|fonts\.(googleapis|gstatic)/i.test(info)) fail('info.html soll nichts nachladen (keine Skripte, Fremd-CSS, Schriften)');
  const ph = (info.match(/\[(NAME|ADRESSE|E-MAIL)\]/g) || []).length;
  if (ph) console.log(`Hinweis: info.html enthält noch ${ph} Platzhalter [NAME]/[ADRESSE]/[E-MAIL]; vor dem Release nach main ausfüllen (docs/RELEASE.md).`);
  for (const [f, t] of [['fonts/OFL.txt', 'SIL OPEN FONT LICENSE Version 1.1'], ['vendor/LICENSE-maplibre-gl.txt', 'MapLibre contributors']])
    if (!fs.existsSync(WEB + f) || !fs.readFileSync(WEB + f, 'utf8').includes(t)) fail('Lizenztext fehlt: web/' + f);
  if (!/setTimeout\(\(\) => \{ at\.classList\.remove\('maplibregl-compact-show'\)[^\n]*, 5000\)/.test(src)) fail('Attribution darf erst nach 5 s oder Kartenbewegung einklappen (OSMF-Attribution-Guidelines)');
  console.log('Release-Prüfungen:', process.exitCode ? 'FEHLER' : 'ok');
}
