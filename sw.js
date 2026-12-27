// Garde l'application et les sons sur le téléphone pour un usage hors ligne.
const SHELL = 'app-3', SONS = 'sons-1';
const FILES = ['./', 'index.html', 'style.css', 'app.js', 'font.woff2', 'manifest.webmanifest', 'icons/icon-180.png', 'icons/icon-192.png'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(SHELL).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))); });
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k !== SHELL && k !== SONS) await caches.delete(k);
  const c = await caches.open(SONS), old = (await c.keys()).filter(r => r.url.endsWith('/tonnerre.mp3'));   // remplacé par coups.mp3
  await Promise.all(old.map(r => c.delete(r)));
  await self.clients.claim();
})()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  if (u.pathname.includes('/sounds/')) return e.respondWith(caches.match(u.pathname).then(r => r || fetch(e.request)));
  // L'app s'ouvre tout de suite depuis le cache, puis se met à jour pour la fois suivante.
  e.respondWith((async () => {
    const c = await caches.open(SHELL), hit = await c.match(e.request, { ignoreSearch: true });
    const net = fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; });
    if (hit) { e.waitUntil(net.catch(() => {})); return hit; }
    return net;
  })());
});
