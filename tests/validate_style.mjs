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
globalThis.fetch=async u=>{const b=fs.readFileSync(WEB+u);let done=false;return{ok:true,body:{getReader:()=>({read:async()=>done?{done:true}:(done=true,{done:false,value:b})})}}};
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
const SIGNCATS={stop:'z206',vfa:'z205',vfs:'z306',kinderschild:'z136',bue:'z201',minikreisel:'z215',gruenpfeil:'z720',zebra:'z350',rvl:'z102',kreisel:'z215',spiel:'z3251',spielf:'z3251',vorfahrt:'z306'};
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
console.log('UX-Prüfungen:',process.exitCode?'FEHLER':'ok',`(${nChips} Chips, ${nOn} an)`);
