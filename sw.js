// Önce ağ, olmazsa önbellek: internet kesilince son menü ekranda kalır.
var C = "cajun-tv";
self.addEventListener("install", function (e) { self.skipWaiting(); });
self.addEventListener("activate", function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET") return;
  var url = e.request.url.replace(/\?t=\d+$/, "");
  e.respondWith(fetch(e.request).then(function (r) {
    if (r.ok) { var k = r.clone(); caches.open(C).then(function (c) { c.put(url, k); }); }
    return r;
  }).catch(function () { return caches.match(url); }));
});
