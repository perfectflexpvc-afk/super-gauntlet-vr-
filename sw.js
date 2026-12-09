// Hollow Descent: The Depths of Ruin offline helper.
// The page itself: network first (so updates arrive), the saved copy when offline.
// Pictures, models and music: the saved copy straight away, refreshed in the background.
const CACHE = 'sgvr-v1';
const CORE = ['./', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png',
  'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(CORE.map(u => c.add(u).catch(() => {})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || r.headers.has('range')) return;            // audio streaming and uploads go straight to the network
  if (u.pathname.startsWith('/api/') || u.pathname.startsWith('/.netlify/')) return;   // the play counter is never cached
  const same = u.origin === location.origin, three = u.href.indexOf('three.js/r128/three.min.js') > 0;
  if (!same && !three) return;                                          // online play libraries stay live
  if (r.mode === 'navigate' || (same && (u.pathname === '/' || u.pathname.endsWith('.html')))) {
    e.respondWith(fetch(r).then(res => { if (res.ok) { const cp = res.clone(); caches.open(CACHE).then(c => c.put(r, cp)); } return res; })
      .catch(() => caches.match(r, { ignoreSearch: true }).then(m => m || caches.match('./index.html'))));
    return;
  }
  e.respondWith(caches.open(CACHE).then(c => c.match(r, { ignoreSearch: true }).then(hit => {
    const net = fetch(r).then(res => { if (res.ok || res.type === 'opaque') c.put(r, res.clone()); return res; }).catch(() => hit);
    return hit || net;
  })));
});
