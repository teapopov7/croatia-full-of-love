/* Croatia Full of Love — offline predmemorija osnovnog sadržaja */
var VERSION = "cfol-v16";
var IN_ASSETS = /\/assets\/sw\.js$/.test(self.location.pathname);
var BASE = IN_ASSETS ? "../" : "./";
var ASSET_BASE = BASE + "assets/";
var CORE = [
  BASE + "index.html",
  ASSET_BASE + "manifest.webmanifest",
  ASSET_BASE + "logo-heart.webp",
  ASSET_BASE + "logo-full.webp",
  ASSET_BASE + "hero.webp",
  ASSET_BASE + "icon-192.png",
  ASSET_BASE + "icon-512.png",
  ASSET_BASE + "apple-touch-icon.png",
  ASSET_BASE + "recept-pasticada.webp",
  ASSET_BASE + "recept-crni-rizot.webp",
  ASSET_BASE + "recept-strukli.webp",
  ASSET_BASE + "recept-soparnik.webp",
  ASSET_BASE + "recept-brodet.webp",
  ASSET_BASE + "recept-fritule.webp",
  ASSET_BASE + "recept-rozata.webp",
  ASSET_BASE + "recept-kulenova-seka.webp"
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(VERSION).then(function (cache) {
      return Promise.all(CORE.map(function (url) {
        return cache.add(new Request(url, { cache: "reload" })).catch(function () {});
      }));
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (key) {
        return key === VERSION ? null : caches.delete(key);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function (event) {
  var req = event.request;
  if (req.method !== "GET") return;
  var url;
  try { url = new URL(req.url); } catch (e) { return; }

  /* Živi podaci i prijevodi uvijek idu s mreže. */
  if (/open-meteo\.com$|translate\.googleapis\.com$|arcgisonline\.com$|unpkg\.com$|fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) return;
  if (url.origin !== self.location.origin) return;

  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req).then(function (res) {
        var copy = res.clone();
        caches.open(VERSION).then(function (cache) { cache.put(BASE + "index.html", copy); });
        return res;
      }).catch(function () {
        return caches.match(BASE + "index.html", { ignoreSearch: true });
      })
    );
    return;
  }

  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then(function (cached) {
      var network = fetch(req).then(function (res) {
        if (res && (res.ok || res.type === "opaque")) {
          var copy = res.clone();
          caches.open(VERSION).then(function (cache) { cache.put(req, copy); });
        }
        return res;
      }).catch(function () { return cached; });
      return cached || network;
    })
  );
});
