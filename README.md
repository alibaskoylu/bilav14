# Bila Tarım · Admin Entegrasyonu (Güncel)

Bu paket, ana tasarımı bozmadan **sağ üstte Admin Paneli** butonu ekler ve `admin.html` üzerinden
Supabase tabanlı ürün/kategori yönetimi sağlar.

## Dosyalar
- `FINALPROJE_STRICT_MODERN_FITSCREEN_FIYAT100_MODERN.html` — Ana sayfa (tasarım korunur, sağ üstte **Admin Paneli** butonu var)
- `admin.html` — Şifresiz admin paneli (ürün/kategori ekle, sil, düzenle)
- `supabase.js` — Supabase istemci kurulumu
- `admin.js` — CRUD işlemleri (**subtitle** desteği dahil)
- `index.js` — Ana sayfada kategori ve ürünleri çeker, ürün kartlarını **resim + isim + alt başlık + fiyat** olarak gösterir, karta tıklanınca **popup/banner** açar.

## Supabase
- URL: `https://iwnhakegtvwfdisruogr.supabase.co`
- ANON KEY: `...`

### Tablo Şeması
```
categories: id (int, PK), name (text)
products  : id (int, PK), name (text), subtitle (text), price (numeric), description (text), image_url (text), category_id (int, FK->categories.id)
```
> Not: Görsel için URL önerilir. Dosya seçilirse resim **base64** olarak `image_url` alanına kaydedilir (pratik çözüm).

## Kurulum
1) Bu klasörü aynen GitHub deposuna yükleyin.
2) Vercel'de depoyu import edin.
3) Canlıda güvenlik için **RLS/Auth** ayarlayın, şifresiz paneli kapatın.
