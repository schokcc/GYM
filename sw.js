const APP_VERSION = '13.6.0';
const CACHE_NAME = 'growlab-v13-cache-10';
const MEDIA_CACHE_NAME = 'growlab-media-cache-v2';
const MAX_MEDIA_CACHE_ITEMS = 480;

async function trimCache(cacheName, maxItems) {
  try {
    const cache = await caches.open(cacheName);
    const keys = await cache.keys();
    if (keys.length > maxItems) {
      await Promise.all(keys.slice(0, keys.length - maxItems).map((k) => cache.delete(k)));
    }
  } catch (e) {}
}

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
  './js/engine/cloud-sync.js',
  './js/ui/modals.js',
  './js/ui/focus-mode.js',
  './js/ui/tab-train.js',
  './js/ui/tab-plan-stretch.js',
  './js/ui/tab-coach-studio.js',
  './js/ui/tabs.js',
  './js/pwa-update.js',
  './assets/custom/outdoor_run.webp',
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
  './assets/custom/cable_fly_mid_0.webp',
  './assets/custom/cable_fly_mid_1.webp',
  './assets/custom/farmer_walk_0.webp',
  './assets/custom/burpee_0.webp',
  './assets/custom/burpee_1.webp',
  './assets/custom/burpee_2.webp',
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
  './assets/custom/gun_quad.webp',
  './assets/custom/gun_glute.webp',
  './assets/custom/gun_calf.webp',
  './assets/custom/gun_chest.webp',
  './assets/custom/gun_trap.webp',
  './assets/custom/gun_forearm.webp',
  './assets/custom/tibialis_raise_0.webp',
  './assets/custom/tibialis_raise_1.webp',
  './assets/custom/scap_pushup_0.webp',
  './assets/custom/scap_pushup_1.webp',
  './assets/custom/mach_b_skip_0.webp',
  './assets/custom/mach_b_skip_1.webp',
  './assets/custom/mach_straight_bound_0.webp',
  './assets/custom/mach_straight_bound_1.webp',
  './icons/apple-touch-icon-180.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/favicon-32.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(async (cache) => {
        const isCritical = (u) => u === './' || u === './index.html' || u === './manifest.json' || u.startsWith('./css/') || u.startsWith('./js/');
        const criticalUrls = CORE_ASSETS.filter(isCritical);
        const mediaUrls = CORE_ASSETS.filter((u) => !isCritical(u));
        // Critical HTML/CSS/JS must succeed so offline boot is never half-installed
        await Promise.all(
          criticalUrls.map(async (url) => {
            const res = await fetch(new Request(url, { cache: 'reload' }));
            if (!res || !res.ok) throw new Error(`Critical asset failed: ${url}`);
            await cache.put(url, res);
          })
        );
        // Local custom illustrations & icons precache best-effort
        await Promise.all(
          mediaUrls.map((url) =>
            fetch(new Request(url, { cache: 'reload' }))
              .then((res) => (res && res.ok ? cache.put(url, res) : null))
              .catch(() => cache.add(url).catch(() => null))
          )
        );
      })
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
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((k) => k !== CACHE_NAME && k !== MEDIA_CACHE_NAME).map((k) => caches.delete(k))
      ))
      .then(() => trimCache(MEDIA_CACHE_NAME, MAX_MEDIA_CACHE_ITEMS))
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
  // Never cache GitHub API calls (Gist sync)
  if (url.hostname === 'api.github.com') return;

  // Local custom WebP illustrations: Stale-While-Revalidate so fixed animations auto-refresh in background
  if (url.pathname.includes('/assets/custom/')) {
    event.respondWith(
      caches.open(CACHE_NAME).then((cache) =>
        cache.match(event.request).then((cached) => {
          const networkPromise = fetch(event.request).then((res) => {
            if (res && res.status === 200) cache.put(event.request, res.clone());
            return res;
          }).catch(() => cached);
          if (cached) {
            event.waitUntil(networkPromise);
            return cached;
          }
          return networkPromise;
        })
      )
    );
    return;
  }

  // External exercise media (jsDelivr CDN / Wikimedia): versioned Stale-While-Revalidate (160-item cap)
  const isExternalMedia =
    url.hostname === 'upload.wikimedia.org' ||
    (url.hostname === 'cdn.jsdelivr.net' &&
      (url.pathname.includes('/gh/yuhonas/free-exercise-db') ||
       url.pathname.includes('/gh/RepDB/exercise-dataset') ||
       url.pathname.includes('/gh/bryllim/workout-guide') ||
       url.pathname.includes('/gh/AlexMollard/Open-Exercise-Art')));
  if (isExternalMedia) {
    event.respondWith(
      caches.open(MEDIA_CACHE_NAME).then((mediaCache) =>
        mediaCache.match(event.request).then((cached) => {
          const networkPromise = fetch(event.request).then((res) => {
            if (res && (res.status === 200 || res.type === 'opaque')) {
              mediaCache.put(event.request, res.clone()).then(() => trimCache(MEDIA_CACHE_NAME, MAX_MEDIA_CACHE_ITEMS));
            }
            return res;
          }).catch(() => cached);
          if (cached) {
            event.waitUntil(networkPromise);
            return cached;
          }
          return networkPromise;
        })
      )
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
