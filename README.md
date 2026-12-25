# Conqueror Istanbul — Meta Astryx Premium Restoran Platformu

**Meta Astryx Design System (`@astryxdesign/core`)**, **React 19**, **TypeScript**, **Vite** ve **StyleX (`@stylexjs/stylex`)** kullanılarak geliştirilmiş 5 sayfalık modern restoran deneyimi.

## Teknoloji ve Tasarım Sistemi
- **UI & Tasarım Sistemi:** Meta Astryx v0.7.27 (`AppShell`, `TopNav`, `Overlay`, `MediaTheme`, `ClickableCard`, `TabList`, `DateInput`, `Selector`, `RadioList`, `Lightbox`, `BottomSheet`, `Dialog`, `Banner`, `Skeleton`)
- **Özel Tema (`conqueror`):** `@astryxdesign/theme-chocolate` temel alınarak `defineTheme` ve `npx @astryxdesign/cli theme build` ile derlenen sıcak krem (`#FAF6EF`), antrasit siyah (`#181512`), mat altın (`#8A6421` / `#D4A857`) ve toprak tonları paleti; **Fraunces** serif başlıklar, **Albert Sans** gövde metinleri ve **Lucide** ikonları.
- **Yönlendirme:** `react-router-dom` (`/` Ana Sayfa, `/menu` Menü & QR Menü, `/hakkimizda` Hakkımızda & Lightbox Galeri, `/rezervasyon` Online Rezervasyon, `/iletisim` İletişim).

## Yerel Çalıştırma

```bash
npm install
npm run dev
```

Uygulama `http://localhost:3000` adresinde açılır. Üretim derlemesi için:

```bash
npm run build
npx @astryxdesign/cli doctor --built .
```

## Canlı Backend ve Harita Bağlantısı
Uygulama varsayılan olarak sahte sunucu kaydı taklidi yapmaz; `src/data/restaurantData.ts` içerisindeki ayrıştırılmış örnek katalog ile çalışır ve form onaylarında önizleme durumunu açıkça belirtir. Canlı bir API veya Google Cloud Run / Firestore servisi bağlamak için `.env` dosyasında şu değişkenleri tanımlamanız yeterlidir:

- `VITE_API_BASE_URL`: `GET /api/menu`, `POST /api/reservations` ve `POST /api/contact` uçlarını sunan servis adresi.
- `VITE_GOOGLE_MAPS_EMBED_KEY`: İletişim sayfasındaki konum çerçevesi için isteğe bağlı Google Maps Embed API anahtarı.
