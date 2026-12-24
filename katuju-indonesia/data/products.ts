export type ProductBrand = "KATUJU" | "BARANUSA" | "MAMBUMI";

export type ProductFilterCategory =
  | "Semua"
  | "Daging"
  | "Ayam & Ikan"
  | "Vegan"
  | "Bumbu"
  | "For Kids"
  | "Hampers";

export type ProductBadgeType = "Best Seller" | "Vegan" | "Kids" | "Hampers" | "Bumbu";

export interface Product {
  slug: string;
  name: string;
  nameEn: string;
  brand: ProductBrand;
  brandNote?: string;
  category: Exclude<ProductFilterCategory, "Semua">;
  subCategoryId: string;
  subCategoryEn: string;
  price: number;
  weightLabel: string;
  shelfLifeId: string;
  shelfLifeEn: string;
  spiceLevel: 0 | 1 | 2 | 3;
  badges: ProductBadgeType[];
  featured: boolean;
  inStock: boolean;
  imageSrc: string | null; // letakkan di public/images/products/<slug>.webp saat tersedia
  shopeeUrl: string;
  fallbackLinks: {
    tokopediaUrl?: string;
    tiktokShopUrl?: string;
  };
  whatsappMessage: string;
  shortDescId: string;
  shortDescEn: string;
  descriptionId: string;
  descriptionEn: string;
  ingredientsId: string[];
  ingredientsEn: string[];
  allergensId: string;
  allergensEn: string;
  servingId: string;
  servingEn: string;
  accentTone: "terracotta" | "navy" | "gold" | "herbal";
}

export const filterCategories: Array<{
  id: ProductFilterCategory;
  labelId: string;
  labelEn: string;
}> = [
  { id: "Semua", labelId: "Semua", labelEn: "All" },
  { id: "Daging", labelId: "Daging", labelEn: "Beef & Offal" },
  { id: "Ayam & Ikan", labelId: "Ayam & Ikan", labelEn: "Poultry & Seafood" },
  { id: "Vegan", labelId: "Vegan", labelEn: "Vegan" },
  { id: "Bumbu", labelId: "Bumbu", labelEn: "Spice Pastes" },
  { id: "For Kids", labelId: "For Kids", labelEn: "For Kids" },
  { id: "Hampers", labelId: "Hampers", labelEn: "Hampers" },
];

export const products: Product[] = [
  {
    slug: "rendang-daging-slice-katuju",
    name: "Rendang Daging Slice Katuju",
    nameEn: "Katuju Sliced Beef Rendang",
    brand: "KATUJU",
    category: "Daging",
    subCategoryId: "Daging",
    subCategoryEn: "Beef",
    price: 85000,
    weightLabel: "[Konfirmasi]",
    shelfLifeId: "12–24 bulan suhu ruang*",
    shelfLifeEn: "12–24 months ambient*",
    spiceLevel: 2,
    badges: ["Best Seller"],
    featured: true,
    inStock: true,
    imageSrc: null,
    shopeeUrl: "",
    fallbackLinks: { tokopediaUrl: "", tiktokShopUrl: "" },
    whatsappMessage:
      "Halo KATUJU, saya tertarik memesan *Rendang Daging Slice Katuju* (Rp 85.000). Apakah stok tersedia?",
    shortDescId: "Irisan daging sapi pilihan dengan bumbu rendang Minang karamelisasi penuh.",
    shortDescEn: "Selected beef slices slow-cooked in rich caramelized Minang rendang spices.",
    descriptionId:
      "Varian ikonik KATUJU berupa irisan daging sapi empuk yang dimasak perlahan bersama santan dan rempah segar Sumatera Barat. Diproses steril komersial retort ±121°C sehingga aroma dan tekstur tetap terjaga di suhu ruang tanpa pengawet.",
    descriptionEn:
      "KATUJU's signature sliced beef slow-braised in coconut milk and fresh West Sumatran spices. Commercially sterilized via ±121°C retort to lock in aroma and tenderness at room temperature with no preservatives.",
    ingredientsId: [
      "Daging sapi pilihan",
      "Santan kelapa",
      "Cabai merah & bawang",
      "Lengkuas, serai, jahe, kunyit",
      "Daun kunyit & daun jeruk",
      "Rempah kering Minang",
    ],
    ingredientsEn: [
      "Selected beef",
      "Coconut milk",
      "Red chili & shallots",
      "Galangal, lemongrass, ginger, turmeric",
      "Turmeric & kaffir lime leaves",
      "Traditional Minang spice blend",
    ],
    allergensId: "Periksa label kemasan final untuk informasi alergen.",
    allergensEn: "Check final pack label for complete allergen details.",
    servingId:
      "Rendam pouch tertutup dalam air panas 3–5 menit, atau tuang lalu panaskan sebentar di wajan/microwave. Siap santap bersama nasi hangat.",
    servingEn:
      "Submerge the sealed pouch in hot water for 3–5 minutes, or empty and warm briefly in a pan or microwave. Serve with steamed rice.",
    accentTone: "terracotta",
  },
  {
    slug: "rendang-meatball-katuju",
    name: "Rendang Meatball Katuju",
    nameEn: "Katuju Beef Meatball Rendang",
    brand: "KATUJU",
    category: "Daging",
    subCategoryId: "Daging",
    subCategoryEn: "Beef",
    price: 85000,
    weightLabel: "[Konfirmasi]",
    shelfLifeId: "12–24 bulan suhu ruang*",
    shelfLifeEn: "12–24 months ambient*",
    spiceLevel: 2,
    badges: ["Best Seller"],
    featured: true,
    inStock: true,
    imageSrc: null,
    shopeeUrl: "",
    fallbackLinks: { tokopediaUrl: "", tiktokShopUrl: "" },
    whatsappMessage:
      "Halo KATUJU, saya tertarik memesan *Rendang Meatball Katuju* (Rp 85.000). Apakah stok tersedia?",
    shortDescId: "Bola daging sapi padat yang menyerap sempurna pekatnya bumbu rendang Padang.",
    shortDescEn: "Hearty beef meatballs fully infused with bold Padang rendang paste.",
    descriptionId:
      "Pilihan praktis dan disukai berbagai usia. Tekstur bola daging yang kenyal berpadu dengan dedak rendang gurih-pedas yang kaya rempah, cocok untuk stok lauk rumah, bekal perjalanan, dan santapan cepat keluarga.",
    descriptionEn:
      "A practical family favorite pairing tender beef meatballs with aromatic, richly spiced rendang paste. Ideal for pantry stocking, travel meals, and quick dinners.",
    ingredientsId: [
      "Bola daging sapi",
      "Santan kelapa",
      "Cabai, bawang merah & putih",
      "Jahe, lengkuas, serai",
      "Rempah khas Minang",
    ],
    ingredientsEn: [
      "Beef meatballs",
      "Coconut milk",
      "Chili, shallots & garlic",
      "Ginger, galangal, lemongrass",
      "Minang spices",
    ],
    allergensId: "Periksa label kemasan final (termasuk bahan pengikat daging).",
    allergensEn: "Verify final packaging label for binder/allergen declarations.",
    servingId:
      "Rendam pouch tertutup dalam air panas 3–5 menit, atau panaskan di atas wajan selama 2–3 menit.",
    servingEn:
      "Submerge sealed pouch in hot water for 3–5 minutes, or warm in a skillet for 2–3 minutes.",
    accentTone: "terracotta",
  },
  {
    slug: "rendang-daging-suwir-katuju",
    name: "Rendang Daging Suwir Katuju",
    nameEn: "Katuju Shredded Beef Rendang",
    brand: "KATUJU",
    category: "Daging",
    subCategoryId: "Daging",
    subCategoryEn: "Beef",
    price: 80000,
    weightLabel: "[Konfirmasi]",
    shelfLifeId: "12–24 bulan suhu ruang*",
    shelfLifeEn: "12–24 months ambient*",
    spiceLevel: 2,
    badges: [],
    featured: true,
    inStock: true,
    imageSrc: null,
    shopeeUrl: "",
    fallbackLinks: { tokopediaUrl: "", tiktokShopUrl: "" },
    whatsappMessage:
      "Halo KATUJU, saya tertarik memesan *Rendang Daging Suwir Katuju* (Rp 80.000). Apakah stok tersedia?",
    shortDescId: "Suwiran daging sapi halus berbalut bumbu rendang kering yang praktis disantap.",
    shortDescEn: "Finely shredded beef coated in dry-toasted rendang spice for effortless meals.",
    descriptionId:
      "Dirancang untuk kemudahan maksimum di meja makan maupun perjalanan. Suwiran daging merata memastikan setiap sendok membawa keseimbangan rasa gurih santan, pedas hangat, dan harum rempah sangrai.",
    descriptionEn:
      "Crafted for effortless dining at home or on the move. Evenly shredded fibers deliver a balanced bite of caramelized coconut milk, gentle chili heat, and toasted spices.",
    ingredientsId: [
      "Daging sapi suwir",
      "Santan kelapa",
      "Bumbu halus cabai & bawang",
      "Daun kunyit, serai, rempah pilihan",
    ],
    ingredientsEn: [
      "Shredded beef",
      "Coconut milk",
      "Chili & allium paste",
      "Turmeric leaf, lemongrass, spices",
    ],
    allergensId: "Periksa label kemasan final untuk informasi alergen.",
    allergensEn: "Check final pack label for allergen declarations.",
    servingId:
      "Dapat langsung ditaburkan di atas nasi panas atau isian roti/lontong. Hangatkan 3 menit untuk aroma maksimal.",
    servingEn:
      "Enjoy directly over hot rice, flatbread, or rice cakes. Warm for 3 minutes for peak aroma.",
    accentTone: "terracotta",
  },
  {
    slug: "rendang-paru-katuju",
    name: "Rendang Paru Katuju",
    nameEn: "Katuju Beef Lung Rendang",
    brand: "KATUJU",
    category: "Daging",
    subCategoryId: "Daging / Jeroan",
    subCategoryEn: "Beef / Offal",
    price: 80000,
    weightLabel: "[Konfirmasi]",
    shelfLifeId: "12–24 bulan suhu ruang*",
    shelfLifeEn: "12–24 months ambient*",
    spiceLevel: 3,
    badges: [],
    featured: false,
    inStock: true,
    imageSrc: null,
    shopeeUrl: "",
    fallbackLinks: { tokopediaUrl: "", tiktokShopUrl: "" },
    whatsappMessage:
      "Halo KATUJU, saya tertarik memesan *Rendang Paru Katuju* (Rp 80.000). Apakah stok tersedia?",
    shortDescId: "Klasik rumah makan Padang dengan potongan paru sapi berbumbu rendang gelap.",
    shortDescEn: "A Padang dining classic featuring savory beef lung in dark rendang spice.",
    descriptionId:
      "Menghadirkan cita rasa autentik rendang paru yang khas dari Sumatera Barat. Diolah secara higienis lalu dimasak hingga bumbu meresap dalam dan tahan disimpan di suhu ruang.",
    descriptionEn:
      "Brings the unmistakable taste of classic West Sumatran lung rendang, prepared hygienically and slow-cooked until deeply infused and shelf-stable.",
    ingredientsId: [
      "Paru sapi pilihan",
      "Santan kelapa",
      "Cabai merah & bawang",
      "Rempah tradisional Minang",
    ],
    ingredientsEn: [
      "Selected beef lung",
      "Coconut milk",
      "Red chili & shallots",
      "Traditional Minang spices",
    ],
    allergensId: "Periksa label kemasan final untuk informasi alergen.",
    allergensEn: "Check final pack label for allergen declarations.",
    servingId:
      "Hangatkan 3–5 menit dengan merendam pouch di air panas, atau tumis sebentar hingga aroma keluar.",
    servingEn:
      "Warm the sealed pouch in hot water for 3–5 minutes, or briefly toss in a pan to release aroma.",
    accentTone: "navy",
  },
  {
    slug: "rendang-ayam-katuju",
    name: "Rendang Ayam Katuju",
    nameEn: "Katuju Chicken Rendang",
    brand: "KATUJU",
    category: "Ayam & Ikan",
    subCategoryId: "Unggas",
    subCategoryEn: "Poultry",
    price: 70000,
    weightLabel: "[Konfirmasi]",
    shelfLifeId: "12–24 bulan suhu ruang*",
    shelfLifeEn: "12–24 months ambient*",
    spiceLevel: 2,
    badges: ["Best Seller"],
    featured: true,
    inStock: true,
    imageSrc: null,
    shopeeUrl: "",
    fallbackLinks: { tokopediaUrl: "", tiktokShopUrl: "" },
    whatsappMessage:
      "Halo KATUJU, saya tertarik memesan *Rendang Ayam Katuju* (Rp 70.000). Apakah stok tersedia?",
    shortDescId: "Potongan ayam lembut berlumur bumbu rendang rempah harum khas Minang.",
    shortDescEn: "Tender chicken pieces simmered in fragrant Minangkabau rendang sauce.",
    descriptionId:
      "Alternatif ringan dan ramah keluarga dari rendang daging. Daging ayam tetap juicy berkat teknik pengemasan vakum retort suhu terkendali tanpa bahan pengawet.",
    descriptionEn:
      "A lighter, family-friendly companion to beef rendang. Controlled retort sterilization keeps the chicken juicy with zero preservatives.",
    ingredientsId: [
      "Daging ayam pilihan",
      "Santan kelapa",
      "Cabai, bawang, serai, lengkuas",
      "Daun jeruk & rempah Minang",
    ],
    ingredientsEn: [
      "Selected chicken",
      "Coconut milk",
      "Chili, shallots, lemongrass, galangal",
      "Kaffir lime leaf & Minang spices",
    ],
    allergensId: "Periksa label kemasan final untuk informasi alergen.",
    allergensEn: "Check final pack label for allergen declarations.",
    servingId:
      "Rendam pouch tertutup di air panas 3–5 menit, lalu sajikan bersama nasi hangat dan lalapan.",
    servingEn:
      "Submerge sealed pouch in hot water for 3–5 minutes and serve with steamed rice.",
    accentTone: "terracotta",
  },
  {
    slug: "rendang-lokan",
    name: "Rendang Lokan",
    nameEn: "Lokan Clam Rendang",
    brand: "KATUJU",
    category: "Ayam & Ikan",
    subCategoryId: "Hasil Laut",
    subCategoryEn: "Seafood",
    price: 70000,
    weightLabel: "[Konfirmasi]",
    shelfLifeId: "12–24 bulan suhu ruang*",
    shelfLifeEn: "12–24 months ambient*",
    spiceLevel: 2,
    badges: [],
    featured: false,
    inStock: true,
    imageSrc: null,
    shopeeUrl: "",
    fallbackLinks: { tokopediaUrl: "", tiktokShopUrl: "" },
    whatsappMessage:
      "Halo KATUJU, saya tertarik memesan *Rendang Lokan* (Rp 70.000). Apakah stok tersedia?",
    shortDescId: "Kuliner pesisir Sumatera Barat berbahan kerang lokan dengan bumbu rendang gurih.",
    shortDescEn: "A coastal West Sumatran specialty made with freshwater lokan clams.",
    descriptionId:
      "Warisan rasa daerah pesisir Minangkabau yang langka di luar Sumatera Barat. Diolah sesuai standar kelayakan pengolahan hasil laut (SKP-KKP) agar tetap segar, bersih, dan lezat.",
    descriptionEn:
      "A prized coastal Minangkabau delicacy processed under SKP-KKP seafood hygiene eligibility standards for lasting freshness and depth of flavor.",
    ingredientsId: [
      "Kerang lokan segar",
      "Santan kelapa",
      "Cabai merah & bawang",
      "Lengkuas, serai, daun kunyit",
    ],
    ingredientsEn: [
      "Lokan clams",
      "Coconut milk",
      "Red chili & shallots",
      "Galangal, lemongrass, turmeric leaf",
    ],
    allergensId: "Mengandung kerang/moluska (hasil laut).",
    allergensEn: "Contains shellfish/mollusks.",
    servingId:
      "Panaskan pouch tertutup dalam air panas 3–5 menit sebelum dibuka dan disajikan.",
    servingEn:
      "Warm the sealed pouch in hot water for 3–5 minutes before opening and serving.",
    accentTone: "navy",
  },
  {
    slug: "rendang-tuna",
    name: "Rendang Tuna",
    nameEn: "Tuna Rendang",
    brand: "KATUJU",
    category: "Ayam & Ikan",
    subCategoryId: "Hasil Laut",
    subCategoryEn: "Seafood",
    price: 70000,
    weightLabel: "[Konfirmasi]",
    shelfLifeId: "12–24 bulan suhu ruang*",
    shelfLifeEn: "12–24 months ambient*",
    spiceLevel: 2,
    badges: [],
    featured: true,
    inStock: true,
    imageSrc: null,
    shopeeUrl: "",
    fallbackLinks: { tokopediaUrl: "", tiktokShopUrl: "" },
    whatsappMessage:
      "Halo KATUJU, saya tertarik memesan *Rendang Tuna* (Rp 70.000). Apakah stok tersedia?",
    shortDescId: "Olahan ikan tuna kaya protein dipadu rempah rendang Padang bersertifikat SKP-KKP.",
    shortDescEn: "Protein-rich tuna slow-cooked in Padang rendang paste under SKP-KKP hygiene standards.",
    descriptionId:
      "Perpaduan gurih alami daging tuna dan bumbu rendang aromatik. Diproses di lini pengolahan yang memenuhi standar SKP-KKP sehingga cocok untuk stok harian, bekal praktis, hingga distribusi jarak jauh.",
    descriptionEn:
      "Naturally savory tuna meets aromatic rendang spices. Produced under SKP-KKP certified seafood handling standards for convenient everyday meals and travel.",
    ingredientsId: [
      "Ikan tuna pilihan",
      "Santan kelapa",
      "Cabai, bawang, rempah segar Minang",
    ],
    ingredientsEn: [
      "Selected tuna",
      "Coconut milk",
      "Chili, shallots, fresh Minang spices",
    ],
    allergensId: "Mengandung ikan (tuna).",
    allergensEn: "Contains fish (tuna).",
    servingId:
      "Rendam pouch tertutup dalam air panas 3–5 menit atau hangatkan singkat di wajan.",
    servingEn:
      "Submerge sealed pouch in hot water for 3–5 minutes or warm briefly in a skillet.",
    accentTone: "navy",
  },
  {
    slug: "rendang-jamur",
    name: "Rendang Jamur",
    nameEn: "Mushroom Vegan Rendang",
    brand: "KATUJU",
    category: "Vegan",
    subCategoryId: "Vegan / Nabati",
    subCategoryEn: "Vegan / Plant-Based",
    price: 55000,
    weightLabel: "[Konfirmasi]",
    shelfLifeId: "12–24 bulan suhu ruang*",
    shelfLifeEn: "12–24 months ambient*",
    spiceLevel: 2,
    badges: ["Vegan"],
    featured: true,
    inStock: true,
    imageSrc: null,
    shopeeUrl: "",
    fallbackLinks: { tokopediaUrl: "", tiktokShopUrl: "" },
    whatsappMessage:
      "Halo KATUJU, saya tertarik memesan *Rendang Jamur* (Rp 55.000). Apakah stok tersedia?",
    shortDescId: "Alternatif rendang nabati bertekstur kenyal untuk pencinta kuliner vegan dan traveler.",
    shortDescEn: "Savory plant-based mushroom rendang designed for vegan diners and global travel.",
    descriptionId:
      "Diracik khusus tanpa bahan hewani namun tetap mempertahankan kompleksitas rasa santan dan rempah rendang Minang. Sangat diminati untuk perjalanan internasional dan segmen pasar Eropa.",
    descriptionEn:
      "Crafted completely free of animal ingredients while retaining the deep richness of coconut milk and Minang spices. Popular for international travel and European markets.",
    ingredientsId: [
      "Jamur pilihan",
      "Santan kelapa",
      "Cabai merah & bawang",
      "Lengkuas, serai, kunyit, daun jeruk",
    ],
    ingredientsEn: [
      "Selected mushrooms",
      "Coconut milk",
      "Red chili & shallots",
      "Galangal, lemongrass, turmeric, kaffir lime leaf",
    ],
    allergensId: "Periksa label kemasan final untuk konfirmasi bebas alergen silang.",
    allergensEn: "Check final pack label for cross-contact disclosures.",
    servingId:
      "Rendam pouch tertutup di air panas 3–5 menit, sajikan dengan nasi hangat atau mie goreng.",
    servingEn:
      "Submerge sealed pouch in hot water for 3–5 minutes; pair with warm rice or noodles.",
    accentTone: "herbal",
  },
  {
    slug: "rendang-jengkol",
    name: "Rendang Jengkol",
    nameEn: "Jengkol Traditional Rendang",
    brand: "KATUJU",
    category: "Vegan",
    subCategoryId: "Tradisional / Nabati",
    subCategoryEn: "Traditional / Plant-Based",
    price: 55000,
    weightLabel: "[Konfirmasi]",
    shelfLifeId: "12–24 bulan suhu ruang*",
    shelfLifeEn: "12–24 months ambient*",
    spiceLevel: 3,
    badges: ["Vegan"],
    featured: false,
    inStock: true,
    imageSrc: null,
    shopeeUrl: "",
    fallbackLinks: { tokopediaUrl: "", tiktokShopUrl: "" },
    whatsappMessage:
      "Halo KATUJU, saya tertarik memesan *Rendang Jengkol* (Rp 55.000). Apakah stok tersedia?",
    shortDescId: "Sajian klasik Minang bertekstur pulen dengan bumbu rendang pedas menggugah selera.",
    shortDescEn: "Traditional tender jengkol simmered in richly spiced rendang sauce.",
    descriptionId:
      "Favorit pencinta kuliner rumahan Nusantara. Jengkol diolah matang hingga pulen dan dipadukan dengan bumbu rendang kaya rempah dalam kemasan kedap udara bebas bocor.",
    descriptionEn:
      "A beloved Nusantara comfort dish prepared tender and enveloped in full-bodied rendang paste, hermetically sealed to stay fresh at ambient temperature.",
    ingredientsId: [
      "Jengkol pilihan",
      "Santan kelapa",
      "Cabai merah & bawang",
      "Rempah tradisional Minang",
    ],
    ingredientsEn: [
      "Selected jengkol",
      "Coconut milk",
      "Red chili & shallots",
      "Traditional Minang spices",
    ],
    allergensId: "Berbasis nabati. Periksa label kemasan final.",
    allergensEn: "Plant-based. Check final pack label.",
    servingId:
      "Rendam pouch tertutup di air panas 3–5 menit, siap menemani nasi putih hangat.",
    servingEn:
      "Submerge sealed pouch in hot water for 3–5 minutes and serve with steamed rice.",
    accentTone: "herbal",
  },
  {
    slug: "rendang-jantung-pisang",
    name: "Rendang Jantung Pisang",
    nameEn: "Banana Blossom Vegan Rendang",
    brand: "KATUJU",
    category: "Vegan",
    subCategoryId: "Vegan / Nabati",
    subCategoryEn: "Vegan / Plant-Based",
    price: 55000,
    weightLabel: "[Konfirmasi]",
    shelfLifeId: "12–24 bulan suhu ruang*",
    shelfLifeEn: "12–24 months ambient*",
    spiceLevel: 2,
    badges: ["Vegan"],
    featured: false,
    inStock: true,
    imageSrc: null,
    shopeeUrl: "",
    fallbackLinks: { tokopediaUrl: "", tiktokShopUrl: "" },
    whatsappMessage:
      "Halo KATUJU, saya tertarik memesan *Rendang Jantung Pisang* (Rp 55.000). Apakah stok tersedia?",
    shortDescId: "Serat jantung pisang bersantap seperti daging suwir, kaya rempah dan 100% nabati.",
    shortDescEn: "Naturally fibrous banana blossom mimicking shredded meat in bold rendang spice.",
    descriptionId:
      "Inovasi nabati yang terinspirasi dari kekayaan dapur Minang. Serat lembut jantung pisang menyerap sempurna dedak rendang, cocok untuk diet plant-based maupun oleh-oleh modern.",
    descriptionEn:
      "A plant-based innovation rooted in Minang culinary wisdom. Tender banana blossom fibers soak up caramelized rendang spices effortlessly.",
    ingredientsId: [
      "Jantung pisang pilihan",
      "Santan kelapa",
      "Cabai merah & rempah segar",
    ],
    ingredientsEn: [
      "Selected banana blossom",
      "Coconut milk",
      "Red chili & fresh spices",
    ],
    allergensId: "Berbasis nabati. Periksa label kemasan final.",
    allergensEn: "Plant-based. Check final pack label.",
    servingId:
      "Panaskan pouch tertutup dalam air panas 3–5 menit sebelum disajikan.",
    servingEn:
      "Warm the sealed pouch in hot water for 3–5 minutes before serving.",
    accentTone: "herbal",
  },
  {
    slug: "pasta-rendang",
    name: "Pasta Rendang",
    nameEn: "Rendang Spice Paste",
    brand: "BARANUSA",
    brandNote: "Merek ritel Pasta Rendang dalam konfirmasi",
    category: "Bumbu",
    subCategoryId: "Bumbu Pasta",
    subCategoryEn: "Spice Paste",
    price: 45000,
    weightLabel: "[Konfirmasi]",
    shelfLifeId: "12–24 bulan suhu ruang*",
    shelfLifeEn: "12–24 months ambient*",
    spiceLevel: 2,
    badges: ["Bumbu"],
    featured: true,
    inStock: true,
    imageSrc: null,
    shopeeUrl: "",
    fallbackLinks: { tokopediaUrl: "", tiktokShopUrl: "" },
    whatsappMessage:
      "Halo KATUJU, saya tertarik memesan *Pasta Rendang* (Rp 45.000). Apakah stok tersedia?",
    shortDescId: "Bumbu pasta rendang siap masak berstandar retort untuk dapur rumah & HORECA.",
    shortDescEn: "Retort-sterilized rendang cooking paste for home kitchens and HORECA.",
    descriptionId:
      "Mempermudah proses memasak rendang autentik dari nol menjadi jauh lebih cepat dan konsisten. Cocok dipadukan dengan daging sapi, ayam, tahu, tempe, atau sayuran pilihan Anda.",
    descriptionEn:
      "Streamlines authentic rendang cooking with consistent spice balance. Ideal for beef, chicken, tofu, tempeh, or vegetables.",
    ingredientsId: [
      "Cabai merah & bawang",
      "Lengkuas, serai, jahe, kunyit",
      "Daun jeruk & daun kunyit",
      "Rempah kering Nusantara",
    ],
    ingredientsEn: [
      "Red chili & shallots",
      "Galangal, lemongrass, ginger, turmeric",
      "Kaffir lime & turmeric leaves",
      "Whole Nusantara spices",
    ],
    allergensId: "Periksa label kemasan final (termasuk santan/minyak).",
    allergensEn: "Check final packaging label for allergen details.",
    servingId:
      "Tumis pasta rendang bersama santan dan bahan lauk pilihan hingga matang dan meresap.",
    servingEn:
      "Simmer paste with coconut milk and your chosen protein or vegetables until tender and fragrant.",
    accentTone: "navy",
  },
  {
    slug: "rendang-ayam-for-kids",
    name: "Rendang Ayam For Kids",
    nameEn: "Kids Chicken Rendang",
    brand: "KATUJU",
    category: "For Kids",
    subCategoryId: "Seri Anak",
    subCategoryEn: "Kids Series",
    price: 40000,
    weightLabel: "[Konfirmasi]",
    shelfLifeId: "12–24 bulan suhu ruang*",
    shelfLifeEn: "12–24 months ambient*",
    spiceLevel: 0,
    badges: ["Kids"],
    featured: false,
    inStock: true,
    imageSrc: null,
    shopeeUrl: "",
    fallbackLinks: { tokopediaUrl: "", tiktokShopUrl: "" },
    whatsappMessage:
      "Halo KATUJU, saya tertarik memesan *Rendang Ayam For Kids* (Rp 40.000). Apakah stok tersedia?",
    shortDescId: "Racikan rendang ayam gurih lembut ramah anak tanpa rasa pedas menyengat.",
    shortDescEn: "Gentle, savory chicken rendang tailored for children with mild spice.",
    descriptionId:
      "Memperkenalkan kekayaan rempah Minangkabau sejak dini kepada anak-anak. Tekstur ayam lembut dengan profil bumbu hangat dan gurih tanpa pengawet.",
    descriptionEn:
      "Introduces young palates to Minangkabau spices gently. Soft chicken texture paired with a mildly aromatic, preservative-free sauce.",
    ingredientsId: [
      "Daging ayam pilihan",
      "Santan kelapa",
      "Bawang & rempah ramah anak",
    ],
    ingredientsEn: [
      "Selected chicken",
      "Coconut milk",
      "Shallots & mild kid-friendly spices",
    ],
    allergensId: "Periksa label kemasan final untuk informasi alergen.",
    allergensEn: "Check final pack label for allergen declarations.",
    servingId:
      "Hangatkan pouch tertutup di air panas 3 menit lalu sajikan bersama nasi hangat atau bubur.",
    servingEn:
      "Warm sealed pouch in hot water for 3 minutes and serve over warm rice.",
    accentTone: "gold",
  },
  {
    slug: "rendang-daging-for-kids",
    name: "Rendang Daging For Kids",
    nameEn: "Kids Beef Rendang",
    brand: "KATUJU",
    category: "For Kids",
    subCategoryId: "Seri Anak",
    subCategoryEn: "Kids Series",
    price: 45000,
    weightLabel: "[Konfirmasi]",
    shelfLifeId: "12–24 bulan suhu ruang*",
    shelfLifeEn: "12–24 months ambient*",
    spiceLevel: 0,
    badges: ["Kids"],
    featured: false,
    inStock: true,
    imageSrc: null,
    shopeeUrl: "",
    fallbackLinks: { tokopediaUrl: "", tiktokShopUrl: "" },
    whatsappMessage:
      "Halo KATUJU, saya tertarik memesan *Rendang Daging For Kids* (Rp 45.000). Apakah stok tersedia?",
    shortDescId: "Rendang daging sapi empuk berbumbu ringan, praktis untuk bekal sekolah dan perjalanan.",
    shortDescEn: "Tender mildly spiced beef rendang suited for school lunches and family trips.",
    descriptionId:
      "Solusi lauk praktis bebas pengawet bagi orang tua. Potongan daging dibuat empuk agar mudah dikunyah anak dengan aroma rempah yang harum namun lembut.",
    descriptionEn:
      "A convenient preservative-free meal option for busy parents. Tender beef cuts and gentle spice notes make every meal effortless.",
    ingredientsId: [
      "Daging sapi empuk",
      "Santan kelapa",
      "Bawang & rempah lembut",
    ],
    ingredientsEn: [
      "Tender beef",
      "Coconut milk",
      "Shallots & mild spices",
    ],
    allergensId: "Periksa label kemasan final untuk informasi alergen.",
    allergensEn: "Check final pack label for allergen declarations.",
    servingId:
      "Rendam pouch tertutup di air panas 3 menit sebelum dibuka dan disajikan.",
    servingEn:
      "Submerge sealed pouch in hot water for 3 minutes before serving.",
    accentTone: "gold",
  },
  {
    slug: "hampers-rendang",
    name: "Hampers Rendang",
    nameEn: "Rendang Gift Hampers",
    brand: "KATUJU",
    category: "Hampers",
    subCategoryId: "Hampers",
    subCategoryEn: "Gift Hampers",
    price: 210000,
    weightLabel: "[Isi Paket?]",
    shelfLifeId: "12–24 bulan suhu ruang*",
    shelfLifeEn: "12–24 months ambient*",
    spiceLevel: 2,
    badges: ["Hampers"],
    featured: true,
    inStock: true,
    imageSrc: null,
    shopeeUrl: "",
    fallbackLinks: { tokopediaUrl: "", tiktokShopUrl: "" },
    whatsappMessage:
      "Halo KATUJU, saya tertarik memesan *Hampers Rendang* (Rp 210.000) untuk hadiah/acara. Boleh info isi paket dan ketersediaan?",
    shortDescId: "Paket hadiah eksklusif berisi pilihan varian rendang unggulan KATUJU.",
    shortDescEn: "Curated gift box featuring selected signature KATUJU rendang varieties.",
    descriptionId:
      "Cocok untuk oleh-oleh khas Padang, bingkisan hari raya, apresiasi klien korporat, maupun hadiah keluarga. Hubungi admin melalui WhatsApp untuk opsi kartu ucapan dan pesanan jumlah besar.",
    descriptionEn:
      "Tailored for Padang souvenirs, festive gifting, corporate appreciation, and family occasions. Chat on WhatsApp for greeting cards and bulk orders.",
    ingredientsId: [
      "Kombinasi varian rendang KATUJU (isi paket final dikonfirmasi bersama admin)",
    ],
    ingredientsEn: [
      "Assorted KATUJU rendang pouches (exact bundle confirmed upon order)",
    ],
    allergensId: "Menyesuaikan kombinasi varian yang dipilih.",
    allergensEn: "Depends on selected bundle variants.",
    servingId:
      "Setiap pouch di dalam hampers siap dihangatkan dalam air panas 3–5 menit.",
    servingEn:
      "Each pouch inside is ready to warm in hot water for 3–5 minutes.",
    accentTone: "gold",
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getRelatedProducts(currentSlug: string, limit = 4): Product[] {
  const current = getProductBySlug(currentSlug);
  if (!current) return products.slice(0, limit);
  const sameCategory = products.filter(
    (p) => p.slug !== currentSlug && p.category === current.category
  );
  const others = products.filter(
    (p) => p.slug !== currentSlug && p.category !== current.category
  );
  return [...sameCategory, ...others].slice(0, limit);
}
