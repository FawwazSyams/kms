# Design System & UI/UX Specification (`design.md`) — KATUJU Indonesia

**Versi:** 2.0 (Retouch: Modern F&B Culinary Theme, Video Profil *Post-Hero*, Katalog Redirect Shopee & Smooth Rounded Motion)  
**Arah Kreatif:** *Modern Minang Food & Beverage Showcase*  
**Karakter Visual:** Menggugah selera, hangat, taktil, halus (*smooth*), modern, dan berwibawa — memadukan estetika restoran/brand F&B kontemporer dengan kredibilitas manufaktur pangan halal (B2G/Ekspor).  
**Referensi Identitas Asli:** Company Profile KATUJU (*Deep Heritage Navy* & *Burnished Gold*, ornamen mahkota Minang) + atmosfer kemasan ritel (*rich maroon/terracotta*, rempah segar, kayu hangat, anyaman bambu).

---

## 1. Prinsip Desain & Aturan Anti-AI-Slop

Website ini mengadopsi estetika F&B modern terkini (**floating pill navbar**, **generous rounded corners**, **video profil sinematik setelah Hero**, **smooth scroll & spring motion**, serta **animasi Lottie fungsional**) dengan standar ketat **Anti-AI-Slop**.

### Lakukan (Do)
- **Atmosfer F&B yang menggugah selera:** Prioritaskan fotografi makanan *close-up*, tekstur bumbu rendang, rempah hangat, dan ruang bernapas (*whitespace*) di atas kanvas *Warm Cream* (`#FAF8F5`) agar warna merah-cokelat rendang terlihat hidup.
- **Katalog bersih tanpa kerumitan checkout:** Setiap kartu produk berfokus pada visual makanan, nama, harga referensi, dan tombol aksi *pill* tegas: **Beli di Shopee**, tautan cadangan (*Tokopedia/TikTok Shop*), dan **CTA WhatsApp**.
- **Video profil sebagai pusat perhatian kedua:** Tepat setelah *scroll* pertama dari Hero, hadirkan *showcase* **Video Profil KATUJU** ber-radius besar dengan animasi *expand* yang sangat halus.
- **Gerakan *smooth* seperti mentega (*buttery motion*):** Semua transisi memakai kurva *deceleration* lembut (`cubic-bezier(0.22, 1, 0.36, 1)`) atau *spring* teredam — terasa mahal, tenang, dan organik.

### Dilarang (Don't — Anti-AI-Slop Checklist)
- **NO** gradien ungu/biru/pink neon, efek *cyberpunk*, atau *glowing blob* abstrak.
- **NO** *glassmorphism* berlebihan pada semua kartu (cukup di *floating pill navbar*, *video play pill*, dan *badge* tipis di atas foto).
- **NO** tampilan keranjang belanja palsu atau *pop-up countdown* diskon murah yang merusak citra brand premium.
- **NO** foto makanan/kemasan buatan AI generik untuk menggantikan produk asli KATUJU.

---

## 2. Sistem Warna F&B (Color Tokens)

Palet ini menyatukan identitas resmi KATUJU dengan kehangatan psikologi warna **Food & Beverage** yang membangkitkan selera, sekaligus menjaga rasio kontras teks **≥ 4.5:1 (WCAG 2.1 AA)**.

| Token CSS / Tailwind | Hex | Peran Penggunaan di Tema F&B |
|---|---|---|
| `--color-navy-950` | `#071526` | Footer gelap, latar *dark vignette* video lightbox. |
| `--color-navy-900` | `#0B1F3A` | Warna jangkar merek (Company Profile PDF), heading di latar terang, section *Hot Chain vs Cold Chain* & B2B/Ekspor. |
| `--color-navy-700` | `#1E3A5F` | Hover state tombol navy, teks sekunder bernuansa elegan. |
| `--color-spice-700` | `#9A2B1D` | **Aksen Utama F&B (Rendang Terracotta):** Membangkitkan selera, digunakan untuk highlight Hero, badge *Best Seller*, dan CTA belanja. |
| `--color-spice-600` | `#B83726` | Hover state tombol *Rendang Terracotta*. |
| `--color-shopee-600` | `#EE4D2D` | Opsional aksen mikro khusus ikon/tombol **"Beli di Shopee"** agar dikenali seketika oleh pengguna Indonesia (atau tetap gunakan `#9A2B1D` dengan ikon tas belanja agar lebih harmonis). |
| `--color-wa-600` | `#1D7A52` | **Aksen CTA WhatsApp (Deep Herbal Green):** Lebih elegan & selaras tema rempah F&B dibanding hijau neon standar. |
| `--color-gold-500` | `#B88A3B` | **Burnished Spiced Gold:** Label *eyebrow*, ikon sertifikasi Halal/BPOM/ISO, garis penegas tipis. |
| `--color-gold-400` | `#D4AF6A` | Teks aksen emas di atas *background* gelap (`#0B1F3A`). |
| `--color-canvas` | `#FAF8F5` | Latar halaman utama (*Warm Cream / Coconut Milk* — lembut & menggugah selera). |
| `--color-surface` | `#FFFFFF` | Permukaan kartu produk, modal detail, *form* RFQ. |
| `--color-surface-warm` | `#F3EDE3` | Latar *container* foto produk, section alternatif, *chip* tidak aktif (*Warm Oat*). |
| `--color-ink-primary` | `#1B1917` | Teks isi (*warm charcoal*, tidak kaku seperti hitam murni `#000`). |
| `--color-ink-secondary` | `#57534E` | Deskripsi pendukung, label metadata, caption. |
| `--color-border-subtle` | `rgba(27, 25, 23, 0.08)` | Hairline border hangat untuk kartu & pemisah. |

---

## 3. Tipografi (Editorial F&B Pairing)

Perpaduan *serif* organik yang berkarakter kuliner (hangat & autentik) dengan *sans-serif* modern yang tajam untuk harga dan antarmuka.

- **Display / Heading Font:** `Fraunces` (atau `Playfair Display`) — Weight `600` & `700`. *`Fraunces` sangat direkomendasikan untuk tema F&B modern karena lengkungan hurufnya terasa hangat, ramah, dan premium.*
- **Body & UI Font:** `Plus Jakarta Sans` — Weight `400`, `500`, `600`, `700`.
- **Angka & Harga:** `font-variant-numeric: tabular-nums` wajib aktif di seluruh harga (Rp 85.000) dan angka metrik.

| Level | Ukuran (Fluid `clamp`) | Font | Weight | Line-Height | Tracking |
|---|---|---|---|---|---|
| Display Hero (`H1`) | `clamp(2.5rem, 5.2vw, 4.5rem)` | Fraunces / Playfair Display | 700 | `1.06` | `-0.025em` |
| Section Title (`H2`) | `clamp(1.85rem, 3.3vw, 2.85rem)` | Fraunces / Playfair Display | 600 | `1.14` | `-0.02em` |
| Card Heading (`H3`) | `1.15rem – 1.35rem` | Plus Jakarta Sans | 700 | `1.28` | `-0.01em` |
| Eyebrow / Overline | `0.75rem` (12px) Uppercase | Plus Jakarta Sans | 700 | `1.2` | `+0.12em` |
| Body Large | `1.125rem` (18px) | Plus Jakarta Sans | 400 | `1.65` | `0` |
| Body Default | `0.9375rem – 1rem` (15–16px) | Plus Jakarta Sans | 400 | `1.6` | `0` |
| UI Pill / Button | `0.875rem` (14px) | Plus Jakarta Sans | 600 | `1.0` | `0` |
| Price Label | `1.05rem – 1.15rem` | Plus Jakarta Sans | 700 | `1.2` | `-0.01em` |

---

## 4. Sistem Radius, Bayangan & Spacing (Rounded & Soft)

| Token | Nilai | Penggunaan |
|---|---|---|
| `--radius-pill` | `9999px` (`rounded-full`) | Floating Navbar, Tombol Shopee/WA/RFQ, Filter Chips, Badge Kategori, Play Video Pill, Floating WA Button. |
| `--radius-showcase` | `2.25rem` (`36px` / `rounded-[36px]`) | **Frame Video Profil Post-Hero** (saat full-expand), Hero visual card. |
| `--radius-section` | `2rem` (`32px` / `rounded-[32px]`) | Blok *container* gelap *Hot Chain vs Cold Chain*, Banner CTA B2B & WhatsApp. |
| `--radius-card-lg` | `1.75rem` (`28px` / `rounded-[28px]`) | Bento Card Lini Merek, Modal Detail Produk. |
| `--radius-card-md` | `1.5rem` (`24px` / `rounded-3xl`) | Kartu Produk Katalog (*rounded* lembut), Kartu Sertifikasi. |
| `--radius-media` | `1.125rem` (`18px` / `rounded-[18px]`) | Frame foto di dalam kartu produk. |

**Elevation & Soft Shadows:**
- **Card Rest:** `0 2px 8px -2px rgba(27, 25, 23, 0.04)` + `border: 1px solid rgba(27, 25, 23, 0.06)`.
- **Card Hover:** `0 20px 40px -16px rgba(11, 31, 58, 0.14)` (`translateY(-5px)` halus).
- **Floating Pill Navbar:** `0 12px 32px -8px rgba(7, 21, 38, 0.14)` + `backdrop-filter: blur(18px)`.

---

## 5. Spesifikasi Komponen Utama & Alur Interaksi

### A. Floating Pill Navbar (*No Cart Icon*)
- **Posisi:** `fixed top-4 left-1/2 -translate-x-1/2 z-50`, lebar `w-[calc(100%-24px)] max-w-5xl`.
- **Isi (3 Zona):**
  1. **Kiri:** Logo KATUJU + wordmark.
  2. **Tengah:** `Katalog`, `Video`, `Tentang`, `Teknologi`, `B2B & Ekspor` — dilengkapi **sliding active pill** (`layoutId="navPill"`).
  3. **Kanan:** Switcher `ID | EN` + **1 tombol CTA pill** berwarna *Deep Herbal Green* (`#1D7A52`) atau *Rendang Terracotta* (`#9A2B1D`): **"WhatsApp"**.
- **Scroll Behavior:** Saat halaman di-scroll > 80px, padding sedikit mengecil (*smooth spring*) dan latar menjadi sedikit lebih solid agar tetap terbaca di atas semua section.
- **Mobile:** Logo + tombol menu *pill* → membuka *rounded bottom sheet* (`rounded-t-[32px]`) berisi navigasi & tombol cepat Shopee / WhatsApp.

### B. Video Profil Section *(Tepat Setelah Scroll dari Hero)*
Komponen ini adalah *signature visual* kedua setelah Hero yang langsung membangun emosi dan kepercayaan F&B:
- **Posisi:** Section #2, langsung terlihat mengintip sedikit (*visual peek*) di bagian bawah layar Hero agar mengundang pengunjung untuk *scroll*.
- **Animasi Scroll-Expand (`useScroll` + `useTransform`):**
  - Saat masih di bawah fold: frame video tampil sedikit lebih sempit (`scale: 0.92`, `borderRadius: 36px`).
  - Saat masuk tengah layar: frame melebar secara mulus (`scale: 1`, `borderRadius: 32px`) dengan *spring easing* lembut.
- **Isi Visual Frame:**
  - *Poster image* dapur/rempah/produk KATUJU hangat beresolusi tinggi dengan *scrim* gelap halus di bagian bawah.
  - Di tengah: **Glass Pill Play Button** (`rounded-full`, ikon Play Lucide + teks *"Putar Video Profil · 01:15"* + efek *pulse ring* sangat halus).
  - Di pojok bawah: Caption singkat (*"Dari Dapur Padang ke Meja Dunia — Mengenal Teknologi Retort Tanpa Pengawet"*).
- **Perilaku Klik:** Membuka pemutaran video *inline* beresolusi tinggi atau **Lightbox Modal `rounded-[32px]`** dengan suara aktif, tombol `Close (×)` pil, kontrol play/pause/mute/fullscreen, dan *caption/subtitle*.
- **Fallback Aksesibilitas:** Jika `prefers-reduced-motion: reduce`, frame langsung berada di ukuran `scale: 1` tanpa efek *zoom*.

### C. Kartu Produk Katalog (*Showcase Only + Shopee Redirect + Fallback*)
- **Struktur Visual:** Kartu `rounded-3xl` berlatar putih dengan *inner media frame* `rounded-[18px]` berlatar `#F3EDE3` (`aspect-[4/5]`).
- **Badge (Maks. 2):** Di pojok atas foto (contoh: `Best Seller` warna `#9A2B1D`, `Vegan` warna `#1D7A52`, `Kids`, atau `Hampers`).
- **Animasi Hover:** Foto makanan di dalam *frame* membesar sangat lembut (`scale: 1.04`, durasi `0.5s`), tombol detail/beli sedikit naik.
- **Blok Konten Bawah:**
  1. Label merek (`KATUJU` / `BARANUSA` / `MAMBUMI`) + tag kategori.
  2. Nama produk (`H3`) + harga referensi (`tabular-nums`, bold navy).
  3. **Aksi Rapi di Kartu (Tidak Penuh Sesak):**
     - Tombol utama *pill* lebar penuh atau dominan: **`Beli di Shopee ↗`** *(direct link ke URL produk Shopee)*.
     - Baris aksi sekunder ringkas di bawahnya: ikon/link pil kecil **`Lihat Detail`** + **`Tokopedia / TikTok`** (sebagai cadangan bila tersedia) + tombol ikon **`WA`** (*Deep Herbal Green*).
- **Modal / Halaman Detail Produk:** Menampilkan foto lebih besar, deskripsi cita rasa, bahan/komposisi, cara penyajian (*"Cukup direndam air panas / panaskan 3–5 menit"*), tombol utama **`Beli di Shopee ↗`**, grup tombol cadangan **`Tokopedia`** & **`TikTok Shop`**, serta **`Tanya / Pesan via WhatsApp`** (dengan teks otomatis nama produk).

### D. Floating WhatsApp Pill Button
- **Posisi:** `fixed bottom-5 right-5 z-40`.
- **Tampilan:** *Rounded-full pill* berwarna `Deep Herbal Green` (`#1D7A52`) dengan bayangan lembut dan ikon WhatsApp + label *"Chat KATUJU"* di desktop (di mobile cukup ikon bulat `52px × 52px` agar tidak menutupi foto produk).

### E. Sistem Animasi Smooth & Lottie (F&B Meaningful Motion)
Gunakan **`.lottie` (dotLottie)** ≤ 40 KB per file + **Framer Motion** (`[0.22, 1, 0.36, 1]`):

| Lokasi | Animasi | Tujuan F&B UX |
|---|---|---|
| **Scroll Smoothness** | `Lenis` (*gentle lerp `0.08`*) atau *CSS smooth scroll* + Framer Motion `whileInView` | Aliran *scroll* terasa mulus seperti membuka katalog cetak premium. |
| **Hero → Video Profil** | `useScroll` + `useTransform` (*scale 0.92 → 1.0*) | Mengajak mata mengalir alami dari *headline* ke Video Profil. |
| **Hero Aroma Badge** | Lottie uap hangat tipis (`loop`, opacity `0.55`) | Memberi nuansa hidangan hangat tanpa terkesan ramai. |
| **Alur 9 Tahap Retort** | Lottie ikon proses linear (*play once on scroll*) | Menjelaskan proses steril 121°C secara ringan. |
| **Sertifikasi Trust** | Lottie *seal check* emas saat masuk *viewport* | Menegaskan validasi Halal, BPOM, SNI, HACCP, ISO 22000. |
| **Form RFQ Sukses** | Lottie centang melingkar | Umpan balik memuaskan untuk *buyer* B2B/Ekspor. |

### F. Komponen Bento Grid 3 Merek & Retort Toggle
- **Bento Grid (`rounded-[28px]`):**
  - `KATUJU` (Lauk Siap Saji) = kartu besar `col-span-12 lg:col-span-7` dengan foto makanan *full-bleed*.
  - `BARANUSA` (Bumbu Pasta Retort) = kartu `col-span-12 md:col-span-6 lg:col-span-5` berlatar `Deep Heritage Navy`.
  - `MAMBUMI` (Sambal Nusantara) = kartu *wide split* berlatar `#F3EDE3` dengan aksen *Rendang Terracotta*.
- **Hot Chain vs Cold Chain Toggle (`rounded-[32px]`):** Latar `Deep Heritage Navy`, *segmented pill switcher* dengan *sliding indicator*, membandingkan Suhu Simpan (`Suhu Ruang` vs `-18°C`), Umur Simpan (`12–24 bln*` vs `6–12 bln`), dan Penyajian (`Siap Santap` vs `Dicairkan Dulu`).

---

## 6. Wireframe Urutan Halaman Beranda (Scroll Journey)

1. **Floating Pill Navbar** *(tanpa ikon cart)*
2. **Hero Editorial F&B:** Kiri = Eyebrow *"Sejak 2017 · Padang, Sumatera Barat"*, H1 `Fraunces` *"Rendang Asli Minang, Hangat Kapan Saja."*, subteks singkat (hot chain tanpa pengawet, tahan suhu ruang), 2 tombol *pill* (`Jelajahi Katalog` & `Pesan via WhatsApp`). Kanan = Foto makanan *rounded-[36px]* dengan *floating badge* Halal/BPOM & Lottie uap hangat tipis.
3. **Video Profil KATUJU (`rounded-[36px]`):** Tepat saat *scroll* pertama — frame video sinematik dengan efek *scroll-expand*, tombol *Play Pill*, dan caption cerita singkat.
4. **Trust Metrics Strip:** 4 kartu pil/rounded ringan (`2017` Berdiri, `600rb+` Porsi, `9` Mitra Makloon, `6` Sertifikasi Utama).
5. **Bento Grid 3 Lini Merek:** KATUJU, BARANUSA, MAMBUMI.
6. **Katalog Produk Pilihan (*Showcase Only*):** Filter *pill chips* (`Semua`, `Daging`, `Ayam & Ikan`, `Vegan`, `Bumbu`, `For Kids`, `Hampers`) + grid 4 kolom (desktop) / 2 kolom (mobile) dengan tombol **Beli di Shopee**, cadangan marketplace, dan **WA**.
7. **Blok Gelap `rounded-[32px]`: Hot Chain vs Cold Chain Toggle** + alur 9 langkah produksi satu arah.
8. **Sertifikasi & Pengakuan Media:** Grid logo sertifikasi + sorotan *Gordon Ramsay: Uncharted (Nat Geo)* dan buku *"The Origin of Rendang"*.
9. **Banner CTA B2B, Makloon & Ekspor (`rounded-[32px]`):** Tombol ke Form RFQ & WhatsApp B2B.
10. **Footer Modern (`rounded-t-[32px]`):** Latar `#071526`, alamat Padang, link cepat, kanal Shopee/Tokopedia/TikTok Shop, dan sosial media.

---

## 7. Contoh Konfigurasi Design Tokens (Tailwind CSS v4 / `@theme`)

```css
@import "tailwindcss";

@theme {
  /* Brand & F&B Palette */
  --color-navy-950: #071526;
  --color-navy-900: #0B1F3A;
  --color-navy-700: #1E3A5F;
  --color-spice-700: #9A2B1D;
  --color-spice-600: #B83726;
  --color-shopee-600: #EE4D2D;
  --color-wa-600: #1D7A52;
  --color-gold-500: #B88A3B;
  --color-gold-400: #D4AF6A;
  --color-canvas: #FAF8F5;
  --color-surface: #FFFFFF;
  --color-surface-warm: #F3EDE3;
  --color-ink-primary: #1B1917;
  --color-ink-secondary: #57534E;

  /* Typography */
  --font-display: "Fraunces", "Playfair Display", Georgia, serif;
  --font-sans: "Plus Jakarta Sans", system-ui, sans-serif;

  /* Rounded Scale */
  --radius-pill: 9999px;
  --radius-showcase: 2.25rem;
  --radius-section: 2rem;
  --radius-card-lg: 1.75rem;
  --radius-card-md: 1.5rem;
  --radius-media: 1.125rem;

  /* Soft Shadows */
  --shadow-pill-nav: 0 12px 32px -8px rgba(7, 21, 38, 0.14);
  --shadow-card-hover: 0 20px 40px -16px rgba(11, 31, 58, 0.14);
}
```

---

## 8. Struktur Folder Proyek yang Direkomendasikan

```text
src/
├── app/
│   ├── layout.tsx              # Font loader, Lenis smooth scroll, PillNavbar, FloatingWA, Footer
│   ├── page.tsx                # Beranda (Hero -> Video Profil -> Katalog -> Retort -> Trust)
│   ├── produk/
│   │   ├── page.tsx            # Katalog penuh + filter chips
│   │   └── [slug]/page.tsx     # Detail produk + Shopee/Fallback/WA redirect
│   ├── tentang/page.tsx        # Cerita brand, timeline 2017-2026, prestasi
│   ├── teknologi-mutu/page.tsx # Hot chain vs cold chain, 9 langkah, sertifikasi
│   ├── b2b-ekspor/page.tsx     # Makloon, B2G, ekspor, form RFQ
│   └── kontak/page.tsx         # Alamat Padang, WA, marketplace, peta
├── components/
│   ├── layout/                 # PillNavbar.tsx, MobileDrawer.tsx, FloatingWA.tsx, Footer.tsx
│   ├── sections/               # HeroSection.tsx, VideoProfileSection.tsx, BrandBento.tsx, RetortToggle.tsx
│   ├── ui/                     # PillButton.tsx, ProductCard.tsx, MarketplaceLinks.tsx, LottieBadge.tsx
│   └── forms/                  # RfqForm.tsx
├── data/
│   ├── products.ts             # Data katalog 14+ SKU (shopeeUrl, fallbackLinks, waMessage)
│   ├── certifications.ts       # Halal, BPOM, SNI, HACCP, ISO 22000, SKP-KKP
│   └── timeline.ts             # Milestone 2017-2026
└── public/
    ├── images/                 # Foto produk & poster video (WebP/AVIF)
    ├── video/                  # Video profil MP4/WebM (bila self-hosted)
    └── lottie/                 # File .lottie terkompresi (<= 40 KB)
```
