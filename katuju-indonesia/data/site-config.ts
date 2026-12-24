export const siteConfig = {
  siteName: "KATUJU Indonesia",
  entityName: "CV Kuliner Makmur Sejahtera",
  tagline: "Indonesia Spicing The World",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://katuju.co.id",
  foundedYear: 2017,
  city: "Padang, Sumatera Barat",
  address:
    "Jl. Lolong Karan No. 24, Sungai Sapih, Kec. Kuranji, Kota Padang, Sumatera Barat 25159",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Jl.+Lolong+Karan+No.+24+Sungai+Sapih+Kuranji+Padang+Sumatera+Barat+25159",
  // Konfirmasi nomor WhatsApp resmi sebelum launch (format internasional tanpa +)
  whatsappNumber: process.env.NEXT_PUBLIC_WA_NUMBER || "6281200000000",
  whatsappNumberDisplay: process.env.NEXT_PUBLIC_WA_DISPLAY || "+62 812-0000-0000 (Konfirmasi)",
  email: process.env.NEXT_PUBLIC_BUSINESS_EMAIL || "halo@katuju.co.id",
  instagramHandle: "@katuju_id",
  instagramUrl: "https://instagram.com/katuju_id",
  // Kanal marketplace toko utama (ganti saat link final diterima dari KATUJU)
  marketplaces: {
    shopeeStoreUrl: process.env.NEXT_PUBLIC_SHOPEE_URL || "",
    tokopediaStoreUrl: process.env.NEXT_PUBLIC_TOKOPEDIA_URL || "",
    tiktokShopStoreUrl: process.env.NEXT_PUBLIC_TIKTOK_SHOP_URL || "",
  },
  // Aset hero & video profil (letakkan file real di public/images & public/video)
  media: {
    heroImageSrc: "/images/background-hero.jpg" as string | null,
    profileVideo: {
      duration: "05:37",
      posterSrc: "/images/background-hero.jpg" as string | null,
      videoSrc: "/images/video/video.mp4" as string | null,
      youtubeEmbedId: null as string | null,
      subtitlesIdSrc: null as string | null,
      subtitlesEnSrc: null as string | null,
    },
    publicProfilePdfUrl: null as string | null, // menunggu PDF versi publik (FR-12)
  },
  // Integrasi proteksi form RFQ (PRD Sec. 8.4)
  turnstileSiteKey: process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "",
  // Status konfirmasi data publik sebelum launch
  isPreviewConfig: true,
} as const;

export const trustMetrics = [
  {
    value: "2017",
    labelId: "Berdiri di Padang",
    labelEn: "Founded in Padang",
    detailId: "Sumatera Barat",
    detailEn: "West Sumatra",
  },
  {
    value: "600rb+",
    labelId: "Porsi Terproduksi",
    labelEn: "Portions Produced",
    detailId: "Ritel, B2B & B2G",
    detailEn: "Retail, B2B & B2G",
  },
  {
    value: "9",
    labelId: "Mitra Makloon",
    labelEn: "OEM / Makloon Partners",
    detailId: "Private Label & Kuliner",
    detailEn: "Private Label & Culinary",
  },
  {
    value: "6",
    labelId: "Sertifikasi Utama",
    labelEn: "Core Certifications",
    detailId: "Halal, BPOM, SNI, HACCP, ISO 22000, SKP-KKP",
    detailEn: "Halal, BPOM, SNI, HACCP, ISO 22000, SKP-KKP",
  },
] as const;

export const brandLines = [
  {
    id: "katuju",
    name: "KATUJU",
    categoryId: "Lauk Siap Saji",
    categoryEn: "Ready-to-Eat Dishes",
    descriptionId:
      "Rendang daging, ayam, hasil laut, nabati vegan, seri anak, hingga hampers hadiah. Dimasak perlahan dan disterilisasi retort agar tahan suhu ruang tanpa pengawet.",
    descriptionEn:
      "Slow-cooked beef, poultry, seafood, vegan plant-based rendang, kids series, and gift hampers. Retort-sterilized for room-temperature storage without preservatives.",
    highlightId: "Unggulan Ritel, Haji/Umrah & B2G",
    highlightEn: "Flagship Retail, Hajj/Umrah & B2G",
    filterQuery: "KATUJU",
  },
  {
    id: "baranusa",
    name: "BARANUSA",
    categoryId: "Bumbu Pasta Retort",
    categoryEn: "Retort Spice Pastes",
    descriptionId:
      "Bumbu pasta autentik Nusantara berstandar manufaktur untuk dapur rumah tangga, HORECA, katering jemaah, dan mitra ekspor.",
    descriptionEn:
      "Authentic Nusantara spice pastes manufactured to industrial food-safety standards for home kitchens, HORECA, pilgrim catering, and export partners.",
    highlightId: "Tersedia Kemasan Ritel & Curah",
    highlightEn: "Retail & Bulk Formats Available",
    filterQuery: "BARANUSA",
  },
  {
    id: "mambumi",
    name: "MAMBUMI",
    categoryId: "Sambal Nusantara",
    categoryEn: "Nusantara Sambal",
    descriptionId:
      "Lini sambal khas Nusantara yang dikembangkan dengan cita rasa rempah tegas dan kepraktisan distribusi suhu ruang untuk melengkapi pengalaman makan modern.",
    descriptionEn:
      "A Nusantara sambal line crafted with bold spice character and ambient distribution convenience to complete the modern dining experience.",
    highlightId: "Kelengkapan SKU Dalam Konfirmasi",
    highlightEn: "Full SKU Lineup Under Confirmation",
    filterQuery: "MAMBUMI",
  },
] as const;
