---
sidebar_position: 1
title: Wikiye Nasıl Katkı Verilir?
---

# Wikiye Nasıl Katkı Verilir?

Nuvereth Wiki'nin tüm sayfaları GitHub'da tutulur. Katkı vermek için bir GitHub hesabın olması yeterli.

## Bir sayfayı düzenlemek

1. Düzenlemek istediğin sayfanın en altındaki **"Bu sayfayı düzenle"** bağlantısına tıkla.
2. GitHub'da sayfanın Markdown dosyası açılır. Değişikliğini yap.
3. Alttaki **Propose changes** butonuna bas, ardından **Create pull request** de.
4. Wiki ekibi değişikliğini inceler. Onaylanırsa birkaç dakika içinde sitede görünür.

## Diller

Wiki oyunun desteklediği dokuz dilin hepsinde yayınlanır: Türkçe (ana dil), İngilizce, Almanca, İspanyolca, Fransızca, İtalyanca, Brezilya Portekizcesi, Japonca ve Basitleştirilmiş Çince. Türkçe sayfalar depodaki `docs/` klasöründe, diğer dillerinkiler `i18n/<dil kodu>/docusaurus-plugin-content-docs/current/` klasöründedir (örnek: İngilizce için `i18n/en/...`). "Bu sayfayı düzenle" bağlantısı her zaman okuduğun dilin dosyasını açar.

Bir sayfayı Türkçe'de değiştirirsen, aynı değişikliği diğer dillere de yansıtmayı unutma. Çevirisi olmayan bir sayfa o dilde Türkçe olarak görünür.

## Yeni sayfa eklemek

Yeni bir karakter, eşya veya düşman sayfası eklemek için ilgili klasördeki **Örnek** sayfayı kopyalayıp doldurabilirsin. Boş şablonlar depodaki `sablonlar/` klasöründe de bulunur.

## Yazım kuralları

- Oyundaki özel adları (Wickling, Wax Seal, bölge ve bekçi adları) oyunda geçtiği gibi bırak. Oyunun resmi çevirileri de bu adları İngilizce kullanır.
- Dosya adlarında Türkçe karakter ve boşluk kullanma: `Kızıl Kılıç` için dosya adı `kizil-kilic.md` olmalı.
- Sayfanın başında, bilgileri özetleyen **Özellik | Bilgi** tablosunu koru.
- Kesin olmayan bilgileri ekleme ya da "doğrulanmadı" diye belirt.
