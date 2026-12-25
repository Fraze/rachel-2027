const CACHE_NAME = 'im-loved-2027-v10';

// The app itself. If any of these fail to cache, the install fails and the browser
// tries again on the next visit, instead of leaving a half-working offline copy.
const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest'
];

// Pictures and icons: cached one by one, so a single miss never blocks the rest.
const EXTRA_ASSETS = [
  './favicon.ico',
  './assets/favicon-32.png',
  './assets/apple-touch-icon.png',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './assets/icon-512-maskable.png',
  './assets/hero-rachel-amber.jpg',
  './assets/teddy-main.jpg',
  './assets/teddy-sewing.jpg',
  './assets/oxy-onsen-spa.jpg',
  './assets/amber-herbal-tea.jpg',
  './assets/squid-anime-night.jpg',
  './assets/long-dog-chef.jpg',
  './assets/caterpillar-family.jpg'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async cache => {
      await cache.addAll(CORE_ASSETS);
      await Promise.all(EXTRA_ASSETS.map(url => cache.add(url).catch(() => {})));
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  if (req.mode === 'navigate' || url.pathname.endsWith('/') || url.pathname.endsWith('.html')) {
    event.respondWith(
      fetch(req)
        .then(res => {
          const copy = res.clone();
          caches.open(CACHE_NAME).then(c => c.put(req, copy));
          return res;
        })
        .catch(() => caches.match(req).then(m => m || caches.match('./index.html')))
    );
    return;
  }

  event.respondWith(
    caches.match(req).then(cached => {
      if (cached) return cached;
      return fetch(req).then(res => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then(c => c.put(req, copy));
        }
        return res;
      });
    })
  );
});
