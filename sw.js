const V = 'fk-v8', FILES = ['./', 'index.html', 'data.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n !== V).map(n => caches.delete(n)))).then(() => self.clients.claim())); });
// Network first, so a new version shows up straight away; the saved copy is only used when you are offline.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(r => {
    if (r.ok && e.request.url.startsWith(self.location.origin)) { const c = r.clone(); caches.open(V).then(k => k.put(e.request, c)); }
    return r;
  }).catch(() => caches.match(e.request).then(h => h || caches.match('./'))));
});
