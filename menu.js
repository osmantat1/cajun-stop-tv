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
  "21": { ad: ["CAJUN 2'Lİ", "KANAT MENÜ"],     fiyat: "450", gorsel: "21-cajun-2li-kanat-menu.webp", icerik: ["20 TEK KANAT", "PATATES", "2 KETÇAP & 2 MAYONEZ", "2 GURME SOS", "1 LT İÇECEK"] },
  "57": { ad: ["CAJUN KLASİK <i>ACILI</i>", "KANAT MENÜ"], fiyat: "325", gorsel: "57-cajun-klasik-acili-kanat-menu.webp", icerik: ["10 TEK KANAT", "PATATES", "KETÇAP & MAYONEZ", "1 GURME SOS", "İÇECEK"] },
  "47": { ad: ["STOP ET", "MENÜ"],              fiyat: "300", gorsel: "47-stop-et-menu.webp", icerik: ["BURGER KÖFTESİ", "MARUL", "TURŞU", "PANELENMİŞ PEYNİR", "SOSLAR", "PATATES", "İÇECEK"] },
  "22": { ad: ["CAJUN LÜKS", "KOVA"],           fiyat: "425", gorsel: "22-cajun-luks-kova.webp", icerik: ["10 TEK KANAT", "5 PARÇA TAVUK", "PATATES", "2 KETÇAP & 2 MAYONEZ", "2 GURME SOS", "İÇECEK"] }
};
// Ekran -> sayfalar. 4 ürünlü sayfa 2x2, 6 ürünlü sayfa 3x2, 3 ürünlü sayfa alt alta dizilir. Bir ekranda birden çok sayfa varsa DONUS_SANIYE'de bir sırayla döner.
var EKRANLAR = {
  "1": [["01", "02", "03", "04"]],
  "2": [["47", "07", "08", "19"]],
  "3": { sol: "57", video: "kanat-tanitim-1", sag: "21" },   // üç dikey bölme: menü | video | menü
  "4": [["14", "15", "17", "13", "16", "18"]],
  "5": [["20", "22", "05", "06"]]
};
var DONUS_SANIYE = 12;
// Tasarım sürümü: 4 (yalnız görünüm değişince artır; TV'ler bu dosya değişince yenilenir)
