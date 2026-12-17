const APP_VERSION = '10.7.1';
const CACHE_NAME = 'growlab-v10-cache-13';
const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './css/tailwind.min.css',
  './css/app.css',
  './js/data/media-map.js',
  './js/data/exercises.js',
  './js/data/stretches.js',
  './js/engine/icons-anatomy.js',
  './js/engine/media-player.js',
  './js/engine/analytics.js',
  './js/engine/sync.js',
  './js/ui/modals.js',
  './js/ui/tabs.js',
  './js/pwa-update.js',
  './assets/custom/wall_angel_0.webp',
  './assets/custom/wall_angel_1.webp',
  './assets/custom/open_book_0.webp',
  './assets/custom/open_book_1.webp',
  './assets/custom/v_squat_0.webp',
  './assets/custom/v_squat_1.webp',
  './assets/custom/belt_squat_0.webp',
  './assets/custom/belt_squat_1.webp',
  './assets/custom/plank_shoulder_tap_0.webp',
  './assets/custom/plank_shoulder_tap_1.webp',
  './assets/custom/heel_goblet_squat_0.webp',
  './assets/custom/heel_goblet_squat_1.webp',
  './assets/custom/shadow_boxing_0.webp',
  './assets/custom/shadow_boxing_1.webp',
  './assets/custom/band_bicep_0.webp',
  './assets/custom/band_bicep_1.webp',
  './assets/custom/sleeper_stretch.webp',
  './assets/custom/breaststroke.webp',
  './assets/custom/freestyle.webp',
  './assets/custom/seated_hamstring.webp',
  './assets/custom/standing_quad.webp',
  './assets/custom/soleus_calf.webp',
  './assets/custom/door_chest.webp',
  './assets/custom/neck_chest_open.webp',
  './assets/custom/overhead_tricep.webp',
  './assets/custom/wall_bicep.webp',
  './assets/custom/wrist_flexor.webp',
  './assets/custom/wrist_extensor.webp',
  './assets/custom/world_greatest_0.webp',
  './assets/custom/world_greatest_1.webp',
  './assets/custom/block_fish.webp',
  './assets/custom/block_bridge.webp',
  './assets/custom/block_pigeon.webp',
  './assets/custom/block_hamstring.webp',
  './assets/custom/block_squeeze_bridge.webp',
  './assets/custom/band_dislocates.webp',
  './assets/custom/band_hamstring.webp',
  './assets/custom/band_lat_stretch.webp',
  './assets/custom/band_ankle_dorsi.webp',
  './assets/custom/ball_pec_minor.webp',
  './assets/custom/ball_piriformis.webp',
  './assets/custom/ball_rhomboid.webp',
  './assets/custom/ball_plantar.webp',
  './assets/custom/ball_forearm.webp',
  './assets/custom/iastm_forearm.webp',
  './assets/custom/iastm_calf.webp',
  './assets/custom/iastm_quad.webp',
  './icons/apple-touch-icon-180.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/favicon-32.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => Promise.all(
        CORE_ASSETS.map((url) =>
          fetch(new Request(url, { cache: 'reload' }))
            .then((res) => (res && res.ok ? cache.put(url, res) : null))
            .catch(() => cache.add(url).catch(() => null))
        )
      ))
      .then(() => self.clients.matchAll({ includeUncontrolled: false }))
      .then((clients) => {
        // Fresh install activates immediately; updates wait so the app can prompt the user!
        if (!clients || clients.length === 0) return self.skipWaiting();
      })
  );
});

self.addEventListener('message', (event) => {
  const data = event.data || {};
  if (data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  } else if (data.type === 'GET_VERSION' && event.ports && event.ports[0]) {
    event.ports[0].postMessage({ version: APP_VERSION, cacheName: CACHE_NAME });
  }
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.pathname.endsWith('/sw.js') || url.pathname === '/sw.js') {
    event.respondWith(fetch(event.request, { cache: 'no-store' }).catch(() => caches.match(event.request)));
    return;
  }
  // Immutable exercise media assets (jsDelivr CDN, Wikimedia Commons, or local custom): pure Cache-First
  const isExerciseMedia =
    url.pathname.includes('/assets/custom/') ||
    url.hostname === 'upload.wikimedia.org' ||
    (url.hostname === 'cdn.jsdelivr.net' &&
      (url.pathname.includes('/gh/yuhonas/free-exercise-db') ||
       url.pathname.includes('/gh/RepDB/exercise-dataset') ||
       url.pathname.includes('/gh/bryllim/workout-guide') ||
       url.pathname.includes('/gh/AlexMollard/Open-Exercise-Art')));
  if (isExerciseMedia) {
    event.respondWith(
      caches.match(event.request).then((cached) => {
        if (cached) return cached;
        return fetch(event.request).then((res) => {
          if (res && (res.status === 200 || res.type === 'opaque')) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          }
          return res;
        });
      })
    );
    return;
  }
  const isNav = event.request.mode === 'navigate' || url.pathname.endsWith('.html') || url.pathname.endsWith('/');
  if (isNav) {
    event.respondWith(
      fetch(event.request).then((res) => {
        if (res && res.status === 200) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return res;
      }).catch(() => caches.match(event.request).then((c) => c || caches.match('./index.html')))
    );
    return;
  }
  event.respondWith(
    caches.match(event.request).then((cached) => {
      const networkFetch = fetch(event.request).then((res) => {
        if (res && (res.status === 200 || res.type === 'opaque')) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return res;
      }).catch(() => cached);
      return cached || networkFetch;
    })
  );
});
