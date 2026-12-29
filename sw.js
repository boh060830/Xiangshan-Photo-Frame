const CACHE_NAME = 'xiangshan-ar-v3';

const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './map.png',
  './xiang_2.png',
  './xiang%20logo_2.png',
  './xiang%20logo_3.png',
  './xiang%20logo_4.png',
  './xiang%20logo_5.png',
  './frame_2.png',
  './frame_2_1.png',
  './frame_3.png',
  './frame_3_1.png',
  './frame_4.png',
  './frame_4_1.png',
  './frame5-0.png',
  './frame5_1-0.png',
  './frame5.png',
  './frame5_1.png',
  './cupid.png',
  './wally.png',
  './xiang2.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.allSettled(
        CORE_ASSETS.map((url) => cache.add(url).catch(() => null))
      )
    )
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const isHtml = req.mode === 'navigate' || (req.headers.get('accept') || '').includes('text/html');
  if (isHtml) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.status === 200) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
          }
          return res;
        })
        .catch(() => caches.match(req).then((c) => c || caches.match('./index.html')))
    );
    return;
  }

  event.respondWith(
    caches.match(req).then((cached) => {
      if (cached) return cached;
      return fetch(req)
        .then((res) => {
          if (res && res.status === 200) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
          }
          return res;
        })
        .catch(() => caches.match('./index.html'));
    })
  );
});
