import { siteConfig } from "@/data/site-config";

export type ProductBrand = "KATUJU" | "BARANUSA" | "MAMBUMI";

export type ProductFilterCategory =
  | "Semua"
  | "Daging"
  | "Ayam & Ikan"
  | "Vegan"
  | "Bumbu"
  | "For Kids"
  | "Nasi Siap Saji"
  | "Paket Duo"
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
  price: number | null; // null = harga dikonfirmasi via admin
  weightLabel: string;
  shelfLifeId: string;
  shelfLifeEn: string;
  spiceLevel: 0 | 1 | 2 | 3;
  badges: ProductBadgeType[];
  featured: boolean;
  inStock: boolean;
  imageSrc: string | null; // letakkan di public/images/products/<slug>.webp saat tersedia
  shopeeUrl: string;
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
  accentTone: "terracotta" | "deep" | "gold" | "herbal";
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
    { id: "Nasi Siap Saji", labelId: "Nasi Siap Saji", labelEn: "Ready Rice Meals" },
    { id: "Paket Duo", labelId: "Paket Duo", labelEn: "Duo Bundles" },
    { id: "Hampers", labelId: "Hampers", labelEn: "Hampers" },
  ];

// ---------------------------------------------------------------------------
// SKU tambahan berdasarkan foto produk resmi di public/images/products.
// Harga, gramasi & isi paket final dikonfirmasi via admin (price: null).
// ---------------------------------------------------------------------------

type ProductSeed = Pick<
  Product,
  "slug" | "name" | "nameEn" | "category" | "subCategoryId" | "subCategoryEn" | "shortDescId" | "shortDescEn"
> &
  Partial<Omit<Product, "slug">> & {
    /** Isi paket / komponen yang tertera di foto kemasan */
    contentsId?: string[];
    contentsEn?: string[];
  };

const AMBIENT_SHELF_ID = "Hingga 12 bulan suhu ruang*";
const AMBIENT_SHELF_EN = "Up to 12 months ambient*";

function createProduct(seed: ProductSeed): Product {
  const { contentsId, contentsEn, ...rest } = seed;
  const isBundle = seed.category === "Hampers" || seed.category === "Paket Duo";
  const isRice = seed.category === "Nasi Siap Saji";

  return {
    brand: "KATUJU",
    price: null,
    weightLabel: "[Konfirmasi]",
    shelfLifeId: AMBIENT_SHELF_ID,
    shelfLifeEn: AMBIENT_SHELF_EN,
    spiceLevel: 2,
    badges: [],
    featured: false,
    inStock: true,
    imageSrc: `/images/products/${seed.slug}.webp`,
    shopeeUrl: "",
    whatsappMessage: `Halo KATUJU, saya tertarik memesan *${seed.name}*. Boleh info harga${isBundle ? ", isi paket," : ""
      } dan ketersediaan stoknya?`,
    descriptionId: `${seed.shortDescId} Diproses steril komersial retort ±121°C sehingga aman disimpan di suhu ruang tanpa pengawet, praktis untuk stok rumah, bekal perjalanan, maupun oleh-oleh khas Padang.`,
    descriptionEn: `${seed.shortDescEn} Commercially sterilized via ±121°C retort for safe room-temperature storage with no preservatives — ideal for the pantry, travel, or Padang souvenirs.`,
    ingredientsId: contentsId ?? ["Komposisi lengkap tertera pada label kemasan"],
    ingredientsEn: contentsEn ?? ["Full ingredients listed on the pack label"],
    allergensId: isBundle
      ? "Menyesuaikan varian di dalam paket. Periksa label setiap kemasan."
      : "Periksa label kemasan final untuk informasi alergen.",
    allergensEn: isBundle
      ? "Depends on the variants inside. Check each pack label."
      : "Check final pack label for complete allergen details.",
    servingId: isRice
      ? "Rendam pouch tertutup dalam air panas 5–7 menit, atau tuang ke piring lalu hangatkan di microwave. Siap santap tanpa perlu memasak nasi."
      : isBundle
        ? "Setiap pouch siap dihangatkan dalam air panas 3–5 menit sebelum disajikan."
        : "Rendam pouch tertutup dalam air panas 3–5 menit, atau tuang lalu panaskan sebentar di wajan/microwave. Siap santap bersama nasi hangat.",
    servingEn: isRice
      ? "Submerge the sealed pouch in hot water for 5–7 minutes, or plate and warm in a microwave. Ready to eat, no rice cooking needed."
      : isBundle
        ? "Each pouch is ready to warm in hot water for 3–5 minutes before serving."
        : "Submerge the sealed pouch in hot water for 3–5 minutes, or empty and warm briefly in a pan or microwave. Serve with steamed rice.",
    accentTone: "terracotta",
    ...rest,
  };
}

const additionalProducts: Product[] = [
  // --- Satuan ---
  createProduct({
    slug: "rendang-singkong",
    name: "Rendang Cassava (Singkong)",
    nameEn: "Cassava Rendang",
    category: "Vegan",
    subCategoryId: "Nabati",
    subCategoryEn: "Plant-Based",
    weightLabel: "250 g",
    price: 114000,
    badges: ["Vegan"],
    accentTone: "herbal",
    shortDescId: "Potongan singkong pulen berbalut bumbu rendang Minang yang pekat dan legit.",
    shortDescEn: "Tender cassava chunks coated in rich, caramelized Minang rendang spices.",
  }),
  createProduct({
    slug: "rendang-seporsi",
    name: "Rendang Meatball Seporsi Isi 3 Potong",
    nameEn: "Single-Serve Meatball Rendang (3 Pieces)",
    category: "Daging",
    subCategoryId: "Kemasan Cicip",
    subCategoryEn: "Tasting Pack",
    weightLabel: "80 g",
    price: 45200,
    shortDescId: "Kemasan cicip 80 g berisi 3 potong rendang meatball / daging giling, pas untuk sekali makan.",
    shortDescEn: "80 g tasting pack with 3 pieces of meatball / minced beef rendang, perfect for one meal.",
  }),
  createProduct({
    slug: "rendang-seporsi-isi-1",
    name: "Rendang Daging Seporsi Isi 1 Potong",
    nameEn: "Single-Serve Beef Rendang (1 Piece)",
    category: "Daging",
    subCategoryId: "Kemasan Cicip",
    subCategoryEn: "Tasting Pack",
    weightLabel: "80 g",
    price: 42400,
    shortDescId: "Kemasan cicip 80 g berisi 1 potong rendang daging sapi utuh untuk sekali santap.",
    shortDescEn: "80 g tasting pack with one whole piece of beef rendang for a single serving.",
  }),

  // --- Nasi Siap Saji ---
  createProduct({
    slug: "nasi-goreng-rendang",
    name: "Nasi Goreng Rendang",
    nameEn: "Rendang Fried Rice",
    category: "Nasi Siap Saji",
    subCategoryId: "Nasi Siap Saji",
    subCategoryEn: "Ready Rice Meal",
    weightLabel: "250 g",
    badges: ["Best Seller"],
    price: 60000,
    featured: true,
    shortDescId: "Nasi goreng berbumbu rendang dalam pouch retort 250 g — pertama di Indonesia, tinggal hangatkan.",
    shortDescEn: "Rendang-spiced fried rice in a 250 g retort pouch — a first in Indonesia, just heat and eat.",
  }),
  createProduct({
    slug: "nasi-gurih-siap-saji-rendang-daging",
    imageSrc: "/images/products/studio/nasi-gurih-siap-saji-rendang-daging.webp",
    name: "Nasi Gurih Lauk Rendang Daging Siap Saji",
    nameEn: "Ready-to-Eat Savory Rice with Beef Rendang",
    category: "Nasi Siap Saji",
    subCategoryId: "Nasi Siap Saji",
    subCategoryEn: "Ready Rice Meal",
    weightLabel: "250 g",
    price: 82500,
    shortDescId: "Nasi gurih lengkap dengan lauk rendang daging sapi dalam satu pouch 250 g.",
    shortDescEn: "Savory rice complete with beef rendang in a single 250 g pouch.",
  }),
  createProduct({
    slug: "nasi-gurih-siap-saji-ayam-balado",
    imageSrc: "/images/products/studio/nasi-gurih-siap-saji-ayam-balado.webp",
    name: "Nasi Gurih Lauk Ayam Balado Siap Saji",
    nameEn: "Ready-to-Eat Savory Rice with Chicken Balado",
    category: "Nasi Siap Saji",
    subCategoryId: "Nasi Siap Saji",
    subCategoryEn: "Ready Rice Meal",
    weightLabel: "250 g",
    price: 78750,
    shortDescId: "Nasi gurih dengan ayam balado pedas khas Minang, praktis dalam pouch 250 g.",
    shortDescEn: "Savory rice with spicy Minang-style chicken balado in a handy 250 g pouch.",
  }),
  createProduct({
    slug: "nasi-gurih-siap-saji-ayam-asam-manis",
    imageSrc: "/images/products/studio/nasi-gurih-siap-saji-ayam-asam-manis.webp",
    name: "Nasi Gurih Lauk Ayam Asam Manis Siap Saji",
    nameEn: "Ready-to-Eat Savory Rice with Sweet & Sour Chicken",
    category: "Nasi Siap Saji",
    subCategoryId: "Nasi Siap Saji",
    subCategoryEn: "Ready Rice Meal",
    weightLabel: "250 g",
    price: 78750,
    spiceLevel: 1,
    shortDescId: "Nasi gurih dengan ayam saus asam manis yang segar, siap santap dalam pouch 250 g.",
    shortDescEn: "Savory rice with tangy sweet & sour chicken, ready to eat in a 250 g pouch.",
  }),
  createProduct({
    slug: "nasi-gurih-siap-saji-gulai-ikan",
    imageSrc: "/images/products/studio/nasi-gurih-siap-saji-gulai-ikan.webp",
    name: "Nasi Gurih Lauk Gulai Ikan Tuna Siap Saji",
    nameEn: "Ready-to-Eat Savory Rice with Tuna Gulai",
    category: "Nasi Siap Saji",
    subCategoryId: "Nasi Siap Saji",
    subCategoryEn: "Ready Rice Meal",
    weightLabel: "250 g",
    price: 86000,
    accentTone: "deep",
    allergensId: "Mengandung ikan (tuna). Periksa label kemasan final.",
    allergensEn: "Contains fish (tuna). Check final pack label.",
    shortDescId: "Nasi gurih dengan gulai ikan tuna berkuah kuning kaya rempah, praktis dalam pouch 250 g.",
    shortDescEn: "Savory rice with turmeric-rich tuna gulai curry in a convenient 250 g pouch.",
  }),

  // --- Paket Duo ---
  createProduct({
    slug: "paket-duo-best-seller-1",
    name: "Paket Duo Banyak Peminat 1",
    nameEn: "Best Seller Duo Bundle 1",
    category: "Paket Duo",
    subCategoryId: "Paket Duo",
    subCategoryEn: "Duo Bundle",
    badges: ["Best Seller"],
    price: 214000,
    weightLabel: "250 g",
    featured: true,
    shortDescId: "Paket dua varian terlaris: Rendang Daging dan Rendang Lokan.",
    shortDescEn: "Two best-selling variants: Beef Rendang and Lokan Clam Rendang.",
    contentsId: ["1 pouch Rendang Daging", "1 pouch Rendang Lokan"],
    contentsEn: ["1 pouch Beef Rendang", "1 pouch Lokan Clam Rendang"],
  }),
  createProduct({
    slug: "paket-duo-best-seller-2",
    name: "Paket Duo Banyak Peminat 2",
    nameEn: "Best Seller Duo Bundle 2",
    category: "Paket Duo",
    subCategoryId: "Paket Duo",
    subCategoryEn: "Duo Bundle",
    badges: ["Best Seller"],
    price: 192000,
    weightLabel: "200 g",
    shortDescId: "Paket dua varian terlaris: Rendang Jantung Pisang dan Rendang Daging Giling.",
    shortDescEn: "Two best-selling variants: Banana Blossom Rendang and Minced Beef Rendang.",
    contentsId: ["1 pouch Rendang Jantung Pisang", "1 pouch Rendang Daging Giling"],
    contentsEn: ["1 pouch Banana Blossom Rendang", "1 pouch Minced Beef Rendang"],
  }),
  createProduct({
    slug: "paket-duo-best-seller-3",
    name: "Paket Duo Best Seller 3",
    nameEn: "Best Seller Duo Bundle 3",
    category: "Paket Duo",
    subCategoryId: "Paket Duo",
    subCategoryEn: "Duo Bundle",
    badges: ["Best Seller"],
    price: 184000,
    weightLabel: "200 g",
    shortDescId: "Paket dua varian terlaris: Rendang Lokan dan Rendang Ayam.",
    shortDescEn: "Two best-selling variants: Lokan Clam Rendang and Chicken Rendang.",
    contentsId: ["1 pouch Rendang Lokan", "1 pouch Rendang Ayam"],
    contentsEn: ["1 pouch Lokan Clam Rendang", "1 pouch Chicken Rendang"],
  }),
  createProduct({
    slug: "paket-duo-hemat-1",
    name: "Paket Duo Hemat 1",
    nameEn: "Value Duo Bundle 1",
    category: "Paket Duo",
    subCategoryId: "Paket Duo",
    subCategoryEn: "Duo Bundle",
    shortDescId: "Paket hemat Nasi Goreng Rendang dan Rendang Daging untuk makan praktis.",
    shortDescEn: "Value bundle of Rendang Fried Rice and Beef Rendang for an easy meal.",
    price: 134000,
    weightLabel: "200 g",
    contentsId: ["1 pouch Nasi Goreng Rendang", "1 pouch Rendang Daging"],
    contentsEn: ["1 pouch Rendang Fried Rice", "1 pouch Beef Rendang"],
  }),
  createProduct({
    slug: "paket-duo-hemat-2",
    name: "Paket Duo Hemat 2",
    nameEn: "Value Duo Bundle 2",
    category: "Paket Duo",
    subCategoryId: "Paket Duo",
    subCategoryEn: "Duo Bundle",
    shortDescId: "Paket hemat Nasi Goreng Rendang dan Rendang Lokan untuk makan praktis.",
    shortDescEn: "Value bundle of Rendang Fried Rice and Lokan Clam Rendang for an easy meal.",
    price: 118000,
    weightLabel: "200 g",
    contentsId: ["1 pouch Nasi Goreng Rendang", "1 pouch Rendang Lokan"],
    contentsEn: ["1 pouch Rendang Fried Rice", "1 pouch Lokan Clam Rendang"],
  }),
  createProduct({
    slug: "paket-duo-super-hemat-1",
    name: "Paket Duo Super Hemat 1",
    nameEn: "Super Value Duo Bundle 1",
    category: "Paket Duo",
    subCategoryId: "Paket Duo",
    subCategoryEn: "Duo Bundle",
    price: 114000,
    weightLabel: "250 g",
    shortDescId: "Paket super hemat Nasi Goreng Rendang dan Rendang Jamur.",
    shortDescEn: "Super value bundle of Rendang Fried Rice and Mushroom Rendang.",
    contentsId: ["1 pouch Nasi Goreng Rendang", "1 pouch Rendang Jamur"],
    contentsEn: ["1 pouch Rendang Fried Rice", "1 pouch Mushroom Rendang"],
  }),
  createProduct({
    slug: "paket-duo-super-hemat-2",
    name: "Paket Duo Super Hemat 2",
    nameEn: "Super Value Duo Bundle 2",
    category: "Paket Duo",
    subCategoryId: "Paket Duo",
    subCategoryEn: "Duo Bundle",
    price: 114000,
    weightLabel: "250 g",
    shortDescId: "Paket super hemat Nasi Goreng Rendang dan Rendang Jengkol.",
    shortDescEn: "Super value bundle of Rendang Fried Rice and Jengkol Rendang.",
    contentsId: ["1 pouch Nasi Goreng Rendang", "1 pouch Rendang Jengkol"],
    contentsEn: ["1 pouch Rendang Fried Rice", "1 pouch Jengkol Rendang"],
  }),
  createProduct({
    slug: "paket-duo-vegan-1",
    name: "Paket Duo Vegan 1",
    nameEn: "Vegan Duo Bundle 1",
    category: "Paket Duo",
    subCategoryId: "Paket Duo Vegan",
    subCategoryEn: "Vegan Duo Bundle",
    badges: ["Vegan"],
    accentTone: "herbal",
    price: 210000,
    weightLabel: "200 g",
    shortDescId: "Paket nabati Rendang Jantung Pisang dan Rendang Singkong.",
    shortDescEn: "Plant-based bundle of Banana Blossom Rendang and Cassava Rendang.",
    contentsId: ["1 pouch Rendang Jantung Pisang", "1 pouch Rendang Singkong"],
    contentsEn: ["1 pouch Banana Blossom Rendang", "1 pouch Cassava Rendang"],
  }),
  createProduct({
    slug: "paket-duo-vegan-2",
    name: "Paket Duo Vegan 2",
    nameEn: "Vegan Duo Bundle 2",
    category: "Paket Duo",
    subCategoryId: "Paket Duo Vegan",
    subCategoryEn: "Vegan Duo Bundle",
    badges: ["Vegan"],
    price: 210000,
    weightLabel: "200 g",
    accentTone: "herbal",
    shortDescId: "Paket nabati Rendang Jamur dan Rendang Jengkol.",
    shortDescEn: "Plant-based bundle of Mushroom Rendang and Jengkol Rendang.",
    contentsId: ["1 pouch Rendang Jamur", "1 pouch Rendang Jengkol"],
    contentsEn: ["1 pouch Mushroom Rendang", "1 pouch Jengkol Rendang"],
  }),

  // --- Hampers ---
  createProduct({
    slug: "hampers-best-seller",
    name: "Hampers Banyak Peminat",
    nameEn: "Best Seller Hampers",
    category: "Hampers",
    subCategoryId: "Hampers",
    subCategoryEn: "Gift Hampers",
    badges: ["Hampers", "Best Seller"],
    price: 236000,
    weightLabel: "200 g",
    accentTone: "gold",
    shortDescId: "Hampers berisi tiga varian terlaris: Rendang Lokan, Rendang Daging, dan Rendang Jantung Pisang.",
    shortDescEn: "Gift box with three best sellers: Lokan Clam, Beef, and Banana Blossom Rendang.",
    contentsId: ["Rendang Lokan", "Rendang Daging", "Rendang Jantung Pisang"],
    contentsEn: ["Lokan Clam Rendang", "Beef Rendang", "Banana Blossom Rendang"],
  }),
  createProduct({
    slug: "hampers-idul-fitri",
    imageSrc: "/images/products/studio/hampers-idul-fitri.webp",
    name: "Hampers Idul Fitri Premium",
    nameEn: "Premium Eid al-Fitr Hampers",
    category: "Hampers",
    subCategoryId: "Hampers Hari Raya",
    subCategoryEn: "Festive Hampers",
    badges: ["Hampers"],
    price: 300000,
    weightLabel: "200 g",
    accentTone: "gold",
    shortDescId: "Hampers Idul Fitri premium berisi Rendang Lokan, Rendang Ayam, dan Rendang Daging.",
    shortDescEn: "Premium Eid al-Fitr gift box with Lokan Clam, Chicken, and Beef Rendang.",
    contentsId: ["Rendang Lokan", "Rendang Ayam", "Rendang Daging"],
    contentsEn: ["Lokan Clam Rendang", "Chicken Rendang", "Beef Rendang"],
  }),
  createProduct({
    slug: "hampers-rendang-ramadhan",
    imageSrc: "/images/products/studio/hampers-rendang-ramadhan.webp",
    name: "Hampers Ramadhan Eksklusif",
    nameEn: "Exclusive Ramadan Hampers",
    category: "Hampers",
    subCategoryId: "Hampers Hari Raya",
    subCategoryEn: "Festive Hampers",
    badges: ["Hampers"],
    price: 310000,
    weightLabel: "200 g",
    accentTone: "gold",
    shortDescId: "Hampers Ramadhan berisi Rendang Suwir, Rendang Daging Giling, dan Rendang Jamur.",
    shortDescEn: "Ramadan gift box with Shredded Beef, Minced Beef, and Mushroom Rendang.",
    contentsId: ["Rendang Suwir", "Rendang Daging Giling", "Rendang Jamur"],
    contentsEn: ["Shredded Beef Rendang", "Minced Beef Rendang", "Mushroom Rendang"],
  }),
  createProduct({
    slug: "hampers-meat-series",
    name: "Hampers Meat Series",
    nameEn: "Meat Series Hampers",
    category: "Hampers",
    subCategoryId: "Hampers",
    subCategoryEn: "Gift Hampers",
    badges: ["Hampers"],
    price: 295000,
    weightLabel: "200 g",
    accentTone: "gold",
    shortDescId: "Hampers khusus pencinta daging: Rendang Daging Giling, Rendang Daging, dan Rendang Suwir.",
    shortDescEn: "For meat lovers: Minced Beef, Beef, and Shredded Beef Rendang.",
    contentsId: ["Rendang Daging Giling", "Rendang Daging", "Rendang Suwir"],
    contentsEn: ["Minced Beef Rendang", "Beef Rendang", "Shredded Beef Rendang"],
  }),
  createProduct({
    slug: "hampers-seafood",
    name: "Hampers Seafood",
    nameEn: "Seafood Hampers",
    category: "Hampers",
    subCategoryId: "Hampers",
    subCategoryEn: "Gift Hampers",
    badges: ["Hampers"],
    price: 238000,
    weightLabel: "250 g",
    accentTone: "gold",
    shortDescId: "Hampers hasil laut berisi Rendang Lokan dan Rendang Tuna.",
    shortDescEn: "Seafood gift box with Lokan Clam Rendang and Tuna Rendang.",
    contentsId: ["2 pouch Rendang Lokan", "1 pouch Rendang Tuna"],
    contentsEn: ["2 pouches Lokan Clam Rendang", "1 pouch Tuna Rendang"],
  }),
  createProduct({
    slug: "hampers-spesial",
    name: "Hampers Spesial",
    nameEn: "Special Hampers",
    category: "Hampers",
    subCategoryId: "Hampers",
    subCategoryEn: "Gift Hampers",
    badges: ["Hampers"],
    price: 260000,
    weightLabel: " 250 g",
    accentTone: "gold",
    shortDescId: "Hampers spesial berisi Rendang Tuna, Rendang Daging, dan Rendang Ayam.",
    shortDescEn: "Special gift box with Tuna, Beef, and Chicken Rendang.",
    contentsId: ["Rendang Tuna", "Rendang Daging", "Rendang Ayam"],
    contentsEn: ["Tuna Rendang", "Beef Rendang", "Chicken Rendang"],
  }),
  createProduct({
    slug: "hampers-vegan-series",
    name: "Hampers Vegan Series",
    nameEn: "Vegan Series Hampers",
    category: "Hampers",
    subCategoryId: "Hampers Vegan",
    subCategoryEn: "Vegan Hampers",
    badges: ["Hampers", "Vegan"],
    price: 232000,
    weightLabel: "250 g",
    accentTone: "herbal",
    shortDescId: "Hampers nabati berisi Rendang Jantung Pisang, Rendang Jamur, dan Rendang Singkong.",
    shortDescEn: "Plant-based gift box with Banana Blossom, Mushroom, and Cassava Rendang.",
    contentsId: ["Rendang Jantung Pisang", "Rendang Jamur", "Rendang Singkong"],
    contentsEn: ["Banana Blossom Rendang", "Mushroom Rendang", "Cassava Rendang"],
  }),
  createProduct({
    slug: "hampers-vegan-series-2",
    name: "Hampers Vegan Series 2",
    nameEn: "Vegan Series Hampers 2",
    category: "Hampers",
    subCategoryId: "Hampers Vegan",
    subCategoryEn: "Vegan Hampers",
    badges: ["Hampers", "Vegan"],
    price: 232000,
    weightLabel: "250 g",
    accentTone: "herbal",
    shortDescId: "Hampers nabati berisi Rendang Jantung Pisang, Rendang Jamur, dan Rendang Jengkol.",
    shortDescEn: "Plant-based gift box with Banana Blossom, Mushroom, and Jengkol Rendang.",
    contentsId: ["Rendang Jantung Pisang", "Rendang Jamur", "Rendang Jengkol"],
    contentsEn: ["Banana Blossom Rendang", "Mushroom Rendang", "Jengkol Rendang"],
  }),
];

const baseProducts: Product[] = [
  {
    slug: "rendang-daging-slice-katuju",
    name: "Rendang Daging Sapi",
    nameEn: "Beef Rendang",
    brand: "KATUJU",
    category: "Daging",
    subCategoryId: "Daging",
    subCategoryEn: "Beef",
    price: 138000,
    weightLabel: "200 g",
    shelfLifeId: "Hingga 12 bulan suhu ruang*",
    shelfLifeEn: "Up to 12 months ambient*",
    spiceLevel: 2,
    badges: ["Best Seller"],
    featured: true,
    inStock: true,
    imageSrc: "/images/products/studio/rendang-daging.webp",
    shopeeUrl: "",
    whatsappMessage:
      "Halo KATUJU, saya tertarik memesan *Rendang Daging Sapi* (Rp 138.000). Apakah stok tersedia?",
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
    name: "Rendang Meatball (Daging Giling)",
    nameEn: "Beef Meatball Rendang",
    brand: "KATUJU",
    category: "Daging",
    subCategoryId: "Daging",
    subCategoryEn: "Beef",
    price: 138000,
    weightLabel: "200g",
    shelfLifeId: "Hingga 12 bulan suhu ruang*",
    shelfLifeEn: "Up to 12 months ambient*",
    spiceLevel: 2,
    badges: ["Best Seller"],
    featured: true,
    inStock: true,
    imageSrc: "/images/products/studio/rendang-daging-giling.webp",
    shopeeUrl: "",
    whatsappMessage:
      "Halo KATUJU, saya tertarik memesan *Rendang Meatball (Daging Giling)* (Rp 138.000). Apakah stok tersedia?",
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
    name: "Rendang Daging Sapi Suwir",
    nameEn: "Shredded Beef Rendang",
    brand: "KATUJU",
    category: "Daging",
    subCategoryId: "Daging",
    subCategoryEn: "Beef",
    price: 132000,
    weightLabel: "200 g",
    shelfLifeId: "Hingga 12 bulan suhu ruang*",
    shelfLifeEn: "Up to 12 months ambient*",
    spiceLevel: 2,
    badges: [],
    featured: true,
    inStock: true,
    imageSrc: "/images/products/studio/rendang-suwir.webp",
    shopeeUrl: "",
    whatsappMessage:
      "Halo KATUJU, saya tertarik memesan *Rendang Daging Sapi Suwir* (Rp 132.000). Apakah stok tersedia?",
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
    name: "Rendang Paru",
    nameEn: "Beef Lung Rendang",
    brand: "KATUJU",
    category: "Daging",
    subCategoryId: "Daging / Jeroan",
    subCategoryEn: "Beef / Offal",
    price: 124000,
    weightLabel: "200 g",
    shelfLifeId: "Hingga 12 bulan suhu ruang*",
    shelfLifeEn: "Up to 12 months ambient*",
    spiceLevel: 3,
    badges: [],
    featured: false,
    inStock: true,
    imageSrc: "/images/products/studio/rendang-paru.webp",
    shopeeUrl: "",
    whatsappMessage:
      "Halo KATUJU, saya tertarik memesan *Rendang Paru* (Rp 80.000). Apakah stok tersedia?",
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
    accentTone: "deep",
  },
  {
    slug: "rendang-ayam-katuju",
    name: "Rendang Ayam",
    nameEn: "Chicken Rendang",
    brand: "KATUJU",
    category: "Ayam & Ikan",
    subCategoryId: "Unggas",
    subCategoryEn: "Poultry",
    price: 70000,
    weightLabel: "200 g",
    shelfLifeId: "Hingga 12 bulan suhu ruang*",
    shelfLifeEn: "Up to 12 months ambient*",
    spiceLevel: 2,
    badges: ["Best Seller"],
    featured: true,
    inStock: true,
    imageSrc: "/images/products/studio/rendang-ayam.webp",
    shopeeUrl: "",
    whatsappMessage:
      "Halo KATUJU, saya tertarik memesan *Rendang Ayam* (Rp 70.000). Apakah stok tersedia?",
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
    price: 136000,
    weightLabel: "200 g",
    shelfLifeId: "Hingga 12 bulan suhu ruang*",
    shelfLifeEn: "Up to 12 months ambient*",
    spiceLevel: 2,
    badges: [],
    featured: false,
    inStock: true,
    imageSrc: "/images/products/studio/rendang-lokan.webp",
    shopeeUrl: "",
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
    accentTone: "deep",
  },
  {
    slug: "rendang-tuna",
    name: "Rendang Tuna",
    nameEn: "Tuna Rendang",
    brand: "KATUJU",
    category: "Ayam & Ikan",
    subCategoryId: "Hasil Laut",
    subCategoryEn: "Seafood",
    price: 126000,
    weightLabel: "200 g",
    shelfLifeId: "Hingga 12 bulan suhu ruang*",
    shelfLifeEn: "Up to 12 months ambient*",
    spiceLevel: 2,
    badges: [],
    featured: true,
    inStock: true,
    imageSrc: "/images/products/studio/rendang-tuna.webp",
    shopeeUrl: "",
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
    accentTone: "deep",
  },
  {
    slug: "rendang-jamur",
    name: "Rendang Jamur",
    nameEn: "Mushroom Vegan Rendang",
    brand: "KATUJU",
    category: "Vegan",
    subCategoryId: "Vegan / Nabati",
    subCategoryEn: "Vegan / Plant-Based",
    price: 154000,
    weightLabel: "200 g",
    shelfLifeId: "Hingga 12 bulan suhu ruang*",
    shelfLifeEn: "Up to 12 months ambient*",
    spiceLevel: 2,
    badges: ["Vegan"],
    featured: true,
    inStock: true,
    imageSrc: "/images/products/studio/rendang-jamur.webp",
    shopeeUrl: "",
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
    price: 154000,
    weightLabel: "200 g",
    shelfLifeId: "Hingga 12 bulan suhu ruang*",
    shelfLifeEn: "Up to 12 months ambient*",
    spiceLevel: 3,
    badges: ["Vegan"],
    featured: false,
    inStock: true,
    imageSrc: "/images/products/studio/rendang-jengkol.webp",
    shopeeUrl: "",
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
    price: 134000,
    weightLabel: "[Konfirmasi]",
    shelfLifeId: "Hingga 12 bulan suhu ruang*",
    shelfLifeEn: "Up to 12 months ambient*",
    spiceLevel: 2,
    badges: ["Vegan"],
    featured: false,
    inStock: true,
    imageSrc: "/images/products/studio/rendang-jantung-pisang.webp",
    shopeeUrl: "",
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
    name: "Bumbu Rendang (Pasta Rendang)",
    nameEn: "Rendang Spice Paste",
    brand: "BARANUSA",
    brandNote: "Merek ritel Pasta Rendang dalam konfirmasi",
    category: "Bumbu",
    subCategoryId: "Bumbu Pasta",
    subCategoryEn: "Spice Paste",
    price: 62500,
    weightLabel: "250 g",
    shelfLifeId: "Hingga 12 bulan suhu ruang*",
    shelfLifeEn: "Up to 12 months ambient*",
    spiceLevel: 2,
    badges: ["Bumbu"],
    featured: true,
    inStock: true,
    imageSrc: "/images/products/studio/pasta-rendang.webp",
    shopeeUrl: "",
    whatsappMessage:
      "Halo KATUJU, saya tertarik memesan *Bumbu Rendang (Pasta Rendang)* (Rp 45.000). Apakah stok tersedia?",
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
    accentTone: "deep",
  },
  {
    slug: "rendang-ayam-for-kids",
    name: "Rendang Suwir Anak Rasa Ayam",
    nameEn: "Kids Shredded Chicken Rendang",
    brand: "KATUJU",
    category: "For Kids",
    subCategoryId: "Seri Anak",
    subCategoryEn: "Kids Series",
    price: 65000,
    weightLabel: "80 g",
    shelfLifeId: "Hingga 12 bulan suhu ruang*",
    shelfLifeEn: "Up to 12 months ambient*",
    spiceLevel: 0,
    badges: ["Kids"],
    featured: false,
    inStock: true,
    imageSrc: "/images/products/studio/rendang-suwir-khusus-anak-daging-ayam.webp",
    shopeeUrl: "",
    whatsappMessage:
      "Halo KATUJU, saya tertarik memesan *Rendang Suir Anak Rasa Ayam* (Rp 40.000). Apakah stok tersedia?",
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
    name: "Rendang Suwir Anak Rasa Daging Sapi",
    nameEn: "Kids Shredded Beef Rendang",
    brand: "KATUJU",
    category: "For Kids",
    subCategoryId: "Seri Anak",
    subCategoryEn: "Kids Series",
    price: 45000,
    weightLabel: "80 g",
    shelfLifeId: "12–24 bulan suhu ruang*",
    shelfLifeEn: "12–24 months ambient*",
    spiceLevel: 0,
    badges: ["Kids"],
    featured: false,
    inStock: true,
    imageSrc: "/images/products/studio/rendang-suwir-khusus-anak-rendang-daging.webp",
    shopeeUrl: "",
    whatsappMessage:
      "Halo KATUJU, saya tertarik memesan *Rendang Suir Anak Rasa Daging Sapi* (Rp 45.000). Apakah stok tersedia?",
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
    name: "Hampers Lebaran Eksklusif",
    nameEn: "Exclusive Lebaran Hampers",
    brand: "KATUJU",
    category: "Hampers",
    subCategoryId: "Hampers",
    subCategoryEn: "Gift Hampers",
    price: 315000,
    weightLabel: "3 varian rendang",
    shelfLifeId: "Hingga 12 bulan suhu ruang*",
    shelfLifeEn: "Up to 12 months ambient*",
    spiceLevel: 2,
    badges: ["Hampers"],
    featured: true,
    inStock: true,
    imageSrc: "/images/products/studio/hampers-rendang-lebaran.webp",
    shopeeUrl: "",
    whatsappMessage:
      "Halo KATUJU, saya tertarik memesan *Hampers Lebaran Eksklusif* (Rp 210.000) untuk hadiah/acara. Apakah stok tersedia?",
    shortDescId: "Hampers Lebaran eksklusif berisi Rendang Daging, Rendang Tuna, dan Rendang Paru.",
    shortDescEn: "Exclusive Lebaran gift box with Beef, Tuna, and Beef Lung Rendang.",
    descriptionId:
      "Cocok untuk oleh-oleh khas Padang, bingkisan hari raya, apresiasi klien korporat, maupun hadiah keluarga. Hubungi admin melalui WhatsApp untuk opsi kartu ucapan dan pesanan jumlah besar.",
    descriptionEn:
      "Tailored for Padang souvenirs, festive gifting, corporate appreciation, and family occasions. Chat on WhatsApp for greeting cards and bulk orders.",
    ingredientsId: ["Rendang Daging", "Rendang Tuna", "Rendang Paru"],
    ingredientsEn: ["Beef Rendang", "Tuna Rendang", "Beef Lung Rendang"],
    allergensId: "Mengandung ikan (tuna). Periksa label setiap kemasan.",
    allergensEn: "Contains fish (tuna). Check each pack label.",
    servingId:
      "Setiap pouch di dalam hampers siap dihangatkan dalam air panas 3–5 menit.",
    servingEn:
      "Each pouch inside is ready to warm in hot water for 3–5 minutes.",
    accentTone: "gold",
  },
  ...additionalProducts,
];

// ---------------------------------------------------------------------------
// Tautan Shopee per produk.
// Tempel URL listing Shopee resmi tiap SKU di sini (key = slug produk), contoh:
//   "rendang-daging-slice-katuju": "https://shopee.co.id/Rendang-Daging-i.123456.789012",
// Jika belum diisi, tombol Shopee membuka toko resmi KATUJU di Shopee.
// ---------------------------------------------------------------------------
export const shopeeProductLinks: Partial<Record<string, string>> = {
  "rendang-daging-slice-katuju":
    "https://shopee.co.id/Rendang-Daging-Sapi-by-Katuju-200gr-%25E2%2580%2593-Ready-to-Eat-Rasa-Autentik-Asli-Padang-Tahan-12-Bulan-Suhu-Ruang-i.109780587.14137784482",
  "rendang-meatball-katuju":
    "https://shopee.co.id/Rendang-Meatball-(Daging-Giling)-by-Katuju-%25E2%2580%2593-Ready-to-Eat-Asli-Padang-Rasa-Autentik-Tahan-12-Bulan-Suhu-Ruang-i.109780587.42675994533",
  "rendang-daging-suwir-katuju":
    "https://shopee.co.id/Rendang-Daging-Sapi-Suwir-by-Katuju-200gr-%25E2%2580%2593-Ready-to-Eat-Rasa-Autentik-Asli-Padang-Tahan-12-Bulan-Suhu-Ruang-i.109780587.14238370167",
  "rendang-paru-katuju":
    "https://shopee.co.id/Rendang-Paru-by-Katuju-%25E2%2580%2593-Ready-to-Eat-Asli-Padang-Rasa-Autentik-Tahan-12-Bulan-Suhu-Ruang-i.109780587.4336423589",
  "rendang-ayam-katuju":
    "https://shopee.co.id/Rendang-Ayam-by-Katuju-200gr-%25E2%2580%2593-Ready-to-Eat-Rasa-Autentik-Asli-Padang-Tahan-12-Bulan-Suhu-Ruang-i.109780587.10183180339",
  "rendang-lokan":
    "https://shopee.co.id/Rendang-Lokan-by-Katuju-200gr-%25E2%2580%2593-Ready-to-Eat-Rasa-Autentik-Asli-Padang-Tahan-12-Bulan-Suhu-Ruang-i.109780587.1731419245",
  "rendang-tuna":
    "https://shopee.co.id/Rendang-Tuna-by-Katuju-200gr-%25E2%2580%2593-Ready-to-Eat-Rasa-Autentik-Asli-Padang-Tahan-12-Bulan-Suhu-Ruang-i.109780587.23759903986",
  "rendang-jamur":
    "https://shopee.co.id/Rendang-Jamur-by-Katuju-200gr-%25E2%2580%2593-Ready-to-Eat-Rasa-Autentik-Asli-Padang-Tahan-12-Bulan-Suhu-Ruang-i.109780587.43525190136",
  "rendang-jengkol":
    "https://shopee.co.id/Rendang-Jengkol-by-Katuju-200gr-%25E2%2580%2593-Ready-to-Eat-Rasa-Autentik-Asli-Padang-Tahan-12-Bulan-Suhu-Ruang-i.109780587.41425180935",
  "rendang-jantung-pisang":
    "https://shopee.co.id/Rendang-Jantung-Pisang-by-Katuju-%25E2%2580%2593-Ready-to-Eat-Asli-Padang-Rasa-Autentik-Tahan-12-Bulan-Suhu-Ruang-i.109780587.51800537676",
  "rendang-singkong":
    "https://shopee.co.id/Rendang-Cassava-(Singkong)-by-Katuju-%25E2%2580%2593-Ready-to-Eat-Asli-Padang-Rasa-Autentik-Tahan-12-Bulan-Suhu-Ruang-i.109780587.51900547448",
  "pasta-rendang":
    "https://shopee.co.id/Bumbu-Rendang-(Pasta-Rendang)-by-Katuju-%25E2%2580%2593-250gr-Asli-Padang-Rasa-Autentik-Tahan-12-Bulan-Suhu-Ruang-i.109780587.8734817758",
  "rendang-ayam-for-kids":
    "https://shopee.co.id/Rendang-Suir-Anak-Rasa-Ayam-80gr-Tidak-Pedas-Lauk-Anak-Praktis-Siap-Saji-Tahan-12-Bulan-i.109780587.50458675421",
  "rendang-daging-for-kids":
    "https://shopee.co.id/Rendang-Suir-Anak-Rasa-Daging-Sapi-80gr-Tidak-Pedas-Lauk-Anak-Siap-Saji-Retort-Food-Tahan-Lama-i.109780587.51108680299",
  "rendang-seporsi":
    "https://shopee.co.id/-NEW-LAUNCHING-Katuju-Rendang-Meatball-80g-(Kemasaan-Coba-Coba)-Isi-3-Potong-Lauk-Siap-Saji-Tanpa-Pengawet-Halal-i.109780587.46163780981",
  "rendang-seporsi-isi-1":
    "https://shopee.co.id/-NEW-LAUNCHING-Katuju-Rendang-Daging-Seporsi-80-Gram-(Kemasan-Coba-coba)-Isi-1-Potong-Daging-i.109780587.51913743245",
  "nasi-gurih-siap-saji-rendang-daging":
    "https://shopee.co.id/Nasi-Gurih-Lauk-Rendang-Daging-Siap-Saji-by-Katuju-%25E2%2580%2593-Ready-to-Eat-Asli-Padang-Rasa-Autentik-Tahan-12-Bulan-Suhu-Ruang-i.109780587.26188271320",
  "nasi-gurih-siap-saji-ayam-balado":
    "https://shopee.co.id/Nasi-Gurih-Lauk-Ayam-Balado-Siap-Saji-by-Katuju-%25E2%2580%2593-Ready-to-Eat-Asli-Padang-Rasa-Autentik-Tahan-12-Bulan-Suhu-Ruang-i.109780587.41175181580",
  "nasi-gurih-siap-saji-ayam-asam-manis":
    "https://shopee.co.id/Nasi-Gurih-Lauk-Ayam-Asam-Manis-Siap-Saji-by-Katuju-%25E2%2580%2593-Ready-to-Eat-Asli-Padang-Rasa-Autentik-Tahan-12-Bulan-Suhu-Ruang-i.109780587.40057064571",
  "nasi-gurih-siap-saji-gulai-ikan":
    "https://shopee.co.id/Nasi-Gurih-Lauk-Gulai-Ikan-Tuna-Siap-Saji-by-Katuju-%25E2%2580%2593-Ready-to-Eat-Asli-Padang-Rasa-Autentik-Tahan-12-Bulan-Suhu-Ruang-i.109780587.44425190294",
  "paket-duo-best-seller-1":
    "https://shopee.co.id/Paket-Duo-Banyak-Peminat-1-by-Katuju-%25E2%2580%2593-Rendang-Daging-Lokan-Ready-to-Eat-Makanan-Minang-i.109780587.46956182754",
  "paket-duo-best-seller-2":
    "https://shopee.co.id/Paket-Duo-Banyak-Peminat-2-by-Katuju-%25E2%2580%2593-Rendang-Daging-Giling-Jantung-Pisang-Ready-to-Eat-Makanan-Minang-i.109780587.48562560570",
  "paket-duo-best-seller-3":
    "https://shopee.co.id/Paket-Duo-Best-Seller-3-by-Katuju-%25E2%2580%2593-Rendang-Ayam-Lokan-Asli-Padang-Ready-to-Eat-i.109780587.26594236725",
  "paket-duo-hemat-1":
    "https://shopee.co.id/Paket-Duo-Hemat-by-Katuju-%25E2%2580%2593-Rendang-Daging-Nasi-Goreng-Rendang-Ready-to-Eat-Asli-Padang-Siap-Santap-i.109780587.46756186433",
  "paket-duo-hemat-2":
    "https://shopee.co.id/Paket-Duo-Hemat-by-Katuju-Nasi-Goreng-Rendang-Rendang-Lokan-Ready-to-Eat-Makanan-Minang-i.109780587.49862549245",
  "paket-duo-super-hemat-1":
    "https://shopee.co.id/Paket-Super-Hemat-1-by-Katuju-Rendang-Jamur-Nasi-Goreng-Rendang-Ready-to-Eat-Masakan-Minang-i.109780587.57862529174",
  "paket-duo-super-hemat-2":
    "https://shopee.co.id/Paket-Duo-Super-Hemat-by-Katuju-Nasi-Goreng-Rendang-Rendang-Jengkol-Ready-to-Eat-Masakan-Khas-Minang-i.109780587.42181858946",
  "paket-duo-vegan-1":
    "https://shopee.co.id/Paket-Duo-Vegan-by-Katuju-Rendang-Singkong-Jantung-Pisang-Ready-to-Eat-Masakan-Minang-i.109780587.52612524216",
  "paket-duo-vegan-2":
    "https://shopee.co.id/Paket-Duo-Vegan-2-Rendang-Jamur-Rendang-Jengkol-Ready-to-Eat-Masakan-Minang-i.109780587.45712555727",
  "hampers-best-seller":
    "https://shopee.co.id/Hampers-Banyak-Peminat-by-Katuju-%25E2%2580%2593-Rendang-Daging-Lokan-Jantung-Pisang-Asli-Minang-Ready-to-Eat-i.109780587.54306158117",
  "hampers-idul-fitri":
    "https://shopee.co.id/Hampers-Idul-Fitri-Premium-by-Katuju-%25E2%2580%2593-Paket-Rendang-Lokan-Ayam-Rendang-Daging-Ready-to-Eat-i.109780587.51956204537",
  "hampers-rendang-ramadhan":
    "https://shopee.co.id/Hampers-Ramadhan-Eksklusif-by-Katuju-%25E2%2580%2593-Rendang-Daging-Suwir-Jamur-Daging-Giling-i.109780587.47656219903",
  "hampers-rendang":
    "https://shopee.co.id/Hampers-Lebaran-Eksklusif-by-Katuju-%25E2%2580%2593-Rendang-Daging-Tuna-Rendang-Paru-i.109780587.46756230996",
  "hampers-meat-series":
    "https://shopee.co.id/Hampers-Meat-Series-by-Katuju-Rendang-Daging-Slice-Daging-Giling-(Meatball)-Daging-Suwir-Ready-to-Eat-i.109780587.57812529469",
  "hampers-seafood":
    "https://shopee.co.id/Hampers-Seafood-by-Katuju-2-Rendang-Tuna-Rendang-Lokan-Ready-to-Eat-Masakan-Khas-Minang-i.109780587.55812524649",
  "hampers-spesial":
    "https://shopee.co.id/Hampers-Spesial-by-Katuju-Rendang-Daging-Tuna-Ayam-Ready-to-Eat-Makanan-Khas-Minang-i.109780587.50856166659",
  "hampers-vegan-series":
    "https://shopee.co.id/Hampers-Vegan-Series-by-Katuju-Rendang-Jamur-Jantung-Pisang-Singkong-Ready-to-Eat-Masakan-Khas-Minang-i.109780587.42378755686",
  "hampers-vegan-series-2":
    "https://shopee.co.id/Hampers-Vegan-Series-2-Katuju-Rendang-Jantung-Pisang-Jamur-Jengkol-200gr-Halal-Vegan-i.109780587.53262524730",
};

export const products: Product[] = baseProducts.map((product) => ({
  ...product,
  shopeeUrl:
    shopeeProductLinks[product.slug] ||
    product.shopeeUrl ||
    siteConfig.marketplaces.shopeeStoreUrl,
}));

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
