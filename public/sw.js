// basic offline cache for core assets
const CACHE = 'spider-highway-v1';
const CORE = [
  '/',
  '/index.html',
  '/manifest.webmanifest',
  '/logo.jpg'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then(r => r || fetch(e.request))
  );
});
