# KATUJU Indonesia Official Website

Website katalog resmi (*showcase only*) & profil merek Food & Beverage modern untuk **CV Kuliner Makmur Sejahtera** (**KATUJU**, **BARANUSA**, **MAMBUMI**).

Dibangun dengan **Next.js 16 (App Router) + TypeScript**, **Tailwind CSS v4**, **Framer Motion**, **Lenis**, **Lottie**, dan **Lucide React** sesuai `DESIGN.md` dan `PRD.md` v2.0.

## Menjalankan Lokal

```bash
npm install
npm run dev
```

Buka `http://localhost:3000`.

## Build Produksi & Verifikasi

```bash
npx tsc --noEmit
npm run lint
npm run build
npm run start
```

## Konfigurasi Aset & Link Resmi (Fase 0 Sebelum Launch)

Seluruh konfigurasi terpusat pada dua file agar mudah diperbarui tanpa mengubah komponen UI:

1. **`data/site-config.ts`** (atau lewat `.env.local` berdasarkan `.env.example`):
   - `whatsappNumber` & `whatsappNumberDisplay`: nomor WhatsApp resmi admin/B2B.
   - `marketplaces`: URL toko utama Shopee, Tokopedia, dan TikTok Shop.
   - `media.heroImageSrc`: letakkan foto hero di `public/images/hero-rendang.webp`.
   - `media.profileVideo`: letakkan video di `public/video/katuju-profile.mp4` + poster `public/images/video-poster.webp` (atau isi `youtubeEmbedId` untuk embed YouTube privacy-enhanced).
   - `media.publicProfilePdfUrl`: PDF Company Profile versi **publik** (tanpa data finansial/investor internal).

2. **`data/products.ts`**:
   - Berisi 14 SKU awal terverifikasi dari KKI 2026.
   - Lengkapi `weightLabel`, `imageSrc` (`public/images/products/<slug>.webp`), `shopeeUrl`, `fallbackLinks.tokopediaUrl`, dan `fallbackLinks.tiktokShopUrl` per SKU.
   - Konfirmasi merek ritel `Pasta Rendang` (`BARANUSA`) dan daftar SKU `MAMBUMI`.

## Catatan Kerahasiaan Data

Sesuai `PRD.md`, dokumen sumber investasi internal bersifat rahasia dan **tidak** dipublikasikan pada website ini (termasuk proyeksi finansial, skema SPV/NewCo, RAB, simulasi margin, dan nominal transaksi spesifik).
