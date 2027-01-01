// FİYAT / AD GÜNCELLEME: yalnız bu dosyayı düzenle. TV'ler 10 dakika içinde kendiliğinden yenilenir.
// ad: iki satır [üst, alt]; fiyat: TL, yalnız rakam; gorsel: img/ klasöründeki dosya; icerik: adın altındaki kısa liste (boş olabilir).
var URUNLER = {
  "01": { ad: ["CAJUN KLASİK", "MENÜ"],         fiyat: "275", gorsel: "01-cajun-klasik-menu.webp", icerik: ["TAVUK BURGER", "PATATES", "2 TAVUK PARÇASI", "4 SOĞAN HALKASI", "KETÇAP & MAYONEZ", "1 GURME SOS", "İÇECEK"] },
  "02": { ad: ["CAJUN KLASİK", "DÜRÜM MENÜ"],   fiyat: "275", gorsel: "02-cajun-klasik-durum-menu.webp", icerik: ["CAJUN TAVUK DÜRÜM", "PATATES", "2 TAVUK PARÇASI", "4 SOĞAN HALKASI", "KETÇAP & MAYONEZ", "1 GURME SOS", "İÇECEK"] },
  "03": { ad: ["CAJUN DOYURAN", "MENÜ"],        fiyat: "325", gorsel: "03-cajun-doyuran-menu.webp", icerik: ["TAVUK BURGER", "PATATES", "5 TEK KANAT", "2 TAVUK PARÇASI", "4 SOĞAN HALKASI", "KETÇAP & MAYONEZ", "1 GURME SOS", "İÇECEK"] },
  "04": { ad: ["CAJUN 2'Lİ", "KLASİK MENÜ"],    fiyat: "450", gorsel: "04-cajun-2li-klasik-menu.webp", icerik: ["2 TAVUK BURGER", "4 TAVUK PARÇASI", "8 SOĞAN HALKASI", "2 KETÇAP & 2 MAYONEZ", "2 GURME SOS", "1 LT İÇECEK"] },
  "05": { ad: ["CAJUN 4'LÜ", "KLASİK MENÜ"],    fiyat: "600", gorsel: "05-cajun-4lu-klasik-menu.webp", icerik: ["4 TAVUK BURGER", "BÜYÜK PATATES", "8 NUGGET", "8 SOĞAN HALKASI", "4 KETÇAP & 4 MAYONEZ", "4 GURME SOS", "1 LT İÇECEK"] },
  "06": { ad: ["CAJUN 4'LÜ", "KARIŞIK MENÜ"],   fiyat: "600", gorsel: "06-cajun-4lu-karisik-menu.webp", icerik: ["2 TAVUK BURGER", "2 CAJUN TAVUK DÜRÜM", "BÜYÜK PATATES", "8 NUGGET", "8 SOĞAN HALKASI", "4 KETÇAP & 4 MAYONEZ", "4 GURME SOS", "1 LT İÇECEK"] },
  "07": { ad: ["CAJUN ET", "MENÜ"],             fiyat: "300", gorsel: "07-cajun-etli-menu.webp", icerik: ["BURGER KÖFTESİ", "PATATES", "3 SOS", "İÇECEK"] },
  "08": { ad: ["CAJUN LÜKS", "MENÜ"],           fiyat: "340", gorsel: "08-cajun-luks-menu.webp", icerik: ["BURGER KÖFTESİ", "CHEDDAR PEYNİR", "PATATES", "3 SOS", "İÇECEK"] },
  "13": { ad: ["CAJUN", "DÜRÜM"],               fiyat: "90",  gorsel: "13-cajun-durum.webp", icerik: [] },
  "14": { ad: ["TAVUK", "BURGER"],              fiyat: "90",  gorsel: "14-tavuk-burger.webp", icerik: [] },
  "15": { ad: ["STOP", "MENÜ"],                 fiyat: "140", gorsel: "15-stop-menu.webp", icerik: ["TAVUK BURGER", "İÇECEK"] },
  "16": { ad: ["STOP DÜRÜM", "MENÜ"],           fiyat: "140", gorsel: "16-stop-durum-menu.webp", icerik: ["CAJUN DÜRÜM", "İÇECEK"] },
  "17": { ad: ["CAJUN EKONOMİK", "MENÜ"],       fiyat: "200", gorsel: "17-cajun-ekonomik-menu.webp", icerik: ["TAVUK BURGER", "PATATES KIZARTMA", "KETÇAP & MAYONEZ", "İÇECEK"] },
  "18": { ad: ["CAJUN 2'Lİ", "SANDVİÇ MENÜ"],   fiyat: "250", gorsel: "18-cajun-2li-sandvic-menu.webp", icerik: ["2 SANDVİÇ", "PATATES", "KETÇAP & MAYONEZ", "İÇECEK"] },
  "19": { ad: ["CAJUN KLASİK", "SEPET MENÜ"],   fiyat: "225", gorsel: "19-cajun-klasik-sepet-menu.webp", icerik: ["6 PARÇA TAVUK", "PATATES", "KETÇAP & MAYONEZ", "1 GURME SOS", "İÇECEK"] },
  "20": { ad: ["CAJUN KLASİK", "KANAT MENÜ"],   fiyat: "250", gorsel: "20-cajun-klasik-kanat-menu.webp", icerik: ["10 TEK KANAT", "PATATES", "KETÇAP & MAYONEZ", "1 GURME SOS", "İÇECEK"] },
  "57": { ad: ["CAJUN KLASİK <i>ACILI</i>", "KANAT MENÜ"], fiyat: "325", gorsel: "57-cajun-klasik-acili-kanat-menu.webp", icerik: ["10 TEK KANAT", "PATATES", "KETÇAP & MAYONEZ", "1 GURME SOS", "İÇECEK"] },
  "21": { ad: ["CAJUN 2'Lİ", "KANAT MENÜ"],     fiyat: "450", gorsel: "21-cajun-2li-kanat-menu.webp", icerik: ["20 TEK KANAT", "PATATES", "2 KETÇAP & 2 MAYONEZ", "2 GURME SOS", "1 LT İÇECEK"] },
  "59": { ad: ["CAJUN 2'Lİ <i>ACILI</i>", "KANAT MENÜ"], fiyat: "550", gorsel: "59-cajun-2li-acili-kanat-menu.webp", icerik: ["20 TEK KANAT", "PATATES", "2 KETÇAP & 2 MAYONEZ", "2 GURME SOS", "1 LT İÇECEK"] },
  "47": { ad: ["STOP ET", "MENÜ"],              fiyat: "300", gorsel: "47-stop-et-menu.webp", icerik: ["BURGER KÖFTESİ", "MARUL", "TURŞU", "PANELENMİŞ PEYNİR", "SOSLAR", "PATATES", "İÇECEK"] },
  "22": { ad: ["CAJUN LÜKS", "KOVA"],           fiyat: "425", gorsel: "22-cajun-luks-kova.webp", icerik: ["10 TEK KANAT", "5 PARÇA TAVUK", "PATATES", "2 KETÇAP & 2 MAYONEZ", "2 GURME SOS", "İÇECEK"] },
  "27": { ad: ["CAJUN", "KANAT"],               fiyat: "100", gorsel: "27-6-adet-kanat.webp", icerik: ["6 TEK KANAT"] },
  "25": { ad: ["3'LÜ TAVUK", "PARÇASI"],        fiyat: "80",  gorsel: "25-3-adet-tavuk-parcasi.webp", icerik: ["3 ADET"] },
  "58": { ad: ["6'LI TAVUK", "PARÇASI"],        fiyat: "150", gorsel: "58-6-adet-tavuk-parcasi.webp", icerik: ["6 ADET"] },
  "28": { ad: ["CAJUN", "NUGGET"],              fiyat: "50",  gorsel: "28-3-adet-nugget.webp", icerik: ["3 ADET"] },
  "26": { ad: ["SOĞAN", "HALKASI"],             fiyat: "30",  gorsel: "26-5-adet-sogan-halkasi.webp", icerik: ["5 ADET"] },
  "56": { ad: ["PEYNİR", "ÇUBUĞU"],             fiyat: "50",  gorsel: "56-3-adet-peynir-cubugu.webp", icerik: ["3 ADET"] },
  "23": { ad: ["BÜYÜK BOY", "PATATES"],         fiyat: "90",  gorsel: "23-buyuk-boy-patates.webp", icerik: [] },
  "24": { ad: ["KÜÇÜK BOY", "PATATES"],         fiyat: "40",  gorsel: "24-100gr-patates.webp", icerik: [] }
};
// KAÇLI DÜZEN: 6 (kategorili düzen) ya da 4 (eski 2x2 düzen). Bütün ekranlar bu sayıyla değişir. Yayına almadan bakmak için adrese ?duzen=4 ekle.
var DUZEN = 6;
// Ekran -> sayfalar. 4 ürünlü sayfa 2x2, 6 ürünlü 3x2, 8 ürünlü 4x2, 3 ürünlü alt alta dizilir; { panel: [3 ürün] } yan yana üç dikey bölme. Bir ekranda birden çok sayfa varsa DONUS_SANIYE'de bir sırayla döner.
var EKRANLAR_6 = {
  "1": [["58", "25", "27", "28", "26", "56", "23", "24"]],                       // yan lezzetler
  "2": { panel: ["07", "08", "47"] },                                            // et menüler
  "3": { ust: ["19", "20", "57"], alt: ["21", "22", "59"], video: "kanat-tanitim-1" }, // kova & sepet: solda 3 + 3 ürün, sağda video
  "4": [["01", "02", "03", "04", "05", "06"]],                                   // tavuk menüler
  "5": [["14", "15", "17", "13", "16", "18"]]                                    // ekonomik menüler
};
var EKRANLAR_4 = {
  "1": [["20", "22", "05", "06"]],
  "2": [["47", "07", "08", "19"]],
  "3": { sol: "57", video: "kanat-tanitim-1", sag: "21" },   // üç dikey bölme: menü | video | menü
  "4": [["01", "02", "03", "04"]],
  "5": [["13", "15", "17", "18"]]
};
var SECILI = (location.search.match(/duzen=([46])/) || [])[1] || DUZEN;
var EKRANLAR = SECILI == 4 ? EKRANLAR_4 : EKRANLAR_6;
var DONUS_SANIYE = 12;
// Tasarım sürümü: 6 (yalnız görünüm değişince artır; TV'ler bu dosya değişince yenilenir)
