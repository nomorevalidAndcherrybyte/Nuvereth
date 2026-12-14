# Nuvereth Wiki

Nuvereth oyununun resmi wikisi. [Docusaurus](https://docusaurus.io) ile yapıldı ve GitHub Pages üzerinde yayınlanıyor.

**Site:** https://nomorevalidandcherrybyte.github.io/Nuvereth/

## Klasör yapısı

```
docs/                 Wiki sayfaları (her .md dosyası bir sayfa)
  index.md            Ana sayfa
  oyun-hakkinda/      Genel bakış, hikâye, kontroller
  karakterler/        Karakter sayfaları
  esyalar/            Eşya sayfaları
  dusmanlar/          Düşman ve boss sayfaları
  mekanikler/         Oyun sistemleri
  rehberler/          Rehberler
  katki/              Katkı rehberi
sablonlar/            Yeni sayfa açmak için boş şablonlar
static/img/           Görseller (sayfalarda /img/dosya.png olarak kullanılır)
src/css/custom.css    Renkler ve stil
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
