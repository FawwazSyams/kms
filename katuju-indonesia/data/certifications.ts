export interface CertificationItem {
  id: string;
  code: string;
  /** Logo resmi di public/images untuk Logo Loop sertifikasi */
  logoSrc: string;
  nameId: string;
  nameEn: string;
  issuerId: string;
  issuerEn: string;
  scopeId: string;
  scopeEn: string;
  category: "regulatory" | "food-safety" | "export";
}

export const certifications: CertificationItem[] = [
  {
    id: "halal",
    logoSrc: "/images/halal.svg.webp",
    code: "HALAL",
    nameId: "Sertifikasi Halal Indonesia",
    nameEn: "Indonesia Halal Certification",
    issuerId: "BPJPH / MUI",
    issuerEn: "BPJPH / MUI",
    scopeId: "Jaminan bahan baku, proses masak, dan fasilitas bebas kontaminasi non-halal.",
    scopeEn: "Assurance of ingredients, cooking lines, and facilities compliant with halal standards.",
    category: "regulatory",
  },
  {
    id: "bpom",
    logoSrc: "/images/bpom.png",
    code: "BPOM",
    nameId: "Izin Edar BPOM RI",
    nameEn: "BPOM RI Distribution License",
    issuerId: "Badan POM RI",
    issuerEn: "Indonesian FDA (BPOM)",
    scopeId: "Kepatuhan keamanan pangan olahan steril komersial untuk peredaran ritel nasional.",
    scopeEn: "Commercial sterilization safety compliance for national retail distribution.",
    category: "regulatory",
  },
  {
    id: "sni",
    logoSrc: "/images/sni.svg.webp",
    code: "SNI",
    nameId: "Standar Nasional Indonesia",
    nameEn: "Indonesian National Standard (SNI)",
    issuerId: "BSN",
    issuerEn: "National Standardization Agency",
    scopeId: "Acuan konsistensi mutu produk pangan olahan khas Indonesia.",
    scopeEn: "Quality consistency benchmark for processed Indonesian food products.",
    category: "food-safety",
  },
  {
    id: "haccp",
    logoSrc: "/images/haccp.png",
    code: "HACCP",
    nameId: "Hazard Analysis & Critical Control Points",
    nameEn: "Hazard Analysis & Critical Control Points",
    issuerId: "Lembaga Sertifikasi Terakreditasi",
    issuerEn: "Accredited Certification Body",
    scopeId: "Pengendalian titik kritis biologis, kimia, dan fisik selama siklus produksi.",
    scopeEn: "Control of biological, chemical, and physical critical points across production.",
    category: "food-safety",
  },
  {
    id: "iso-22000",
    logoSrc: "/images/iso22000.png",
    code: "ISO 22000",
    nameId: "Sistem Manajemen Keamanan Pangan",
    nameEn: "Food Safety Management System",
    issuerId: "Standar Internasional ISO",
    issuerEn: "ISO International Standard",
    scopeId: "Tata kelola mutu terintegrasi dari penerimaan bahan baku hingga pengiriman ekspor.",
    scopeEn: "Integrated food safety governance from raw-material receiving to export dispatch.",
    category: "export",
  },
  {
    id: "skp-kkp",
    logoSrc: "/images/skp.png",
    code: "SKP-KKP",
    nameId: "Sertifikat Kelayakan Pengolahan",
    nameEn: "Fish Processing Eligibility Certificate",
    issuerId: "Kementerian Kelautan & Perikanan",
    issuerEn: "Ministry of Marine Affairs & Fisheries",
    scopeId: "Kepatuhan higiene pengolahan lini hasil laut seperti Rendang Tuna dan Rendang Lokan.",
    scopeEn: "Processing hygiene eligibility for seafood lines including Tuna and Lokan Rendang.",
    category: "export",
  },
];

export type MediaRecognitionAsset =
  | { type: "image"; src: string; alt: string }
  | { type: "video"; src: string; posterSrc?: string }
  | { type: "youtube"; youtubeId: string };

export interface MediaRecognition {
  id: "natgeo" | "wamen" | "kki";
  tagId: string;
  tagEn: string;
  title: string;
  titleEn?: string;
  source: string;
  descriptionId: string;
  descriptionEn: string;
  media: MediaRecognitionAsset;
  /** Tautan sumber eksternal (opsional) */
  href?: string;
}

export const mediaRecognitions: MediaRecognition[] = [
  {
    id: "natgeo",
    tagId: "Liputan Internasional",
    tagEn: "International Feature",
    title: "Gordon Ramsay: Uncharted",
    source: "National Geographic",
    descriptionId:
      "Sorotan kekayaan tradisi kuliner Minangkabau dan autentisitas rempah rendang asal Sumatera Barat ke panggung televisi global.",
    descriptionEn:
      "A global television spotlight on Minangkabau culinary heritage and the spice authenticity of West Sumatran rendang.",
    // Ganti dengan { type: "youtube", youtubeId: "..." } bila punya tautan video resmi.
    media: {
      type: "image",
      src: "/images/background-hero.jpg",
      alt: "Hidangan rendang khas Minangkabau",
    },
    href: "https://www.nationalgeographic.com/shows/gordon-ramsay-uncharted/gordon-ramsay-s2-indonesia-cooking/",
  },
  {
    id: "wamen",
    tagId: "Kunjungan Pejabat Negara",
    tagEn: "Government Visit",
    title: "Kunjungan Wakil Menteri ke Booth KATUJU",
    titleEn: "Vice Minister Visits the KATUJU Booth",
    source: "Pameran Produk Unggulan Daerah",
    descriptionId:
      "Hampers rendang KATUJU mendapat apresiasi langsung dari Wakil Menteri saat pameran produk unggulan daerah.",
    descriptionEn:
      "KATUJU rendang hampers received direct appreciation from the Vice Minister during a regional products exhibition.",
    media: {
      type: "image",
      src: "/images/wamen.jpg",
      alt: "Wakil Menteri bersama tim KATUJU memegang hampers rendang di booth pameran",
    },
  },
  {
    id: "kki",
    tagId: "Katalog Kurasi Nasional",
    tagEn: "National Curated Showcase",
    title: "Karya Kreatif Indonesia (KKI 2026)",
    source: "karyakreatifindonesia.co.id",
    descriptionId:
      "Terpilih sebagai bagian dari katalog kurasi UMKM unggulan Indonesia untuk produk pangan olahan berdaya saing ekspor.",
    descriptionEn:
      "Featured in the national curated catalog of Indonesian SMEs recognized for export-ready food products.",
    media: {
      type: "video",
      src: "/images/video/video.mp4",
      posterSrc: "/images/background-hero.jpg",
    },
  },
];

// Catatan kerahasiaan PRD Sec. 1: TIDAK mencantumkan nominal transaksi (Rp14,8 M),
// hanya jumlah kemasan dan nama program publik yang relevan.
export const institutionalTrackRecord = [
  {
    id: "kemensos",
    title: "Kemensos RI",
    metric: "222.860 kemasan",
    metricEn: "222,860 packs",
    descriptionId:
      "Pengalaman pasokan lauk siap santap tahan suhu ruang untuk kebutuhan logistik sosial berskala besar.",
    descriptionEn:
      "Experience supplying ambient ready-to-eat meals for large-scale social logistics.",
  },
  {
    id: "bnpb",
    title: "BNPB / BPBD",
    metricId: "Siap Distribusi",
    metricEn: "Emergency Ready",
    descriptionId:
      "Format retort ringan tanpa rantai dingin ideal untuk kesiapsiagaan kebencanaan di berbagai wilayah.",
    descriptionEn:
      "Lightweight retort pouches requiring no cold chain, ideal for disaster-relief deployment.",
  },
  {
    id: "lkpp",
    title: "e-Katalog LKPP",
    metricId: "Pengadaan B2G",
    metricEn: "B2G Procurement",
    descriptionId:
      "Dukungan jalur pengadaan resmi pemerintah untuk kementerian, lembaga, dan program gizi.",
    descriptionEn:
      "Official government procurement channel readiness for ministries, agencies, and nutrition programs.",
  },
  {
    id: "kemenhaj",
    title: "Kemenhaj & MBG",
    metricId: "Skala Jemaah & Program",
    metricEn: "Pilgrim & Program Scale",
    descriptionId:
      "Kesiapan formulasi lauk dan bumbu pasta terstandar untuk layanan katering haji, umrah, serta program MBG.",
    descriptionEn:
      "Standardized dish and spice-paste formulations supporting Hajj/Umrah catering and MBG initiatives.",
  },
] as const;

export const retortProcessSteps = [
  {
    step: 1,
    titleId: "Penerimaan Bahan Baku",
    titleEn: "Raw Material Receiving",
    descriptionId: "Seleksi daging, hasil laut, rempah segar, dan bahan nabati sesuai standar mutu halal.",
    descriptionEn: "Selection of meats, seafood, fresh spices, and plant ingredients to halal specs.",
  },
  {
    step: 2,
    titleId: "Penyimpanan Terpisah",
    titleEn: "Segregated Storage",
    descriptionId: "Area simpan dingin dan kering dipisahkan guna mencegah kontaminasi silang.",
    descriptionEn: "Chilled and dry storage zones separated to prevent cross-contamination.",
  },
  {
    step: 3,
    titleId: "Preparasi & Pencucian",
    titleEn: "Prep & Washing",
    descriptionId: "Pemotongan terukur, penimbangan formula, dan pencucian higienis satu arah.",
    descriptionEn: "Portion cutting, recipe weighing, and hygienic one-way washing.",
  },
  {
    step: 4,
    titleId: "Pengolahan & Pemasakan",
    titleEn: "Slow Cooking",
    descriptionId: "Pemasakan rempah Minang secara terukur untuk mengunci aroma, warna, dan tekstur.",
    descriptionEn: "Measured Minang slow cooking to lock in aroma, color, and tenderness.",
  },
  {
    step: 5,
    titleId: "Pengisian & Penimbangan",
    titleEn: "Filling & Weighing",
    descriptionId: "Pengemasan ke dalam pouch multi-layer tahan panas dengan kontrol bobot akurat.",
    descriptionEn: "Dosing into heat-resistant multi-layer pouches with strict weight control.",
  },
  {
    step: 6,
    titleId: "Sealing & Uji Kebocoran",
    titleEn: "Hermetic Sealing",
    descriptionId: "Penyegelan vakum rapat dan inspeksi integritas segel sebelum sterilisasi.",
    descriptionEn: "Vacuum-tight hermetic sealing and integrity inspection before sterilization.",
  },
  {
    step: 7,
    titleId: "Sterilisasi Retort ±121°C",
    titleEn: "Retort Sterilization ±121°C",
    descriptionId: "Tekanan dan suhu tinggi terkendali menonaktifkan mikroba tanpa bahan pengawet.",
    descriptionEn: "Controlled high heat and pressure eliminate microbes without preservatives.",
  },
  {
    step: 8,
    titleId: "Pendinginan & Karantina",
    titleEn: "Cooling & Quarantine",
    descriptionId: "Pendinginan cepat dan observasi mutu sebelum dinyatakan lulus edar.",
    descriptionEn: "Rapid cooling and quality hold inspection prior to release.",
  },
  {
    step: 9,
    titleId: "Pelabelan & Distribusi",
    titleEn: "Labeling & Dispatch",
    descriptionId: "Pemberian kode batch, tanggal kedaluwarsa, kemasan sekunder, dan pengiriman suhu ruang.",
    descriptionEn: "Batch coding, expiry marking, secondary packing, and ambient shipping.",
  },
] as const;
