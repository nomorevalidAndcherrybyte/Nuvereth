# Nuvereth Wiki

Nuvereth oyununun resmi wikisi. [Docusaurus](https://docusaurus.io) ile yapıldı ve GitHub Pages üzerinde yayınlanıyor.

**Site:** https://nomorevalidandcherrybyte.github.io/Nuvereth/

## Diller

Türkçe ana dildir ve kök adreste açılır. Diğer diller kendi adreslerinde yayınlanır ve sağ üstteki dil menüsünden seçilir:

| Dil | Adres | Dosyalar |
| --- | --- | --- |
| Türkçe | `/Nuvereth/` | `docs/` |
| English | `/Nuvereth/en/` | `i18n/en/` |
| Deutsch | `/Nuvereth/de/` | `i18n/de/` |
| Español | `/Nuvereth/es/` | `i18n/es/` |
| Français | `/Nuvereth/fr/` | `i18n/fr/` |
| Italiano | `/Nuvereth/it/` | `i18n/it/` |
| Português (Brasil) | `/Nuvereth/pt-BR/` | `i18n/pt-BR/` |
| 日本語 | `/Nuvereth/ja/` | `i18n/ja/` |
| 简体中文 | `/Nuvereth/zh-Hans/` | `i18n/zh-Hans/` |

Her dilin sayfaları `i18n/<dil>/docusaurus-plugin-content-docs/current/` altında, `docs/` ile aynı klasör yapısındadır. Kenar menüsü kategorileri `current.json`, üst menü ve alt bilgi `docusaurus-theme-classic/` dosyalarında çevrilir. Yeni bir dil eklemek için `docusaurus.config.js` içindeki dil listesine ekleyip `i18n/<dil>/` klasörünü oluşturmak yeterli.

## Klasör yapısı

```
docs/                 Türkçe wiki sayfaları (her .md dosyası bir sayfa)
i18n/                 Diğer dillerin çevirileri
  index.md            Ana sayfa
  oyun-hakkinda/      Genel bakış, hikâye, kontroller
  karakterler/        Karakter sayfaları
  esyalar/            Eşya sayfaları
  dusmanlar/          Düşman ve boss sayfaları
  mekanikler/         Oyun sistemleri
  rehberler/          Rehberler
  katki/              Katkı rehberi (sitede yayınlanmaz)
sablonlar/            Yeni sayfa açmak için boş şablonlar
static/img/           Görseller (sayfalarda /img/dosya.png olarak kullanılır)
src/css/custom.css    Renkler ve stil
src/components/Gece/  Ana sayfa, bölge, bekçi ve Canavar Defteri sayfalarının görünümü
src/data/             Bu sayfaların okuduğu bilgiler (odalar, canavarlar, can değerleri)
docusaurus.config.js  Site ayarları (başlık, menü, alt bilgi)
```

## Yeni sayfa eklemek

1. `sablonlar/` içinden uygun şablonu kopyala.
2. İlgili `docs/` klasörüne, Türkçe karakter ve boşluk içermeyen bir adla koy (örnek: `docs/karakterler/kizil-sovalye.md`).
3. Doldur ve `main` dalına gönder. Site birkaç dakika içinde kendiliğinden güncellenir.

Kenar menüsü klasörlerden otomatik oluşur, ayrıca bir yere eklemen gerekmez.

## Bilgisayarında önizleme (isteğe bağlı)

Node.js 20 veya üzeri gerekir.

```bash
npm install
npm start
```

## Güncellemeler (yama notları)

Yeni bir yama notu için `guncellemeler/` klasörüne `YYYY-AA-GG-kisa-ad.md` adında bir dosya ekle
(örnek: `guncellemeler/2026-12-15-wiki-acildi.md`). Diğer dillerdeki karşılıkları
`i18n/<dil>/docusaurus-plugin-content-blog/` altına aynı adla konur. Bir dilde karşılığı yoksa o dilde Türkçesi görünür.

## Spoiler perdesi

Sürpriz bilgileri bulanık bir kutuya koymak için:

```md
:::spoiler[Son bekçi]
Gizli içerik burada.
:::
```

Kutu tıklanınca açılır; kapalıyken ekran okuyucular ve klavye içeriğe girmez.

## Bölge, bekçi ve Canavar Defteri sayfaları

Bu sayfalar `src/components/Gece/` içindeki parçalarla çizilir. Metinler yine sayfa dosyalarındadır (`docs/bolgeler/`, `docs/dusmanlar/bekciler/` ve `i18n/` içindeki karşılıkları); ortak bilgiler ise tek yerdedir:

- `src/data/oyun.json`: bölgelerin odaları, odalardaki canavarlar ve bekçilerin can değerleri. Burada değişen bir sayı dokuz dilde birden değişir.
- `src/data/defter/<dil>.json`: Canavar Defteri'ndeki ad, hikâye ve zayıf yan metinleri.
- `src/components/Gece/strings.js`: düğme ve başlık metinlerinin çevirileri.
