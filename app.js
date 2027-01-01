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
  // dikey menü paneli (videolu ekranın yanları)
  function panel(id, yon) {
    var u = URUNLER[id], ic = u.icerik || [], vurgu = /^\d+ /.test(ic[0] || "") ? ic[0].match(/^(\d+) (.*)$/) : null;
    return '<div class="panel ' + yon + '"><div class="p-ad">' + u.ad[0] + "<b>" + u.ad[1] + "</b></div>" +
      '<div class="p-img"><img src="' + KOK + "img/" + u.gorsel + '">' +
      (vurgu ? '<div class="p-rozet"><b>' + vurgu[1] + "</b>" + vurgu[2] + "</div>" : "") + "</div>" +
      '<div class="p-icerik">' + (vurgu ? ic.slice(1) : ic).map(function (x) { return "<span>" + x + "</span>"; }).join("") + "</div>" +
      '<div class="p-fiyat">' + u.fiyat + "<small>₺</small></div></div>";
  }
  function videoKur(ad) {
    var v = sahne.querySelector("video"), yol = KOK + "video/" + ad + ".mp4", yedek = false;
    v.muted = true;
    function oynat() { var p = v.play(); if (p && p["catch"]) p["catch"](function () {}); }
    function dogrudan() { if (!yedek) { yedek = true; v.src = yol; oynat(); } }
    v.addEventListener("canplay", oynat);
    v.addEventListener("error", dogrudan);
    // tek sefer indirilip bellekten döner: her turda veri harcamaz, internet kesilse de sürer
    var x = new XMLHttpRequest();
    x.open("GET", yol); x.responseType = "blob";
    x.onload = function () { if (x.status === 200) { v.src = URL.createObjectURL(x.response); oynat(); } else dogrudan(); };
    x.onerror = dogrudan;
    x.send();
    setInterval(function () { if (v.paused) oynat(); }, 5000);   // TV tarayıcısı durdurursa yeniden başlat
  }
  // dörtlü (2 x 2) ve altılı (3 x 2) ekran kutusu
  function kutu(id) {
    var u = URUNLER[id], ic = u.icerik || [];
    return '<div class="kutu"><div class="k-ad"><span>' + u.ad.join(" ") + "</span></div>" +
      '<div class="k-img"><img src="' + KOK + "img/" + u.gorsel + '"></div><div class="k-sag">' +
      (ic.length ? '<div class="k-icerik' + (ic.length > 6 ? " cok" : ic.length > 5 ? " orta" : "") + '">' + ic.map(function (x) { return "<span>" + x + "</span>"; }).join("") + "</div>" : "") +
      '<div class="k-fiyat">' + u.fiyat + "<small>₺</small></div></div></div>";
  }
  // dar dikey kutu: ad üstte iki satır, görsel ortada, içerik ve fiyat altta
  function dik(id) {
    var u = URUNLER[id], ic = u.icerik || [], adet = ic.length === 1 && ic[0].match(/^(\d+) (.*)$/);   // tek satır "3 ADET" ise rozet olur
    return '<div class="dik"><div class="d-ad"><span>' + u.ad[0] + "</span><br><span>" + u.ad[1] + "</span></div>" +
      '<div class="d-img"><img src="' + KOK + "img/" + u.gorsel + '">' + (adet ? '<div class="d-rozet"><b>' + adet[1] + "</b>ADET</div>" : "") + "</div>" +
      '<div class="d-alt">' + (ic.length && !adet ? '<div class="d-icerik">' + ic.map(function (x) { return "<span>" + x + "</span>"; }).join("") + "</div>" : "") +
      '<div class="d-fiyat">' + u.fiyat + "<small>₺</small></div></div></div>";
  }
  function kovaSira(l, yer) {   // 3 ürün dar dikey kutu, 2 ürün geniş kutu
    return '<div class="sira ' + yer + (l.length > 2 ? "" : " altili") + '">' + l.map(l.length > 2 ? dik : kutu).join("") + "</div>";
  }
  function sigdir() {   // uzun adı kutuya sığana kadar küçült
    var ad = sahne.querySelectorAll(".k-ad span");
    for (var i = 0; i < ad.length; i++) {
      var p = 78; ad[i].style.fontSize = p + "px";
      var en = ad[i].parentNode.offsetWidth - 70;
      while (ad[i].offsetWidth > en && p > 30) ad[i].style.fontSize = --p + "px";
    }
    var da = sahne.querySelectorAll(".d-ad");
    for (var m = 0; m < da.length; m++) {
      var d = 56, s1 = da[m].children[0], s2 = da[m].children[2], g = da[m].clientWidth; da[m].style.fontSize = d + "px";
      while (Math.max(s1.offsetWidth, s2.offsetWidth) > g && d > 30) da[m].style.fontSize = --d + "px";
    }
    var ic = sahne.querySelectorAll(".altili .k-icerik");   // altılıda uzun içerik: en uzun satır ve toplam yükseklik sığana kadar küçült
    for (var j = 0; j < ic.length; j++) {
      var b = 31, sag = ic[j].parentNode, fiyat = sag.querySelector(".k-fiyat"); ic[j].style.fontSize = b + "px";
      while (b > 20 && (ic[j].scrollWidth > sag.clientWidth || ic[j].offsetHeight + fiyat.offsetHeight + 18 > sag.clientHeight)) ic[j].style.fontSize = --b + "px";
    }
  }
  var duzen = EKRANLAR[no], videolu = !!duzen.video;
  var sayfalar = videolu || duzen.panel ? [] : duzen.map(function (p) { return p.filter(function (id) { return URUNLER[id]; }); }), html = "";   // tanımsız ürün atlanır
  for (var i = 0; i < sayfalar.length; i++)
    html += '<div class="sayfa' + (i ? "" : " acik") + '">' + (sayfalar[i].length === 8 ? '<div class="sekizli">' + sayfalar[i].map(dik).join("") + "</div>" : sayfalar[i].length === 4 || sayfalar[i].length === 6 ?
      '<div class="' + (sayfalar[i].length === 6 ? "altili" : "dortlu") + '">' + sayfalar[i].map(kutu).join("") + "</div>" : sayfalar[i].map(satir).join("")) + "</div>";
  var videoKutu = '<div class="video"><video muted autoplay loop playsinline poster="' + KOK + "video/" + duzen.video + '.jpg"></video></div>';
  if (duzen.panel) html = '<div class="uclu ucmenu">' + duzen.panel.map(function (id) { return panel(id, "orta"); }).join("") + "</div>";
  else if (duzen.ust) html = '<div class="kova">' + kovaSira(duzen.ust, "ust") + kovaSira(duzen.alt, "alt") + videoKutu + "</div>";
  else if (videolu) html = '<div class="uclu">' + panel(duzen.sol, "sol") +
    videoKutu + panel(duzen.sag, "sag") + "</div>";
  sahne.innerHTML = html;
  if (videolu) videoKur(duzen.video);
  sigdir();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(sigdir);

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
