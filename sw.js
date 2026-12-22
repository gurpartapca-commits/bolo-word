/* Bolo Punjabi — lets the web page and its dictionary open without internet.
   Network first: when online you always get the newest version straight from the site;
   the saved copy is used only when the network can't be reached. */
const CACHE = 'bolo-offline-1';
const CORE = ['./', 'index.html', 'gurmukhi-rules.js', 'grammar.js', 'mahan-kosh-words.js', 'punjabi-common-words.js', 'literary-words.js', 'classical-words.js', 'gender-words.js'];
// Word add-in pages are left alone: Office loads them its own way.
const SKIP = /\/(taskpane|listen|commands)\.html$|\/manifest\.xml$|\/sw\.js$/;

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE)).catch(() => {}).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k.startsWith('bolo-offline-') && k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin || SKIP.test(url.pathname)) return;
  e.respondWith((async () => {
    try {
      const res = await fetch(req, { cache: 'no-store' });
      if (res.ok) {
        const copy = res.clone();
        const key = new Request(url.origin + url.pathname);   // one saved copy per file, whatever its ?v=
        caches.open(CACHE).then((c) => c.put(key, copy)).catch(() => {});
      }
      return res;
    } catch (err) {
      const c = await caches.open(CACHE);
      const hit = await c.match(url.origin + url.pathname) ||
        (req.mode === 'navigate' ? await c.match(new URL('index.html', self.registration.scope).href) || await c.match(self.registration.scope) : null);
      if (hit) return hit;
      throw err;
    }
  })());
});
