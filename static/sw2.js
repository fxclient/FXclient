const cacheName = "buildTimestamp"; // this gets replaced by the build script

self.addEventListener("install", (e) => {
  console.log("[Service Worker] Install", cacheName);
});
self.addEventListener('message', function (e) {
  if (e.data.update) {
    self.skipWaiting();
  }
});

self.addEventListener("fetch", (e) => {
  const url = e.request.url;
  // Only cache same-origin http/https requests so cross-origin map/API fetches are never broken or mis-cached
  if (!(url.startsWith('http:') || url.startsWith('https:')) || !url.startsWith(self.location.origin)) {
    return;
  }
  e.respondWith(
    (async () => {
      const cache = await caches.open(cacheName);
      const r = await cache.match(e.request);
      console.log(`[Service Worker] Fetching resource: ${url}`);
      if (r) {
        return r;
      }
      const response = await fetch(e.request);
      if (response && response.ok) {
        console.log(`[Service Worker] Caching new resource: ${url}`);
        cache.put(e.request, response.clone());
      }
      return response;
    })(),
  );
  self.clients.matchAll().then(clients => {
    clients.forEach(client => client.postMessage({ event: "activate", version: cacheName }));
  });
});

self.addEventListener("activate", (e) => {
  console.log("[Service Worker] Activated", cacheName);
  e.waitUntil(
    caches.keys().then((keyList) => {
      return Promise.all(
        keyList.map((key) => {
          if (key === cacheName) {
            return;
          }
          return caches.delete(key);
        }),
      );
    }),
  );
});
