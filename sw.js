const CACHE = 'finecraft-0fae5d4623bc';
const FILES = ["./","index.html","assets/index-BtQ69jou.js","assets/index-WQcJAZJf.css","manifest.webmanifest","icon-180.png","icon-192.png","icon-512.png","thumbs/beach.jpg","thumbs/cherry.jpg","thumbs/classic.jpg","thumbs/creative.jpg","thumbs/desert.jpg","thumbs/flat.jpg","thumbs/flatsurvival.jpg","thumbs/forest.jpg","thumbs/maple.jpg","thumbs/mountain.jpg","thumbs/night.jpg","thumbs/plains.jpg","thumbs/savanna.jpg","thumbs/snow.jpg","thumbs/sunset.jpg","thumbs/village.jpg","thumbs/villagecreative.jpg","thumbs/wonder.jpg"];
self.addEventListener('install', e => e.waitUntil(
  caches.open(CACHE).then(c => Promise.all(FILES.map(f => fetch(f, { cache: 'reload' }).then(r => { if (!r.ok) throw new Error(f + ' ' + r.status); return c.put(f, r); })))).then(() => self.skipWaiting())
));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('finecraft-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())
));
self.addEventListener('fetch', e => {
  const q = e.request;
  if (q.method !== 'GET' || new URL(q.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(async c =>
    (await c.match(q, { ignoreSearch: true, ignoreVary: true })) || (q.mode === 'navigate' && await c.match('./', { ignoreVary: true })) || fetch(q)
  ));
});
