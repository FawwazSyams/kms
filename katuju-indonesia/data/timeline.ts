export type TimelineIcon = "sprout" | "flame" | "shield" | "layers" | "globe";

export interface TimelineEntry {
  year: string;
  icon: TimelineIcon;
  titleId: string;
  titleEn: string;
  /** Ringkasan satu baris untuk animasi perjalanan */
  shortId: string;
  shortEn: string;
  /** Poin kunci singkat (chip) */
  highlights: Array<{ id: string; en: string }>;
  descriptionId: string;
  descriptionEn: string;
}

export const brandTimeline: TimelineEntry[] = [
  {
    year: "2017",
    icon: "sprout",
    titleId: "Lahir di Kota Padang",
    titleEn: "Founded in Padang",
    shortId: "Rendang Minang asli dalam kemasan praktis.",
    shortEn: "Authentic Minang rendang in a convenient pack.",
    highlights: [
      { id: "Padang, Sumbar", en: "Padang, West Sumatra" },
      { id: "CV Kuliner Makmur Sejahtera", en: "CV Kuliner Makmur Sejahtera" },
    ],
    descriptionId:
      "CV Kuliner Makmur Sejahtera memulai perjalanan menghadirkan cita rasa rendang asli Minangkabau dalam format praktis yang tetap menjaga keaslian rempah.",
    descriptionEn:
      "CV Kuliner Makmur Sejahtera began bringing authentic Minangkabau rendang into convenient formats without compromising traditional spice depth.",
  },
  {
    year: "2019",
    icon: "flame",
    titleId: "Adopsi Teknologi Hot Chain Retort",
    titleEn: "Hot Chain Retort Adoption",
    shortId: "Steril retort ±121°C, tahan suhu ruang tanpa pengawet.",
    shortEn: "±121°C retort sterilization, shelf-stable with no preservatives.",
    highlights: [
      { id: "Hot Chain Retort", en: "Hot Chain Retort" },
      { id: "Tanpa Pengawet", en: "No Preservatives" },
    ],
    descriptionId:
      "Mengembangkan standar pengemasan steril komersial ±121°C sehingga lauk rendang bertahan lama di suhu ruang tanpa pengawet dan tanpa rantai dingin.",
    descriptionEn:
      "Adopted commercial sterilization at ±121°C, allowing rendang dishes to stay shelf-stable at ambient temperature with zero preservatives.",
  },
  {
    year: "2020–2022",
    icon: "shield",
    titleId: "Peluasan Sertifikasi & Pasar B2G",
    titleEn: "Certifications & B2G Expansion",
    shortId: "Sertifikasi lengkap & dipercaya program pemerintah.",
    shortEn: "Full certification and trusted by government programs.",
    highlights: [
      { id: "Halal · BPOM · SNI · HACCP", en: "Halal · BPOM · SNI · HACCP" },
      { id: "Kemensos 222.860 kemasan", en: "Kemensos 222,860 packs" },
    ],
    descriptionId:
      "Memperkuat kepatuhan Halal, BPOM, SNI, dan HACCP serta melayani kebutuhan pasokan kemanusiaan dan pengadaan pemerintah termasuk Kemensos (222.860 kemasan) serta BNPB/BPBD.",
    descriptionEn:
      "Strengthened Halal, BPOM, SNI, and HACCP compliance while supplying humanitarian and government programs including Kemensos (222,860 packs) and BNPB/BPBD.",
  },
  {
    year: "2023–2024",
    icon: "layers",
    titleId: "Ekspansi Lini Merek & Mitra Makloon",
    titleEn: "Brand Lines & OEM Growth",
    shortId: "Tiga lini merek & 9 mitra makloon.",
    shortEn: "Three brand lines and 9 OEM partners.",
    highlights: [
      { id: "KATUJU · BARANUSA · MAMBUMI", en: "KATUJU · BARANUSA · MAMBUMI" },
      { id: "9 Mitra Makloon", en: "9 OEM Partners" },
    ],
    descriptionId:
      "Tumbuh melalui tiga pilar merek (KATUJU, BARANUSA, MAMBUMI) serta dipercaya 9 mitra makloon (private label) di sektor kuliner dan ritel.",
    descriptionEn:
      "Expanded across three brand pillars (KATUJU, BARANUSA, MAMBUMI) and partnered with 9 OEM/makloon brands in culinary and retail.",
  },
  {
    year: "2025–2026",
    icon: "globe",
    titleId: "Katalog Kurasi KKI & Kesiapan Ekspor",
    titleEn: "KKI Showcase & Export Readiness",
    shortId: "600rb+ porsi, kurasi KKI 2026, siap ekspor.",
    shortEn: "600k+ portions, KKI 2026 curation, export-ready.",
    highlights: [
      { id: "ISO 22000 · SKP-KKP", en: "ISO 22000 · SKP-KKP" },
      { id: "Arab Saudi · ASEAN · China · Eropa", en: "Saudi Arabia · ASEAN · China · Europe" },
    ],
    descriptionId:
      "Menjangkau lebih dari 600.000 porsi terproduksi, tampil di Karya Kreatif Indonesia (KKI 2026), dan memperkuat standar ISO 22000 serta SKP-KKP menuju pasar Arab Saudi, ASEAN, China, dan Eropa.",
    descriptionEn:
      "Surpassed 600,000 portions produced, featured at Karya Kreatif Indonesia (KKI 2026), and reinforced ISO 22000 and SKP-KKP readiness for Saudi Arabia, ASEAN, China, and Europe.",
  },
];

export const exportTargetRegions = [
  {
    regionId: "Arab Saudi & Timur Tengah",
    regionEn: "Saudi Arabia & Middle East",
    focusId: "Pasokan lauk siap saji dan bumbu pasta untuk jemaah haji, umrah, dan diaspora.",
    focusEn: "Ready-to-eat dishes and spice pastes for Hajj, Umrah pilgrims, and diaspora.",
  },
  {
    regionId: "ASEAN",
    regionEn: "ASEAN",
    focusId: "Distribusi ritel modern, e-commerce lintas batas, dan kemitraan HORECA.",
    focusEn: "Modern retail distribution, cross-border e-commerce, and HORECA partnerships.",
  },
  {
    regionId: "China",
    regionEn: "China",
    focusId: "Bumbu pasta autentik dan lini lauk halal berstandar ekspor suhu ruang.",
    focusEn: "Authentic spice pastes and ambient export-compliant halal meal lines.",
  },
  {
    regionId: "Eropa",
    regionEn: "Europe",
    focusId: "Fokus pada lini rendang vegan/nabati (Jamur, Jantung Pisang) yang mudah didistribusikan.",
    focusEn: "Focus on ambient plant-based rendang lines (Mushroom, Banana Blossom).",
  },
] as const;

export const faqItems = [
  {
    id: "shelf-life",
    qId: "Berapa lama daya tahan rendang KATUJU di suhu ruang?",
    aId: "Berkat teknologi hot chain retort (±121°C), produk KATUJU dirancang tahan di suhu ruang hingga 12–24 bulan (mengikuti tanggal kedaluwarsa di setiap kemasan) tanpa bahan pengawet dan tidak perlu disimpan di freezer selama segel belum dibuka.",
    qEn: "How long does KATUJU rendang last at room temperature?",
    aEn: "Thanks to hot chain retort sterilization (±121°C), KATUJU products stay shelf-stable at ambient temperature for 12 to 24 months (per each pack's printed expiry date) without preservatives or freezing while sealed.",
  },
  {
    id: "how-to-serve",
    qId: "Bagaimana cara menyajikan produk KATUJU?",
    aId: "Cukup rendam pouch (dalam keadaan tertutup) ke dalam air panas selama 3–5 menit, atau tuang isinya lalu hangatkan sebentar di wajan/microwave. Produk juga aman dikonsumsi langsung dalam kondisi darurat atau perjalanan.",
    qEn: "How do I prepare KATUJU products?",
    aEn: "Simply submerge the sealed pouch in hot water for 3 to 5 minutes, or empty and warm briefly in a pan or microwave. Products are also fully cooked and ready to eat when travelling.",
  },
  {
    id: "how-to-order",
    qId: "Apakah bisa checkout langsung di website ini?",
    aId: "Website ini berfokus sebagai katalog resmi dan profil merek. Untuk pembelian ritel yang cepat dan aman, setiap produk mengarahkan Anda langsung ke Shopee, serta pemesanan langsung via WhatsApp untuk hampers atau jumlah besar.",
    qEn: "Can I check out directly on this website?",
    aEn: "This site serves as an official catalog and brand hub. Retail purchases redirect directly to Shopee, with WhatsApp ordering for hampers or bulk orders.",
  },
  {
    id: "certifications",
    qId: "Apakah produk KATUJU sudah tersertifikasi Halal dan BPOM?",
    aId: "Ya. KATUJU didukung 6 sertifikasi utama: Halal, BPOM RI, SNI, HACCP, ISO 22000, dan SKP-KKP (untuk lini olahan hasil laut seperti Rendang Tuna dan Rendang Lokan).",
    qEn: "Are KATUJU products Halal and BPOM certified?",
    aEn: "Yes. KATUJU operates with 6 core certifications: Halal, BPOM RI, SNI, HACCP, ISO 22000, and SKP-KKP (for seafood lines such as Tuna and Lokan Rendang).",
  },
  {
    id: "travel-hajj",
    qId: "Apakah aman dibawa bepergian ke luar negeri atau ibadah haji/umrah?",
    aId: "Sangat praktis karena tahan suhu ruang, ringan di koper, dan dikemas rapat dalam retort pouch. Untuk negara dengan regulasi ketat produk daging, Anda dapat memilih lini nabati/vegan (Rendang Jamur atau Rendang Jantung Pisang) dan tetap memeriksa aturan bea cukai negara tujuan.",
    qEn: "Is it convenient for international travel, Hajj, or Umrah?",
    aEn: "Yes. Ambient storage, lightweight pouches, and hermetic seals make packing easy. For destinations with strict meat-import rules, consider our plant-based vegan options (Mushroom or Banana Blossom) and check local customs guidelines.",
  },
  {
    id: "makloon",
    qId: "Bagaimana cara kerja sama makloon (OEM/private label) atau pengadaan B2B/B2G?",
    aId: "Anda dapat mengisi formulir RFQ di halaman B2B & Ekspor atau menghubungi tim kami langsung melalui WhatsApp bisnis. Tim akan meninjau kebutuhan formulasi, target kemasan, sertifikasi, dan jadwal produksi Anda.",
    qEn: "How do I inquire about makloon (OEM/private label) or B2B/B2G procurement?",
    aEn: "Submit the RFQ form on our B2B & Export page or reach our team directly via business WhatsApp. Our team will review your formulation, packaging format, compliance needs, and production timeline.",
  },
] as const;
