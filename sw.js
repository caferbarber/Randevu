// Cafer Barber — uygulama (PWA) ve bildirimler için. index.html ile aynı klasöre koy.
const CACHE = "cb-v2";
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));

// Sayfa her zaman internetten gelir; internet yoksa son açılan hali gösterilir.
self.addEventListener("fetch", e => {
  if (e.request.mode !== "navigate") return;
  e.respondWith(
    fetch(e.request)
      .then(r => { const kopya = r.clone(); caches.open(CACHE).then(c => c.put("./", kopya)); return r; })
      .catch(() => caches.match("./"))
  );
});

self.addEventListener("notificationclick", e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(list => {
    for (const c of list) if ("focus" in c) return c.focus();
    return self.clients.openWindow("./#yonetim");
  }));
});
