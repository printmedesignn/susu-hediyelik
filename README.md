# Şuşu Hediyelik

Lazer kesim hediyelikleri tasarlama, maliyet hesaplama ve kesim dosyası hazırlama sitesi.

- Müşteri sitesi: https://printmedesignn.github.io/susu-hediyelik/
- İngilizce: https://printmedesignn.github.io/susu-hediyelik/site/en.html
- Atölye (sipariş takibi, maliyet, kesim dosyası): https://printmedesignn.github.io/susu-hediyelik/site/atolye.html

WhatsApp numarası ve satış fiyatları `site/ayar.js` dosyasındadır.

## Bilgisayarda nasıl açılır

1. Yeşil **Code** düğmesinden **Download ZIP** seçin ve dosyayı klasöre çıkarın.
2. `site` klasöründeki `index.html` dosyasına çift tıklayın.

Kurulum gerekmez. Kayıtlı tasarımlar ve siparişler tarayıcıda durur, buraya yüklenmez. Başka bir bilgisayara taşımak için sitedeki yedek alma düğmesini kullanın.

## Klasörler

- `site`: sitenin kendisi
- `kaynak`: 3 boyutlu görünümün kaynağı. `site/gl.js` bundan üretilir: `npm i three esbuild`, sonra `sh derle.sh`
- `gorseller/logo-kutu`: sitede kullanılan logo
- `gorseller/logo-ilk`: ilk logo denemesi
- `gorseller/etsy`: Etsy kapak ve profil görselleri

## Kesim dosyaları

Ölçüler milimetredir. Kırmızı çizgi kesim, siyah dolgu kazıma, mavi çizgi yüzeysel çizimdir. Tasarımlar gerçek lazerde henüz denenmedi. Önce bir deneme kesin ve malzeme kalınlığını kumpasla ölçüp siteye girin.

## Kullanılan hazır parçalar

opentype.js, clipper-lib, three.js ve Google Fonts yazı tipleri. Bunlar kendi lisanslarına tabidir.
