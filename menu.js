// FİYAT / AD GÜNCELLEME: yalnız bu dosyayı düzenle. TV'ler 10 dakika içinde kendiliğinden yenilenir.
// ad: iki satır [üst, alt]; fiyat: TL, yalnız rakam; gorsel: img/ klasöründeki dosya.
var URUNLER = {
  "01": { ad: ["CAJUN KLASİK", "MENÜ"],         fiyat: "275", gorsel: "01-cajun-klasik-menu.webp" },
  "02": { ad: ["CAJUN KLASİK", "DÜRÜM MENÜ"],   fiyat: "275", gorsel: "02-cajun-klasik-durum-menu.webp" },
  "03": { ad: ["CAJUN DOYURAN", "MENÜ"],        fiyat: "325", gorsel: "03-cajun-doyuran-menu.webp" },
  "04": { ad: ["CAJUN 2'Lİ", "KLASİK MENÜ"],    fiyat: "450", gorsel: "04-cajun-2li-klasik-menu.webp" },
  "05": { ad: ["CAJUN 4'LÜ", "KLASİK MENÜ"],    fiyat: "600", gorsel: "05-cajun-4lu-klasik-menu.webp" },
  "06": { ad: ["CAJUN 4'LÜ", "KARIŞIK MENÜ"],   fiyat: "600", gorsel: "06-cajun-4lu-karisik-menu.webp" },
  "07": { ad: ["CAJUN ETLİ", "MENÜ"],           fiyat: "300", gorsel: "07-cajun-etli-menu.webp" },
  "08": { ad: ["CAJUN LÜKS", "MENÜ"],           fiyat: "340", gorsel: "08-cajun-luks-menu.webp" },
  "13": { ad: ["CAJUN", "DÜRÜM"],               fiyat: "90",  gorsel: "13-cajun-durum.webp" },
  "14": { ad: ["TAVUK", "BURGER"],              fiyat: "90",  gorsel: "14-tavuk-burger.webp" },
  "15": { ad: ["STOP", "MENÜ"],                 fiyat: "140", gorsel: "15-stop-menu.webp" },
  "16": { ad: ["STOP DÜRÜM", "MENÜ"],           fiyat: "140", gorsel: "16-stop-durum-menu.webp" },
  "17": { ad: ["CAJUN EKONOMİK", "MENÜ"],       fiyat: "200", gorsel: "17-cajun-ekonomik-menu.webp" },
  "18": { ad: ["CAJUN 2'Lİ", "SANDVİÇ MENÜ"],   fiyat: "250", gorsel: "18-cajun-2li-sandvic-menu.webp" },
  "19": { ad: ["CAJUN KLASİK", "SEPET MENÜ"],   fiyat: "225", gorsel: "19-cajun-klasik-sepet-menu.webp" },
  "20": { ad: ["CAJUN KLASİK", "KANAT MENÜ"],   fiyat: "250", gorsel: "20-cajun-klasik-kanat-menu.webp" },
  "21": { ad: ["CAJUN 2'Lİ", "KANAT MENÜ"],     fiyat: "450", gorsel: "21-cajun-2li-kanat-menu.webp" },
  "22": { ad: ["CAJUN LÜKS", "KOVA"],           fiyat: "425", gorsel: "22-cajun-luks-kova.webp" }
};
// Ekran -> sayfalar. Bir ekranda birden çok sayfa varsa DONUS_SANIYE'de bir sırayla döner.
var EKRANLAR = {
  "1": [["01", "02", "03"]],
  "2": [["04", "05", "06"]],
  "3": [["07", "08", "13"]],
  "4": [["14", "15", "16"]],
  "5": [["17", "18", "19"], ["20", "21", "22"]]
};
var DONUS_SANIYE = 12;
