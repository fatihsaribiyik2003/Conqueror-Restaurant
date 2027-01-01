# Conqueror Karaköy — Modern Restoran Web Sitesi, Mobil QR Menü & Yönetim Paneli

**Meta Astryx Design System (`@astryxdesign/core`)**, **React 19**, **TypeScript**, **Vite** ve **StyleX (`@stylexjs/stylex`)** ile geliştirilmiş; derin zeytin/orman yeşili, koyu espresso, sıcak keten ve fırçalanmış pirinç paletine sahip modern gastronomi platformu.

## Öne Çıkan Özellikler

- **Yüzen Hap (Floating Pill) Üst Menü:** Koyu cam etkili yuvarlak üst gezinti barı, canlı kaydırma ilerleme çizgisi (`ProgressBar`) ve hızlı masa rezervasyonu aksiyonu.
- **Dinamik Ana Sayfa Sahneleri (`/`):**
  - Kaydırma duyarlı (ve manuel kaydırmada otomatik duran) imza tabak vitrin sahnesi.
  - Mutfak vurguları şeridi ve hız ayarlı (`Duraklat`, `Yavaş`, `Normal`, `Hızlı`) kayan tabak galerisi.
  - İnteraktif **"Mutfaktan Sofraya"** HTML5 `<canvas>` akışkan mercek ve mikro-baloncuk dönüşüm tuvali (tıklayınca tam dalga geçişi).
  - Dikey ilerleme çubuklu 4 adımlı mutfak hikayesi (`Günlük Taze Tedarik` → `Usta Hazırlık` → `Taş Fırın & Odun Ateşi` → `Sıcak Sunum`).
  - Kategori filtreli (`Tüm Yorumlar`, `Akşam Yemeği`, `Kahvaltı`, `Özel Davet`) yatay kaydırılabilir müşteri deneyimleri.
- **Mobil Öncelikli Hızlı QR Menü (`/qr-menu` ve `/qr-menu?masa=5`):**
  - Telefon ekranına tam oturan hızlı kabuk, sabit kategori hapları (`Başlangıçlar`, `Ana Yemekler`, `Taş Fırın`, `Tatlılar`, `İçecekler`), anlık arama, porsiyon/alerjen detayları (`Acılı`, `Vejetaryen`, `Glutensiz`), canlı `"Bugün Tükendi"` durumu ve `"Günün Şef Önerisi"` vitrini.
- **Çekmece Menülü Yönetim Paneli (`/admin`):**
  - Mobilde çekmece (`Drawer` & `SideNav`) menülü yönetim arayüzü.
  - Menü kategorisi, yemek/içecek, fiyat (`₺`), fotoğraf ve **"Bugün Stokta / Tükendi"** + **"Günün Şef Önerisi"** anahtarlarını anlık ekleme/düzenleme.
  - Her masa numarası (`Masa 1`, `Masa 2`...) için doğrudan okutulabilir **QR Kod Üretme ve PNG (1024px) / Vektörel SVG İndirme** stüdyosu.
  - Masa rezervasyonları, iletişim talepleri ve rol tabanlı yetki yönetimi (`admin` = Restoran Sahibi, `editor` = Mutfak / Menü Editörü).

## Yerel Çalıştırma ve Kalite Kontrolü

```bash
npm install
npm run dev
```

Üretim derlemesi ve Astryx tasarım sistemi doğrulaması:

```bash
npm run build
npx @astryxdesign/cli doctor --built .
```

## Ücretsiz Yayınlama (Deployment)
Proje herhangi bir sunucu bağımlılığı olmadan ücretsiz yayınlanmaya hazırdır:
- **Vercel (Kredi kartsız ücretsiz):** GitHub reposunu bağlayın (`vercel.json` SPA yönlendirmeleri hazırdır).
- **Firebase Hosting:** `firebase deploy` (`firebase.json` hazırdır).
- **Google Cloud Run / Docker:** Çok aşamalı Nginx `Dockerfile` hazırdır.
