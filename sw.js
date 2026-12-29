const CACHE_NAME = 'iraq-memory-v2';
const BASE = '/iraq-memory/';
const CORE = [BASE, BASE + 'index.html', BASE + 'iraq-mark.svg', BASE + 'manifest.webmanifest'];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  const url = new URL(request.url);
  if (request.mode === 'navigate' || url.pathname === BASE || url.pathname === BASE + 'index.html') {
    event.respondWith(fetch(request).then(response => {
      if (response.ok) caches.open(CACHE_NAME).then(cache => cache.put(BASE + 'index.html', response.clone()));
      return response;
    }).catch(() => caches.match(BASE + 'index.html')));
    return;
  }
  if (!url.pathname.startsWith(BASE)) return;
  event.respondWith(fetch(request).then(response => {
    if (response.ok) caches.open(CACHE_NAME).then(cache => cache.put(request, response.clone()));
    return response;
  }).catch(() => caches.match(request).then(cached => cached || caches.match(BASE + 'index.html'))));
});
