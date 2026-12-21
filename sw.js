/* Optional service worker for Uke Buddies: makes the app work offline after the first visit.
   It only ever caches this app's own files and the four library files from cdn.jsdelivr.net.
   If you change a library version in index.html (Libs.URLS), change it here too. */
const CACHE = 'uke-buddies-v1';
const LIBS = [
  'https://cdn.jsdelivr.net/npm/meyda@5.6.3/dist/web/meyda.min.js',
  'https://cdn.jsdelivr.net/npm/tone@15.1.22/build/Tone.js',
  'https://cdn.jsdelivr.net/npm/svguitar@2.11.1/dist/svguitar.umd.js',
  'https://cdn.jsdelivr.net/npm/pitchy@4.1.0/+esm'
];
self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    await Promise.allSettled(['./', './index.html', ...LIBS].map(u => c.add(u)));   // one failure must not block install
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== CACHE) await caches.delete(k);
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const ours = url.origin === self.location.origin, lib = LIBS.includes(req.url);
  if (!ours && !lib) return;                                   // never touch anything else
  if (lib) { e.respondWith(caches.match(req.url).then(r => r || fetch(req).then(res => { const cp = res.clone(); caches.open(CACHE).then(c => c.put(req.url, cp)); return res; }))); return; }
  // own files: network first (so updates arrive), cache as fallback when offline
  e.respondWith(fetch(req).then(res => { const cp = res.clone(); caches.open(CACHE).then(c => c.put(req, cp)); return res; }).catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || caches.match('./index.html'))));
});
