const CACHE_NAME = "scrollskd-2026-v4";
const PRECACHE_URLS = [
  "/",
  "/belajar",
  "/tryout",
  "/statistik",
  "/tersimpan",
  "/pengaturan",
  "/widget",
  "/manifest.json",
  "/icon-192.svg",
  "/icon-512.svg",
  // All 21 official 2026 learning material pages for full offline study
  "/belajar/nasionalisme",
  "/belajar/integritas",
  "/belajar/bela-negara",
  "/belajar/empat-konsensus-kebangsaan",
  "/belajar/bahasa-indonesia",
  "/belajar/silogisme",
  "/belajar/penalaran-induktif",
  "/belajar/analitis",
  "/belajar/berhitung",
  "/belajar/deret-angka",
  "/belajar/perbandingan-kuantitatif",
  "/belajar/soal-cerita",
  "/belajar/serial",
  "/belajar/analogi",
  "/belajar/penalaran-matriks",
  "/belajar/pelayanan-publik",
  "/belajar/jejaring-kerja",
  "/belajar/sosial-budaya",
  "/belajar/adaptasi-tik",
  "/belajar/profesionalisme",
  "/belajar/anti-radikalisme",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_URLS)).catch(() => undefined)
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith("/_next/webpack-hmr")) return;

  if (event.request.mode === "navigate") {
    event.respondWith(
      fetch(event.request)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          return res;
        })
        .catch(() => caches.match(event.request).then((m) => m || caches.match("/")))
    );
    return;
  }

  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((res) => {
        if (res && res.status === 200) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return res;
      });
    })
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil(
    self.clients.matchAll({ type: "window" }).then((clients) => {
      if (clients.length > 0) return clients[0].focus();
      return self.clients.openWindow("/");
    })
  );
});
