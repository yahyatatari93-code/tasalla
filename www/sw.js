// تسلّى غو — offline cache. Bump VERSION whenever any file changes so phones pick up the update.
const VERSION = "tasalla-go-v6.2.0";
const FILES = [
  "./",
  "./index.html",
  "./group.html", "./online.html","./css/online.css","./js/online.js","./js/tg-online.js","./js/vendor/supabase.js","./js/vendor/qrcode.js",
  "./couples.html",
  "./maydan.html",
  "./mafia.html",
  "./impossible.html",
  "./know.html",
  "./couple.html",
  "./manifest.json",
  "./css/couples.css",
  "./css/maydan.css",
  "./css/mafia.css",
  "./css/impossible.css",
  "./css/know.css",
  "./css/couple.css",
  "./css/fonts.css",
  "./css/group.css",
  "./css/index.css",
  "./css/shared.css", "./css/theme-night.css",
  "./js/couples-content.js",
  "./js/couples.js",
  "./js/maydan.js",
  "./js/maydan-more.js",
  "./js/hot-content.js",
  "./js/party-more.js",
  "./js/couples-more.js",
  "./js/bigroom-content.js",
  "./js/tg-content.js",
  "./admin.html",
  "./js/admin.js",
  "./css/admin.css",
  "./js/maydan-content.js",
  "./js/mafia.js",
  "./js/impossible.js",
  "./js/know.js", "./js/know-content.js", "./js/impossible-content.js", "./js/maydan-online.js",
  "./js/couple.js",
  "./js/tg-core.js",
  "./js/group-content.js",
  "./js/group.js",
  "./js/icons.js",
  "./js/index.js",
  "./js/sw-register.js",
  "./js/app-native.js",
  "./fonts/alexandria-arabic-600-normal.woff2",
  "./fonts/alexandria-arabic-700-normal.woff2",
  "./fonts/alexandria-arabic-800-normal.woff2",
  "./fonts/alexandria-latin-600-normal.woff2",
  "./fonts/alexandria-latin-700-normal.woff2",
  "./fonts/alexandria-latin-800-normal.woff2",
  "./fonts/readex-pro-arabic-400-normal.woff2",
  "./fonts/readex-pro-arabic-500-normal.woff2",
  "./fonts/readex-pro-arabic-600-normal.woff2",
  "./fonts/readex-pro-latin-400-normal.woff2",
  "./fonts/readex-pro-latin-500-normal.woff2",
  "./fonts/readex-pro-latin-600-normal.woff2",
  "./icons/apple-touch-icon.png",
  "./icons/favicon-32.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon.svg",
  "./icons/maskable-512.png"
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Pages: network first (so updates arrive), cache as fallback. Everything else: cache first.
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  if (req.mode === "navigate") {
    e.respondWith(
      fetch(req)
        .then((res) => { const copy = res.clone(); caches.open(VERSION).then((c) => c.put(req, copy)); return res; })
        .catch(() => caches.match(req).then((r) => r || caches.match("./index.html")))
    );
    return;
  }
  e.respondWith(caches.match(req).then((r) => r || fetch(req)));
});
