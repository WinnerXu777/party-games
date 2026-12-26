/* Party games service worker. Pages you have opened keep working with no connection (every game's rules run in the browser).
   - Room traffic (/api/...) is never touched: it always goes to the network.
   - Pages, scripts, styles and data: network first, so a new deploy shows up straight away; the cached copy is only the fallback when offline.
   - Images: shown from the cache straight away and refreshed in the background, so a replaced picture appears on the next visit. Fonts: cached after first use.
   Bump VERSION to drop every cached copy. */
const VERSION = "v5", SHELL = "pg-shell-" + VERSION, MEDIA = "pg-media-" + VERSION;
self.addEventListener("install", e => { e.waitUntil(caches.open(SHELL).then(c => c.addAll(["./", "./lobby/", "./games.json", "./platform/config.js", "./platform/transport.js", "./platform/room-shell.js", "./platform/lang.js", "./platform/zh-ui.js", "./platform/crew.js", "./platform/music.js", "./platform/ui.css"]).catch(() => {})).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => /^pg-/.test(k) && k !== SHELL && k !== MEDIA).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== "GET") return;
  if (url.origin === location.origin && url.pathname.startsWith("/api/")) return;                     // rooms: network only
  if (/\/manor-stage-3d\/web\/.+\/v\d+\/[^/]+\.(bin|ktx2)$/.test(url.pathname)) return;                // rooms in real 3D: big, and the page keeps them itself (live/live.js)
  const media = /\.(png|webp|jpe?g|svg|gif|ico|woff2?)$/i.test(url.pathname) || /^fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (url.origin !== location.origin && !/^fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) return;
  if (media) {
    const same = url.origin === location.origin && !/\/(manor-stage-3d|toomany)\/panos\//.test(url.pathname);   // the 3D Manor pictures are big and never change in place: once cached, never re-download them                                                          // our own images refresh in the background; fonts (versioned addresses) stay as cached
    e.respondWith(caches.open(MEDIA).then(async c => {
      const hit = await c.match(req);
      const net = fetch(req).then(r => { if (r.ok || r.type === "opaque") c.put(req, r.clone()); return r; });
      if (hit && !same) return hit;
      if (hit) { e.waitUntil(net.catch(() => {})); return hit; }
      try { return await net; } catch (err) { return Response.error(); }
    }));
    return;
  }
  e.respondWith(fetch(req).then(r => { if (r.ok) { const copy = r.clone(); caches.open(SHELL).then(c => c.put(req, copy)); } return r; }).catch(async () => (await caches.match(req)) || (await caches.match(req, { ignoreSearch: true })) || Response.error()));
});
