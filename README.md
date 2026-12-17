# Conqueror Restaurant

**Google Cloud Run** ve **Google Cloud Firestore** serverless mimarisi için sıfırdan geliştirilmiş, mobil öncelikli profesyonel dijital restoran menü platformu.

## Teknoloji Yığını
- **Framework:** Next.js 15 (App Router, `output: "standalone"`) & React 19
- **Dil:** TypeScript (Strict Mode)
- **Serverless Veritabanı:** Resmi `@google-cloud/firestore` (Google Cloud IAM / Application Default Credentials uyumlu)
- **Arayüz:** Tailwind CSS v4 & Lucide Icons (Mobil QR Menü ergonomisine özel tasarım)
- **Serverless Sunucu:** Google Cloud Run (`PORT=8080`, `0.0.0.0`, Multi-stage Node 22 Alpine `Dockerfile`)

## Yerel Geliştirme

```bash
npm install
npm run dev
```

Tarayıcıdan `http://localhost:3000` veya masa simülasyonu için `http://localhost:3000/menu?masa=4` adresini açabilirsiniz.

## Google Cloud Console (`console.cloud.google.com`) Üzerinden Yayınlama

1. **Google Cloud Console > Cloud Run** sayfasına gidin ve **Create Service (Hizmet Oluştur)** seçeneğine tıklayın.
2. **Continuously deploy from a repository (Bir depodan sürekli dağıt)** seçeneğini işaretleyip GitHub hesabınızdan `fatihsaribiyik2003/Conqueror-Restaurant` reposunu seçin.
3. Build Type olarak **Dockerfile** (`/Dockerfile`) seçin.
4. Authentication bölümünde herkese açık olması için **Allow unauthenticated invocations** seçeneğini işaretleyin ve **Create** butonuna basın.
5. *(İsteğe Bağlı Canlı Veritabanı)* **Google Cloud Console > Firestore** menüsünden `(default)` Native modda veritabanınızı oluşturun. Ardından Cloud Run ortam değişkenlerine `ENABLE_FIRESTORE=true` ve `ADMIN_SEED_TOKEN=<gizli-anahtar>` ekleyip `POST /api/menu/seed` ucunu çağırarak başlangıç menüsünü Firestore'a tek adımda aktarabilirsiniz. Firestore henüz oluşturulmamışsa bile sistem hata vermez; yerleşik katalog üzerinden kesintisiz çalışır.

## Yol Haritası ve Yapılacaklar (QR Kod Faz 2)
Sonraki aşamada eklenecek QR kod üretici ve yönetim paneli maddeleri için [ROADMAP.md](./ROADMAP.md) dosyasına göz atabilirsiniz.
