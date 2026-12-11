// Clean pass-through PWA Service Worker (v2):
// Purges legacy v1 HTML caches immediately and never caches HTML or Next.js RSC payloads,
// preventing stale hydration while enabling 1-click Chrome/Edge/Android/macOS PWA installation.
const CACHE_NAME = "starryvan-garage-icons-v2";
const ICON_URLS = ["/icon-192.png", "/logo.png"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(ICON_URLS))
      .catch(() => undefined)
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== CACHE_NAME)
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Strictly serve cached icons; let all HTML, RSC, and JS/CSS go straight to network/HTTP cache
  if (ICON_URLS.includes(url.pathname)) {
    event.respondWith(
      caches.match(req).then((cached) => cached || fetch(req))
    );
  }
});
