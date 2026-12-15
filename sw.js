/* Party games service worker. Pages you have opened keep working with no connection (every game's rules run in the browser).
   - Room traffic (/api/...) is never touched: it always goes to the network.
   - Pages, scripts, styles and data: network first, so a new deploy shows up straight away; the cached copy is only the fallback when offline.
   - Images and fonts: cached after first use, since they rarely change.
   Bump VERSION to drop every cached copy. */
const VERSION = "v1", SHELL = "pg-shell-" + VERSION, MEDIA = "pg-media-" + VERSION;
self.addEventListener("install", e => { e.waitUntil(caches.open(SHELL).then(c => c.addAll(["./", "./lobby/", "./games.json", "./platform/config.js", "./platform/transport.js", "./platform/room-shell.js", "./platform/ui.css"]).catch(() => {})).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => /^pg-/.test(k) && k !== SHELL && k !== MEDIA).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== "GET") return;
  if (url.origin === location.origin && url.pathname.startsWith("/api/")) return;                     // rooms: network only
  const media = /\.(png|webp|jpe?g|svg|gif|ico|woff2?)$/i.test(url.pathname) || /^fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (url.origin !== location.origin && !/^fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) return;
  if (media) {
    e.respondWith(caches.open(MEDIA).then(async c => { const hit = await c.match(req); if (hit) return hit; try { const r = await fetch(req); if (r.ok || r.type === "opaque") c.put(req, r.clone()); return r; } catch (err) { return hit || Response.error(); } }));
    return;
  }
  e.respondWith(fetch(req).then(r => { if (r.ok) { const copy = r.clone(); caches.open(SHELL).then(c => c.put(req, copy)); } return r; }).catch(async () => (await caches.match(req)) || (await caches.match(req, { ignoreSearch: true })) || Response.error()));
});
