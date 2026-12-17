# Conqueror Restaurant — Yapılacaklar Listesi ve Yol Haritası (Roadmap)

Bu belge projenin mevcut tamamlanan Faz 1 altyapısını ve sıradaki Faz 2 geliştirme adımlarını takip etmek için oluşturulmuştur.

## Faz 1 — Tamamlanan Temel Altyapı (Mevcut Durum)
- [x] GitHub Reposu bağlantısı (`Conqueror-Restaurant`)
- [x] Next.js 15 (App Router) + React 19 + TypeScript + Tailwind CSS kurulumu
- [x] Resmi Google Cloud Firestore (`@google-cloud/firestore`) serverless veritabanı katmanı ve hata önleyici yerleşik yedek katalog mekanizması
- [x] Mobil öncelikli (mobile-first) profesyonel dijital menü arayüzü (yapışkan kategoriler, anlık arama, diyet/alerjen etiketleri, ürün detay çekmecesi ve masa seçim listesi)
- [x] URL üzerinden masa numarası karşılama desteği (`/menu?masa=1` veya `/?masa=1`)
- [x] Google Cloud Run tam uyumlu `Dockerfile` (`PORT=8080`, `standalone`), `.dockerignore`, `.gcloudignore` ve `cloudbuild.yaml`

---

## Faz 2 — Sıradaki Yapılacaklar Listesi (QR Kod & Yönetim)
- [ ] **QR Menü Üretim ve Masa Kartı Modülü:**
  - Her masa için otomatik QR kod üretimi (`/menu?masa=1`, `/menu?masa=2` vb.)
  - Restoran logosu entegreli, yüksek çözünürlüklü yazdırılabilir (SVG / PNG / PDF) QR masa kartı indirme ekranı
  - Telefon kamerasından QR okutulduğunda ilgili masanın karşılama ekranına doğrudan yönlendirme testi
- [ ] **Yönetim (Admin) Paneli:**
  - Google Cloud / Firebase Authentication ile yetkili yönetici girişi
  - Kategori ekleme/sıralama, ürün fiyatlarını güncelleme, yeni ürün ekleme ve anlık "Tükendi" anahtarı
- [ ] **Google Cloud Storage Görsel Yükleme:**
  - Admin panelinden yüklenen yemek görsellerinin doğrudan Google Cloud Storage üzerinde barındırılması
- [ ] **Çoklu Dil ve Turist Modu:**
  - Türkçe / İngilizce / Almanca / Arapça dil geçişi
- [ ] **Masa İçi Etkileşim (İsteğe Bağlı):**
  - QR okutulan masadan tek tuşla "Garson Çağır" veya "Hesap İste" bildirimi
