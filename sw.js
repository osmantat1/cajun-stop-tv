// Önce ağ, olmazsa önbellek: internet kesilince son menü ekranda kalır.
var C = "cajun-tv";
self.addEventListener("install", function (e) { self.skipWaiting(); });
self.addEventListener("activate", function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET" || e.request.headers.get("range")) return;
  if (/\.mp4$/.test(e.request.url)) {   // video büyük: önbellekte varsa yeniden indirilmez (yeni video = yeni dosya adı)
    e.respondWith(caches.match(e.request.url).then(function (v) {
      return v || fetch(e.request).then(function (r) {
        if (r.status === 200) { var k = r.clone(); caches.open(C).then(function (c) { c.put(e.request.url, k); }); }
        return r;
      });
    }));
    return;
  }
  var url = e.request.url.replace(/\?t=\d+$/, "");
  e.respondWith(fetch(e.request).then(function (r) {
    if (r.ok) { var k = r.clone(); caches.open(C).then(function (c) { c.put(url, k); }); }
    return r;
  }).catch(function () { return caches.match(url); }));
});
