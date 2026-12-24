# Product Requirements Document (PRD) — Website Resmi KATUJU Indonesia

**Versi:** 2.0 (Retouch: Katalog Eksternal, Video Profil & Tema Modern F&B)  
**Tanggal:** 24 Desember 2026  
**Entitas:** CV Kuliner Makmur Sejahtera (Merek: **KATUJU**, **BARANUSA**, **MAMBUMI**)  
**Referensi Utama:** Company Profile KATUJU (November 2026) & Profil Karya Kreatif Indonesia (KKI 2026)  
**Tagline Visi:** *"Indonesia Spicing The World"*

---

## 1. Ringkasan Eksekutif

Website resmi KATUJU Indonesia dirancang sebagai **website katalog & profil merek Food & Beverage (F&B) modern** dengan pendekatan *dual-purpose*:
1. **Katalog Produk Ritel (B2C — *Showcase Only*):** Tidak membangun sistem keranjang belanja (*cart*), checkout, atau *payment gateway* internal. Seluruh produk ditampilkan sebagai **katalog interaktif yang menggugah selera**, di mana setiap tombol beli langsung mengarahkan (*redirect*) pengunjung ke **halaman produk di Shopee**, dilengkapi opsi kanal cadangan (**Tokopedia / TikTok Shop**) sebagai antisipasi, serta **CTA WhatsApp** untuk pemesanan cepat, *hampers*, atau pertanyaan stok.
2. **Video Profil & Institutional Credibility Hub (B2B / B2G / Ekspor):** Dibuka dengan *hero* F&B yang kuat diikuti langsung oleh **Video Profil Perusahaan (Brand Film)** tepat saat pengunjung melakukan *scroll* pertama, lalu menampilkan teknologi *hot chain* retort (±121°C), enam sertifikasi keamanan pangan, rekam jejak pengadaan pemerintah (Kemensos, BNPB, e-Katalog LKPP), dan formulir *inquiry* (RFQ) untuk kemitraan B2B/Ekspor.

### Catatan Kerahasiaan Data Sumber (Wajib Dikonfirmasi)
Dokumen sumber *Company Profile KATUJU (November 2026)* berstatus **`Strictly Private & Confidential`** karena memuat proposal investasi dan proyeksi finansial. Data berikut **TIDAK boleh ditampilkan secara publik** di website tanpa izin tertulis dari pihak KATUJU:
- Skema *setup* SPV/NewCo, kendali keuangan investor, dan proyeksi volume/omzet masa depan (mis. proyeksi 2025P, simulasi margin kontribusi bumbu haji Rp27.200/kg, simulasi nilai Rp6,6 M camp tambang).
- Rincian RAB pabrik referensi Bandung, nominal biaya sertifikasi ulang (Rp300 juta), dan detail internal kontrak/negosiasi yang belum dipublikasikan.
- Data finansial spesifik nilai transaksi (mis. Rp14,8 miliar Kemensos) perlu konfirmasi apakah boleh disebut sebagai *social proof* publik atau cukup ditulis jumlah kemasannya (222.860 kemasan).

---

## 2. Tujuan Produk & Masalah yang Diselesaikan

| Masalah Saat Ini | Solusi melalui Website Baru | Indikator Keberhasilan |
|---|---|---|
| Informasi produk & profil tersebar di KKI, marketplace, PDF investor, dan media sosial. | Satu *hub* resmi bergaya F&B modern yang menyatukan katalog 3 lini merek (**KATUJU**, **BARANUSA**, **MAMBUMI**) dan profil perusahaan. | Pengunjung menemukan katalog & profil sertifikasi dalam ≤ 2 klik. |
| Pengunjung belum langsung merasakan kualitas & cerita autentik KATUJU saat baru masuk website. | Penempatan **Video Profil KATUJU** tepat setelah Hero (*scroll pertama*) untuk membangun selera dan kepercayaan secara instan. | Tingkat klik putar (*video play rate*) ≥ 25% dari total sesi. |
| Risiko friksi atau beban operasional jika memaksakan checkout internal di website. | Fokus **katalog saja**: CTA utama *direct link* ke **Shopee**, cadangan **Tokopedia / TikTok Shop**, dan **CTA WhatsApp** (*fallback* & grosir). | CTR klik tombol Shopee / WhatsApp dari halaman katalog optimal. |
| Pembeli institusional (B2B/B2G/Ekspor) butuh bukti kredibilitas & kapasitas produksi. | Halaman khusus B2B/Makloon & Ekspor yang menyoroti teknologi retort, sertifikasi, dan alur *inquiry* terstruktur (RFQ). | Peningkatan jumlah *inquiry* B2B/Makloon/Ekspor berkualitas per bulan. |

---

## 3. Target Audiens & User Personas

1. **Konsumen Ritel (B2C) — *Practical Food Lover & Traveler***  
   Mencari lauk rendang autentik Padang yang praktis untuk stok rumah, bekal perjalanan, umrah/haji, atau *hampers* hadiah. Butuh foto yang menggugah selera, harga jelas, info halal/BPOM, dan tombol *direct* ke produk di Shopee (atau Tokopedia/TikTok Shop & WhatsApp bila perlu).
2. **Buyer Korporat & Brand Owner (B2B / Makloon & HORECA)**  
   Pelaku katering, restoran, ritel modern, atau brand kuliner yang mencari jasa makloon (*private label*/OEM) atau pasokan bumbu pasta curah (*Baranusa*) dan sambal (*Mambumi*). Butuh melihat video profil fasilitas, spesifikasi kemasan, sertifikasi, dan formulir RFQ / tombol WhatsApp B2B.
3. **Instansi Pemerintah & Lembaga Kemanusiaan (B2G)**  
   Tim pengadaan kementerian (Kemensos, Kemenhaj, BNPB/BPBD, program MBG) yang memverifikasi legalitas, status tayang e-Katalog LKPP, dan kapasitas kirim skala besar.
4. **Importir & Distributor Global (Ekspor / Haji & Umrah)**  
   Mitra dari Arab Saudi, Timur Tengah, ASEAN, China, dan Eropa (khususnya produk *rendang vegan*). Butuh dukungan bahasa Inggris (`EN`), kejelasan kepatuhan ekspor (Halal, HACCP, ISO 22000, SKP-KKP), dan jalur kontak ekspor langsung.

---

## 4. Arsitektur Informasi & Sitemap

Navigasi utama pada **Floating Pill Navbar** dijaga ringkas (5 menu + 1 tombol CTA utama) agar bersih dan *modern*:

1. **Beranda (`/`)** — Urutan aliran visual yang terfokus pada *storytelling* F&B:
   - **Hero Editorial F&B:** Headline menggugah selera, foto/visual utama rendang & rempah, CTA ganda (*Lihat Katalog* & *Chat WhatsApp*).
   - **Video Profil Section *(Tepat setelah scroll dari Hero)*:** Frame sinematik *rounded* dengan efek *smooth scroll-expand*, menampilkan video profil KATUJU (cerita brand, proses memasak higienis, teknologi retort, hingga jangkauan ekspor).
   - **Trust Metrics Strip:** 4 metrik publik terverifikasi (`2017`, `600rb+` Porsi, `9` Mitra Makloon, `6` Sertifikasi).
   - **Bento Grid 3 Lini Merek:** **KATUJU**, **BARANUSA**, **MAMBUMI**.
   - **Katalog Produk Pilihan:** Filter *pill chips*, kartu produk F&B *rounded*, tombol langsung ke **Shopee**, opsi kanal cadangan (**Tokopedia / TikTok Shop**), dan **WhatsApp**.
   - **Hot Chain vs Cold Chain Toggle:** Edukasi interaktif teknologi retort ±121°C tanpa pengawet.
   - **Sertifikasi, Penghargaan & Media:** Sorotan Halal/BPOM/SNI/HACCP/ISO 22000/SKP-KKP, *Gordon Ramsay: Uncharted (Nat Geo)*, dan buku *"The Origin of Rendang"*.
   - **Banner CTA B2B & WhatsApp.**
2. **Katalog (`/produk`)** — Seluruh produk 3 merek (*showcase only*), filter kategori (*pill chips*), pencarian instan, detail produk (`/produk/[slug]`) dengan tombol **Beli di Shopee**, tautan cadangan **Tokopedia / TikTok Shop**, dan **Pesan via WhatsApp**.
3. **Tentang Kami (`/tentang`)** — Cerita berdiri sejak 2017 di Padang, visi *Indonesia Spicing The World*, *timeline* 2017–2026, tim manajemen, dan galeri diplomasi kuliner.
4. **Teknologi & Mutu (`/teknologi-mutu`)** — Penjelasan *hot chain* retort (±121°C) vs *cold chain*, visualisasi 9 tahap alur produksi satu arah higienis, dan daftar sertifikasi lengkap.
5. **B2B & Ekspor (`/b2b-ekspor`)** — Solusi **Makloon/OEM**, **HORECA/Katering**, **B2G & e-Katalog LKPP**, serta **Ekspor & Haji/Umrah**, dilengkapi form **RFQ** dan opsi *quick chat* WhatsApp.
6. **Kontak (`/kontak`)** — Alamat resmi Padang (`Jl. Lolong Karan No. 24, Sungai Sapih, Kec. Kuranji, Kota Padang, Sumatera Barat 25159`), WhatsApp, email bisnis, Instagram `@katuju_id`, Shopee, Tokopedia, dan peta lokasi.
7. **Halaman Legal & Utility** — Kebijakan Privasi (`/privasi`), Syarat & Ketentuan (`/syarat-ketentuan`), dan FAQ (`/faq`).

---

## 5. Kebutuhan Fungsional (Functional Requirements)

Prioritas: **P0** (Wajib MVP), **P1** (Sangat Disarankan / Fase 1.5), **P2** (Pengembangan Lanjutan).

| ID | Modul | Deskripsi Fitur | Prioritas | Keterangan / Aturan |
|---|---|---|---|---|
| **FR-01** | Floating Pill Navbar | Navbar *rounded-full* melayang dengan *active pill* halus, switcher `ID / EN`, CTA *pill* **WhatsApp / RFQ**, dan mobile drawer *rounded*. | P0 | Tanpa ikon keranjang (*no cart*). |
| **FR-02** | Hero F&B | Hero *split editorial* bernuansa kuliner hangat dengan foto utama berkualitas tinggi, CTA ke Katalog & WhatsApp, dan animasi masuk yang *smooth*. | P0 | Menghormati *prefers-reduced-motion*. |
| **FR-03** | **Video Profil KATUJU** | Section kedua tepat setelah Hero. Mendukung *rounded cinematic frame*, efek *scroll-scale* halus, *custom poster image*, tombol *Play* besar, *muted ambient preview* (opsional) atau *click-to-play* inline/lightbox dengan audio & kontrol penuh. | P0 | Mendukung *self-hosted MP4/WebM* terkompresi atau *embed* YouTube/Vimeo bebas iklan (*privacy-enhanced*). |
| **FR-04** | Katalog Produk (*Showcase Only*) | Menampilkan katalog 3 merek dengan filter *pill chips*, pencarian real-time, badge varian (*Best Seller, Vegan, Kids, Hampers*), dan harga referensi Rupiah. | P0 | **Tidak ada keranjang / checkout internal.** |
| **FR-05** | Detail Produk & Multi-Channel Redirect | Menampilkan foto produk, deskripsi menggugah selera, komposisi, cara penyajian (*cukup dihangatkan*), info alergen, umur simpan, dan blok tombol beli: **1) Utama: Direct Link Produk di Shopee**, **2) Cadangan: Tokopedia / TikTok Shop** (*fallback* bila link Shopee berubah/habis), **3) CTA WhatsApp** (dengan pesan otomatis berisi nama produk). | P0 | Semua link eksternal wajib `target="_blank" rel="noopener noreferrer"`. |
| **FR-06** | Floating WhatsApp Button | Tombol mengambang (*rounded-full*) di pojok kanan bawah untuk akses cepat chat admin/order/B2B dari halaman mana pun, dengan teks *pre-filled* sesuai halaman yang sedang dibuka. | P0 | Disembunyikan saat modal video/detail sedang terbuka. |
| **FR-07** | Modul Edukasi Retort | *Segmented pill toggle* **Hot Chain (Retort)** vs **Cold Chain (Frozen)** + diagram alur 9 langkah produksi satu arah. | P0 | — |
| **FR-08** | Trust & Sertifikasi | Daftar 6+ sertifikasi (Halal, BPOM, SNI, HACCP, ISO 22000, SKP-KKP) beserta logo penghargaan & liputan media. | P0 | Konfirmasi izin pratinjau dokumen sertifikat. |
| **FR-09** | Formulir RFQ B2B/Ekspor | Form *inquiry* terstruktur (Nama, Instansi, Negara, Kategori Layanan, Estimasi Volume, Pesan) + tombol alternatif **Kirim via WhatsApp**. | P0 | Dilengkapi validasi & proteksi anti-spam. |
| **FR-10** | Multi-Bahasa (`ID / EN`) | Translasi konten inti dan katalog untuk pasar ekspor (Arab Saudi, China, ASEAN, Eropa). | P1 | Opsional `AR` (RTL) bila diperlukan. |
| **FR-11** | Manajemen Katalog & Link (CMS) | CMS ringan (mis. Sanity / Notion-to-Web / file config JSON) agar tim KATUJU mudah memperbarui link produk Shopee/Tokopedia/TikTok Shop, harga referensi, dan status *Sold Out / Ready* tanpa edit kode. | P1 | Penting untuk perawatan link marketplace (*jaga-jaga* bila URL berubah). |
| **FR-12** | Unduh Company Profile Publik | Tombol unduh PDF *Company Profile* versi **Publik** (tanpa data finansial/investor). | P1 | Menunggu file PDF publik dari KATUJU. |

### Out of Scope (Sengaja Tidak Dibangun)
- **Keranjang Belanja (*Shopping Cart*), Checkout, Hitung Ongkir Otomatis, dan Payment Gateway Internal.**
- **Sistem Akun/Login Konsumen & Riwayat Pesanan di Website.**
- **Integrasi Real-Time Point of Sale (POS) / ERP Gudang.** *(Semua transaksi ritel diproses langsung melalui Shopee, kanal cadangan marketplace, atau WhatsApp Admin.)*

---

## 6. Spesifikasi Format Link & CTA Produk (Untuk Tim Teknis)

Setiap entri produk di katalog wajib memiliki struktur tautan berikut:
```json
{
  "slug": "rendang-daging-slice-katuju",
  "name": "Rendang Daging Slice Katuju",
  "brand": "KATUJU",
  "price": 85000,
  "shopeeUrl": "https://shopee.co.id/...",
  "fallbackLinks": {
    "tokopediaUrl": "https://tokopedia.com/...",
    "tiktokShopUrl": "https://shop-id.tokopedia.com/..."
  },
  "whatsappMessage": "Halo KATUJU, saya tertarik memesan *Rendang Daging Slice Katuju* (Rp 85.000). Apakah stok tersedia?"
}
```
- **Aturan Perilaku Tombol:**
  - Jika `shopeeUrl` tersedia: tombol utama berwarna *Shopee/Terracotta* menampilkan **"Beli di Shopee ↗"**.
  - Jika `tokopediaUrl` / `tiktokShopUrl` tersedia: tampilkan sebagai tombol *pill* sekunder kecil (*"Tokopedia"*, *"TikTok Shop"*) di bawah/samping tombol utama sebagai jalur cadangan.
  - Tombol **"Tanya via WhatsApp"** selalu tersedia untuk *fallback*, pesanan dalam jumlah banyak (*hampers*/grosir), atau bila suatu produk belum memiliki link marketplace.

---

## 7. Data Katalog Awal (Terverifikasi dari KKI 2026)

Data bersumber dari halaman resmi KKI (`karyakreatifindonesia.co.id`). Field `[Konfirmasi]` perlu dilengkapi oleh pihak KATUJU sebelum *launch*.

| No | Nama Produk | Lini Merek | Kategori | Harga Referensi | Link Shopee | Berat / Gramasi |
|---|---|---|---|---|---|---|
| 1 | Rendang Daging Slice Katuju | KATUJU | Daging | Rp 85.000 | `[Link Produk]` | `[Konfirmasi]` |
| 2 | Rendang Meatball Katuju | KATUJU | Daging | Rp 85.000 | `[Link Produk]` | `[Konfirmasi]` |
| 3 | Rendang Daging Suwir Katuju | KATUJU | Daging | Rp 80.000 | `[Link Produk]` | `[Konfirmasi]` |
| 4 | Rendang Paru Katuju | KATUJU | Daging / Jeroan | Rp 80.000 | `[Link Produk]` | `[Konfirmasi]` |
| 5 | Rendang Ayam Katuju | KATUJU | Unggas | Rp 70.000 | `[Link Produk]` | `[Konfirmasi]` |
| 6 | Rendang Lokan | KATUJU | Hasil Laut | Rp 70.000 | `[Link Produk]` | `[Konfirmasi]` |
| 7 | Rendang Tuna | KATUJU | Hasil Laut | Rp 70.000 | `[Link Produk]` | `[Konfirmasi]` |
| 8 | Rendang Jamur | KATUJU | Vegan / Nabati | Rp 55.000 | `[Link Produk]` | `[Konfirmasi]` |
| 9 | Rendang Jengkol | KATUJU | Tradisional / Nabati | Rp 55.000 | `[Link Produk]` | `[Konfirmasi]` |
| 10 | Rendang Jantung Pisang | KATUJU | Vegan / Nabati | Rp 55.000 | `[Link Produk]` | `[Konfirmasi]` |
| 11 | Pasta Rendang | BARANUSA* | Bumbu Pasta | Rp 45.000 | `[Link Produk]` | `[Konfirmasi]` |
| 12 | Rendang Ayam For Kids | KATUJU | Seri Anak | Rp 40.000 | `[Link Produk]` | `[Konfirmasi]` |
| 13 | Rendang Daging For Kids | KATUJU | Seri Anak | Rp 45.000 | `[Link Produk]` | `[Konfirmasi]` |
| 14 | Hampers Rendang | KATUJU | Hampers | Rp 210.000 | `[Link Produk]` | `[Isi Paket?]` |

*\*Catatan: Perlu konfirmasi merek Pasta Rendang ritel serta kelengkapan SKU **BARANUSA** dan **MAMBUMI**.*

---

## 8. Kebutuhan Non-Fungsional (NFR)

1. **Performa & Strategi Loading Video Profil:**
   - Target Core Web Vitals: `LCP ≤ 2.5s`, `INP ≤ 200ms`, `CLS ≤ 0.1` pada jaringan 4G.
   - **Wajib** menampilkan gambar *poster* ringan (`WebP`/`AVIF`) sebelum video diputar; *file* video tidak boleh menghambat *initial render* Hero (`preload="none"` atau `metadata` hingga mendekati *viewport*).
   - Resolusi ideal video profil: 1080p MP4 (H.264/WebM), durasi **45–90 detik**, ukuran terkompresi optimal (≤ 15–20 MB jika *self-hosted*) atau di-host melalui CDN video/YouTube *privacy-enhanced embed*.
   - Animasi `.lottie` ≤ 40 KB per file, *lazy-loaded*.
2. **Aksesibilitas (WCAG 2.1 Level AA):**
   - Kontras teks ≥ `4.5:1`.
   - Video profil wajib memiliki opsi *mute/unmute*, *pause/play*, dan disarankan memakai *subtitle* (`ID`/`EN`).
   - Menghormati `prefers-reduced-motion: reduce` (mematikan *parallax*, *scroll-scale* video, dan animasi Lottie looping).
3. **SEO & Discoverability:**
   - Structured Data (`JSON-LD`): `Organization`, `Product` (mengarahkan `url` ke katalog/marketplace), `VideoObject` (untuk Video Profil), dan `FAQPage`.
   - OpenGraph & Twitter Card agar tautan website tampil menarik saat dibagikan di WhatsApp/Instagram.
4. **Keamanan & Analitik:**
   - HTTPS wajib, sanitasi form RFQ + Cloudflare Turnstile.
   - Event tracking GA4 / Plausible untuk memantau: klik `play_profile_video`, klik `click_shopee_product`, klik `click_fallback_marketplace`, klik `click_whatsapp_cta`, dan `submit_rfq_form`.

---

## 9. Rekomendasi Tech Stack

| Layer | Rekomendasi | Alasan Pemilihan |
|---|---|---|
| **Framework Frontend** | **Next.js (App Router) + TypeScript** atau **Astro** | Sangat cepat, ringan, ideal untuk website katalog statis/ISR dengan SEO tinggi. |
| **Styling** | **Tailwind CSS v4** | Eksekusi rapi untuk *design tokens* F&B modern (`rounded`, pill navbar, palet warna). |
| **Animasi Smooth & Lottie** | **Framer Motion** + **Lenis** *(opsional smooth scroll)* + **`@lottiefiles/dotlottie-react`** | Menghasilkan transisi *smooth scroll-expand* pada Video Profil, *shared layout pill* navbar, dan animasi `.lottie` ringan. |
| **Ikonografi** | **Lucide React** | Konsisten, ringan, modern. |
| **CMS Ringan (Opsional)** | **Sanity** / **Supabase** / **Data JSON Git** | Memudahkan tim memperbarui link Shopee/Tokopedia & harga produk sewaktu-waktu. |
| **Hosting & CDN** | **Vercel / Cloudflare Pages** | Edge CDN global yang cepat untuk pengunjung Indonesia maupun luar negeri. |

---

## 10. Roadmap Rilis

- **Fase 0 — Pengumpulan Aset & Konfirmasi (±1 Minggu):** Mengumpulkan **video profil KATUJU** (dan *thumbnail/poster*), link produk Shopee/Tokopedia/TikTok Shop per SKU, nomor WhatsApp resmi, logo vektor, foto studio produk, serta persetujuan data publik.
- **Fase 1 — MVP Website Katalog & Video Profil (±2–3 Minggu):** Pembangunan seluruh halaman sesuai `design.md` (Hero F&B, Video Profil *scroll-reveal*, Katalog *showcase-only* dengan redirect Shopee/fallback + CTA WA, Teknologi Retort, B2B RFQ), optimasi animasi & SEO.
- **Fase 2 — Multi-Bahasa & CMS Link Manager (±1–2 Minggu):** Versi bahasa Inggris (`EN`), CMS untuk edit link marketplace & *leads* RFQ, serta artikel resep (*optional*).
