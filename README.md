# Cajun Stop · Dükkan TV Menü Ekranları

Samsung TV tarayıcısında tam ekran açılan menü ekranları (16:9, ekran başına 3 ürün).

## Adresler
- Ekran seçimi: `https://cajun.osmantat.com.tr/` (Netlify; yedek: osmantat1.github.io/cajun-stop-tv)
- Ekranlar: `cajun.osmantat.com.tr/1/` … `/5/` (bir ekrana birden çok sayfa verilirse 12 sn arayla döner)

## Fiyat / ürün güncelleme
Yalnız `menu.js` düzenlenir; `netlify deploy --prod --dir . --site 0307eafb-d1b6-4d3f-a70b-7a677e4d2dc3` ile yayına alınır, GitHub'a da pushlanır. Açık TV'ler 10 dakika içinde kendiliğinden yenilenir.
İnternet kesilirse son menü ekranda kalır (service worker önbelleği).

## İlgili sistemler
- [../cajun-stop/](../cajun-stop/) — ana proje (görseller `cut_v4/_foto`, PNG sürümü `04-Dukkan-TV/`)
- Proje notu: `_Knowledge/Projeler/cajun-stop.md`
