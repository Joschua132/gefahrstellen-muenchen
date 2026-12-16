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
globalThis.maplibregl={addProtocol(){},NavigationControl:class{},Map:class{constructor(o){style=o.style}addControl(){}on(e,f){handlers[e]=f}addSource(i,s){sources[i]={type:s.type,data:{type:'FeatureCollection',features:[]}}}addLayer(l){layers.push(l)}getLayer(i){return layers.find(l=>l.id===i)||style.layers.find(l=>l.id===i)}moveLayer(i,b){if(!this.getLayer(i)||!this.getLayer(b))throw new Error('moveLayer '+i)}setLayoutProperty(i,k,v){const l=this.getLayer(i);if(!l)throw new Error('no layer '+i);(l.layout=l.layout||{})[k]=v}setPaintProperty(i,k,v){const l=this.getLayer(i);if(!l)throw new Error('no layer '+i);(l.paint=l.paint||{})[k]=v}setFilter(i,f){const l=this.getLayer(i);if(!l)throw new Error('no layer '+i);l.filter=f}getBounds(){return{contains:()=>true}}fitBounds(){}flyTo(){}easeTo(){}setMaxBounds(){}once(){}getSource(i){return{setData(d){sources[i].data=d}}}getStyle(){return{layers}}getContainer(){return{clientHeight:800}}project(){return{x:0,y:0}}}};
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
console.log('UX-Prüfungen:',process.exitCode?'FEHLER':'ok',`(${nChips} Chips, ${nOn} an)`);
