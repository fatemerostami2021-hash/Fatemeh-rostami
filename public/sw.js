// Only the offline page is cached. Site pages always come from the network, so updates show at once.
const CACHE = "synaptic-offline-v2";
self.addEventListener("install", (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(["/offline.html", "/offline.js", "/icons/icon-192.png"]))); self.skipWaiting(); });
self.addEventListener("activate", (e) => { e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))); self.clients.claim(); });
self.addEventListener("fetch", (e) => {
  if (new URL(e.request.url).pathname === "/offline.js" || new URL(e.request.url).pathname === "/icons/icon-192.png") { e.respondWith(caches.match(e.request).then((r) => r || fetch(e.request))); return; }
  if (e.request.mode === "navigate") e.respondWith(fetch(e.request).catch(() => caches.match("/offline.html")));
});
