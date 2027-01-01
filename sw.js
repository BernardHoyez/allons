const CACHE_NAME = 'allons-cache-v2';
const ASSETS = ['./', './index.html', './coords.js', './leaflet.js', './leaflet.css', './manifest.webmanifest', './icon-192.png', './icon-512.png'];

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(ASSETS.map(u => new Request(u, { cache: 'reload' })))));
});

self.addEventListener('activate', e => {
  e.waitUntil(Promise.all([
    self.clients.claim(),
    // Ne purge que les caches d'allons : l'origine github.io est partagée entre vos PWA
    caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('allons-') && k !== CACHE_NAME).map(k => caches.delete(k))))
  ]));
});

// Réseau d'abord pour l'application, cache en secours hors connexion
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  // Le texte partagé (paramètres d'URL) n'est jamais mis en cache
  const cle = url.origin + url.pathname;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    try {
      const r = await fetch(e.request, { cache: 'no-cache' });
      if (r.ok) await cache.put(cle, r.clone());
      return r;
    } catch (err) {
      return (await cache.match(cle)) || (e.request.mode === 'navigate' ? cache.match('./index.html') : Response.error());
    }
  })());
});
