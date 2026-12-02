// NEXORA - Service Worker (sw.js) - Offline Support
// Cache version badalne par purana cache apne aap saaf ho jayega
const CACHE = 'nexora-v3';
const FILES = [
  './',
  './index.html',
  './privacy-policy.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png'
];

// Install: sabhi files cache karo (koi file missing ho to bhi install na ruke)
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE)
      .then((c) => Promise.all(FILES.map((f) => c.add(f).catch(() => null))))
      .then(() => self.skipWaiting())
  );
});

// Activate: purane cache delete karo
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.map((k) => (k !== CACHE ? caches.delete(k) : null))))
      .then(() => self.clients.claim())
  );
});

// Fetch: pehle cache, na mile to network; offline ho to index.html dikhao
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request).then((r) =>
      r || fetch(e.request).catch(() => caches.match('./index.html'))
    )
  );
});
