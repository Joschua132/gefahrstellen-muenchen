/* Service Worker „Gefahrstellen München“: offline nutzbar, ohne alte Daten als neu auszugeben.
   - App-Hülle (HTML, app.js, style.css): erst Netz (höchstens 3 s), sonst gespeicherte Fassung.
   - Bibliothek, Schrift, Icons, Daten (data/…): sofort aus dem Speicher, im Hintergrund erneuern
     (stale-while-revalidate). Gespeichert wird nur, was die App wirklich geladen hat.
   - Fremde Server (Live-Baustellen der Stadt und der Autobahn GmbH) laufen nie über den Speicher:
     „live“ in der App heißt immer „gerade abgerufen“. Fällt der Abruf aus, zeigt die App „gespeichert“ mit Datum.
   Alle Pfade relativ zum Ort dieser Datei (GitHub Pages: /gefahrstellen-muenchen/). */
const VERSION = 'gfm-s8-1';  /* erhöhen, wenn sich das Datenformat ändert: alte Speicher werden dann gelöscht */
const SHELL = ['./', 'index.html', 'config.js', 'app.js', 'style.css', 'vendor/maplibre-gl.js', 'vendor/maplibre-gl.css',
  'fonts/glyphs.json', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png',
  'info.html', 'fonts/OFL.txt', 'vendor/LICENSE-maplibre-gl.txt'];
const SCOPE = new URL('./', self.location).href;
/* Speicher je Ort getrennt: Test-Version (/staging/) und echte App teilen sich die Domain */
const CACHE = VERSION + '|' + SCOPE;
const FRESH = /^(index\.html|app\.js|style\.css|config\.js|)$/;  /* App-Hülle: zuerst Netz */

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('gfm-') && k !== CACHE && (!k.includes('|') || k.endsWith('|' + SCOPE))).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

/* Nur ganze Antworten speichern (keine Fehler, keine Teilantworten) */
const put = (req, res) => { if (res && res.ok && res.status === 200) { const c = res.clone(); caches.open(CACHE).then(x => x.put(req, c)); } return res; };

async function networkFirst(req) {
  const net = fetch(req).then(r => put(req, r));
  net.catch(() => {});  /* Fehler behandelt unten (Speicher) */
  const timeout = new Promise(r => setTimeout(r, 3000));
  try {
    const r = await Promise.race([net, timeout]);
    if (r) return r;
  } catch (e) { /* offline: weiter mit dem Speicher */ }
  const hit = await caches.match(req, {ignoreSearch: true}) || (req.mode === 'navigate' && await caches.match('index.html'));
  return hit || net;
}
async function staleWhileRevalidate(e, req) {
  const hit = await caches.match(req);
  const net = fetch(req).then(r => put(req, r));
  if (hit) { e.waitUntil(net.catch(() => {})); return hit; }
  return net;
}

/* Die Seite meldet Daten, die sie vor dem Start des Service Workers geladen hat (erster Besuch): nachträglich speichern */
self.addEventListener('message', e => {
  const urls = (e.data && e.data.cache || []).filter(u => typeof u === 'string' && u.startsWith(SCOPE));
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(urls.map(u => c.match(u).then(hit => hit || fetch(u).then(r => put(u, r)).catch(() => {}))))));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || !req.url.startsWith(SCOPE)) return;  /* fremde Server und Live-Daten: nie aus dem Speicher */
  const path = req.url.slice(SCOPE.length).split(/[?#]/)[0];
  if (path.startsWith('staging/')) return;  /* Test-Version hat ihren eigenen Service Worker */
  if (req.mode === 'navigate' || FRESH.test(path)) e.respondWith(networkFirst(req));
  else e.respondWith(staleWhileRevalidate(e, req));
});
