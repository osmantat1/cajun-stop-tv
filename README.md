# Cajun Stop · Dükkan TV Menü Ekranları

Samsung TV tarayıcısında tam ekran açılan menü ekranları (16:9, ekranlar kategoriye göre: 1 yan lezzetler, 2 et, 3 kova & sepet + video, 4 tavuk, 5 ekonomik).

## Adresler
- Ekran seçimi: `https://cajun.osmantat.com.tr/` (Netlify; yedek: osmantat1.github.io/cajun-stop-tv)
- Ekranlar: `cajun.osmantat.com.tr/1/` … `/5/` (bir ekrana birden çok sayfa verilirse 12 sn arayla döner)

## Fiyat / ürün güncelleme
Yalnız `menu.js` düzenlenir; `netlify deploy --prod --dir . --site 0307eafb-d1b6-4d3f-a70b-7a677e4d2dc3` ile yayına alınır, GitHub'a da pushlanır. Açık TV'ler 10 dakika içinde kendiliğinden yenilenir.
İnternet kesilirse son menü ekranda kalır (service worker önbelleği).

## 6'lı / 4'lü düzen
`menu.js` içinde `var DUZEN = 6;` satırını `4` yapıp yayına al: bütün ekranlar eski 4'lü düzene döner (listeler `EKRANLAR_6` ve `EKRANLAR_4`).
Yayını değiştirmeden bakmak için adrese `?duzen=4` ya da `?duzen=6` ekle.

## Videolu ekran (3. ekran)
`menu.js` içinde 6'lı düzende `"3": { ust, alt, video }` (solda 3 + 3 ürün; sıralar 2 ya da 3 ürün alır, sağda 9:16 video), 4'lü düzende `{ sol, video, sag }`. Video sessiz döner.
Videoyu değiştirirken `video/` klasörüne YENİ adla `.mp4` (H.264, 720x1280, sessiz) + aynı adlı `.jpg` koy; TV eski adı önbellekten oynatır.

## İlgili sistemler
- [../cajun-stop/](../cajun-stop/) — ana proje (görseller `cut_v4/_foto`, PNG sürümü `04-Dukkan-TV/`)
- Proje notu: `_Knowledge/Projeler/cajun-stop.md`
