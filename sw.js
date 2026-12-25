/* TypeVerse — sw.js
   Offline support: precaches the whole app shell on install, serves it
   cache-first, and caches Google Fonts at runtime so the app works with no
   network at all. Bump CACHE_VERSION whenever a precached file changes. */

const CACHE_VERSION = 'v1';
const CACHE = `typeverse-shell-${CACHE_VERSION}`;
const FONT_CACHE = 'typeverse-fonts-v1';

const FONT_ORIGINS = ['https://fonts.googleapis.com', 'https://fonts.gstatic.com'];

const SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './css/reset.css',
  './css/variables.css',
  './css/layout.css',
  './css/components.css',
  './css/themes.css',
  './css/animations.css',
  './css/typing.css',
  './css/tips.css',
  './js/app.js',
  './js/engine.js',
  './js/content.js',
  './js/stats.js',
  './js/timer.js',
  './js/chart.js',
  './js/heatmap.js',
  './js/leaderboard.js',
  './js/history.js',
  './js/sound.js',
  './js/tips.js',
  './Assets/Favicon/favicon.svg',
  './Assets/Icon/icon-192.png',
  './Assets/Icon/icon-512.png',
  './Assets/Icon/icon-maskable-512.png',
  './Assets/Icon/apple-touch-icon.png',
  './Assets/Banner/TypeVerse_Banner.png',
];

/* ---------- install: precache the app shell ---------- */
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => cache.addAll(SHELL))
      .then(() => self.skipWaiting())
  );
});

/* ---------- activate: drop old shell caches ---------- */
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys
          .filter((key) => key.startsWith('typeverse-shell-') && key !== CACHE)
          .map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

/* ---------- fetch: cache-first, network as the fallback ---------- */
self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);

  // Google Fonts: serve from cache at once, refresh in the background.
  if (FONT_ORIGINS.includes(url.origin)) {
    event.respondWith(staleWhileRevalidate(req, FONT_CACHE));
    return;
  }

  // Everything else: same-origin app assets only.
  if (url.origin !== self.location.origin) return;

  if (req.mode === 'navigate') {
    event.respondWith(
      caches.match('./index.html')
        .then((cached) => cached || fetch(req))
    );
    return;
  }

  event.respondWith(
    caches.match(req).then((cached) => {
      if (cached) return cached;
      return fetch(req).then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((cache) => cache.put(req, copy));
        }
        return res;
      });
    })
  );
});

async function staleWhileRevalidate(req, cacheName) {
  const cache = await caches.open(cacheName);
  const cached = await cache.match(req);
  const network = fetch(req)
    .then((res) => {
      if (res && (res.ok || res.type === 'opaque')) cache.put(req, res.clone());
      return res;
    })
    .catch(() => cached);
  return cached || network;
}

/* ---------- optional manual update from the page ---------- */
self.addEventListener('message', (event) => {
  if (event.data === 'SKIP_WAITING') self.skipWaiting();
});
