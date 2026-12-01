(function () {
  var KOK = window.KOK || "./";
  var no = window.EKRAN || (location.search.match(/ekran=(\d)/) || [])[1];
  var sahne = document.getElementById("sahne");

  function olcekle() {
    var k = Math.min(window.innerWidth / 1920, window.innerHeight / 1080);
    sahne.style.transform = "translate(-50%,-50%) scale(" + k + ")";
  }
  window.addEventListener("resize", olcekle); olcekle();

  if (!no || !EKRANLAR[no]) {   // ekran seçilmemiş: seçim sayfası
    var h = '<div id="secim"><h1>CAJUN STOP · EKRAN SEÇ</h1>';
    for (var e in EKRANLAR) h += '<a href="' + KOK + e + '/">' + e + "</a>";
    sahne.innerHTML = h + "</div>"; return;
  }

  function satir(id) {
    var u = URUNLER[id], uzun = Math.max(u.ad[0].length, u.ad[1].length);
    return '<div class="row"><div class="img"><img src="' + KOK + "img/" + u.gorsel + '"></div>' +
      '<div class="metin"><div class="ad" style="font-size:' + (uzun <= 11 ? 92 : uzun <= 13 ? 84 : 76) + 'px">' + u.ad[0] + "<br>" + u.ad[1] + "</div>" +
      (u.icerik && u.icerik.length ? '<div class="icerik' + (u.icerik.join("").length > 70 ? " uzun" : "") + '">' + u.icerik.map(function (x) { return "<span>" + x + "</span>"; }).join("") + "</div>" : "") + "</div>" +
      '<div class="fiyat"><span>' + u.fiyat + "<small>₺</small></span></div></div>";
  }
  var sayfalar = EKRANLAR[no].map(function (p) { return p.filter(function (id) { return URUNLER[id]; }); }), html = "";   // tanımsız ürün atlanır
  for (var i = 0; i < sayfalar.length; i++)
    html += '<div class="sayfa' + (i ? "" : " acik") + '">' + sayfalar[i].map(satir).join("") + "</div>";
  sahne.innerHTML = html;

  if (sayfalar.length > 1) {
    var el = sahne.querySelectorAll(".sayfa"), s = 0;
    setInterval(function () { el[s].className = "sayfa"; s = (s + 1) % el.length; el[s].className = "sayfa acik"; }, DONUS_SANIYE * 1000);
  }

  // menü değişince kendini yenile; internet yoksa ekrandakini korur
  var ilk = null;
  setInterval(function () {
    var x = new XMLHttpRequest();
    x.open("GET", KOK + "menu.js?t=" + Date.now());
    x.onload = function () {
      if (x.status !== 200) return;
      if (ilk === null) ilk = x.responseText; else if (x.responseText !== ilk) location.reload();
    };
    x.send();
  }, 10 * 60 * 1000);
  // gece boyunca açık kalan tarayıcı için günde bir tam yenileme
  setTimeout(function () { if (navigator.onLine !== false) location.reload(); }, 24 * 3600 * 1000);

  if ("serviceWorker" in navigator) navigator.serviceWorker.register(KOK + "sw.js", { scope: KOK });
})();
