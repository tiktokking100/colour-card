// Offline support for Colour Card.
// The app opens instantly from the copy saved on the phone, so it works with no signal in a shop.
// Each time it opens with a signal it quietly checks for a newer version and tells the page if it found one.
// Nothing here needs editing when the app changes.

const CACHE = 'colour-card';
const ASSETS = [
  './',
  './index.html',
  './app.css',
  './manifest.webmanifest',
  './js/app.js',
  './js/colour.js',
  './js/profiles/index.js',
  './js/profiles/sue.js',
  './js/profiles/sue.data.js',
  './js/profiles/chloe.js',
  './js/profiles/chloe.data.js',
  './js/profiles/rebecca.js',
  './sue/',
  './sue/manifest.webmanifest',
  './chloe/',
  './chloe/manifest.webmanifest',
  './rebecca/',
  './rebecca/manifest.webmanifest',
  './icons/icon-180.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(cache => Promise.all(ASSETS.map(url =>
        fetch(url, { cache: 'no-cache' }).then(res => (res.ok ? cache.put(url, res) : null)).catch(() => null))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

async function same(a, b) {
  const [x, y] = await Promise.all([a.clone().arrayBuffer(), b.clone().arrayBuffer()]);
  if (x.byteLength !== y.byteLength) return false;
  const p = new Uint8Array(x);
  const q = new Uint8Array(y);
  for (let i = 0; i < p.length; i++) if (p[i] !== q[i]) return false;
  return true;
}

// `before` is a spare copy of the saved file, taken before the original is handed to the page
// (once the page starts reading a response it can no longer be copied or compared).
async function refresh(url, cache, before) {
  try {
    const fresh = await fetch(url, { cache: 'no-cache' });
    if (!fresh || !fresh.ok) return null;
    // A folder link opened without its final slash is sent on to the proper address.
    if (fresh.redirected) return Response.redirect(fresh.url, 302);
    const changed = before ? !(await same(before, fresh)) : false;
    await cache.put(url, fresh.clone());
    if (changed) {
      const pages = await self.clients.matchAll({ type: 'window' });
      pages.forEach(page => page.postMessage({ type: 'updated' }));
    }
    return fresh;
  } catch {
    return null;
  }
}

self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const url = request.url.split(/[?#]/)[0];
    const cached = await cache.match(url);
    const update = refresh(url, cache, cached ? cached.clone() : null);
    if (cached) {
      event.waitUntil(update);
      return cached;
    }
    const fresh = await update;
    if (fresh) return fresh;
    if (request.mode === 'navigate') {
      const shell = await cache.match('./index.html');
      if (shell) return shell;
    }
    return Response.error();
  })());
});
