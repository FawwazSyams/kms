export interface MediaPhoto {
  src: string;
  altId: string;
  altEn: string;
}

export type MediaArticleAsset =
  | { type: "gallery"; photos: MediaPhoto[]; creditId: string; creditEn: string }
  | { type: "video"; src: string; captionId: string; captionEn: string }
  | { type: "youtube"; youtubeId: string; captionId: string; captionEn: string };

export interface MediaArticle {
  slug: string;
  tagId: string;
  tagEn: string;
  titleId: string;
  titleEn: string;
  source: string;
  /** Tanggal peristiwa/tayang (YYYY-MM-DD); kosongkan bila belum pasti */
  date?: string;
  excerptId: string;
  excerptEn: string;
  bodyId: string[];
  bodyEn: string[];
  cover: MediaPhoto;
  media: MediaArticleAsset;
  sources: Array<{ label: string; href: string }>;
}

const apkasiPhoto = (n: number, altId: string, altEn: string): MediaPhoto => ({
  src: `/images/media/apkasi-2026/${n}.webp`,
  altId,
  altEn,
});

const apkasiPhotos: MediaPhoto[] = [
  apkasiPhoto(
    6,
    "Rombongan berfoto di booth pameran, salah satunya memegang hampers KATUJU",
    "Group photo at the exhibition booth, with one person holding a KATUJU hamper"
  ),
  apkasiPhoto(
    1,
    "Panggung peresmian pembukaan Apkasi Otonomi Expo 2026",
    "The opening ceremony stage of Apkasi Otonomi Expo 2026"
  ),
  apkasiPhoto(
    2,
    "Tamu berbincang di ruang pertemuan di sela acara",
    "Guests talking in a meeting room during the event"
  ),
  apkasiPhoto(
    5,
    "Tamu undangan bersalaman di ruang acara pembukaan",
    "Invited guests shaking hands in the opening ceremony hall"
  ),
  apkasiPhoto(
    3,
    "Pengunjung melihat produk di area pameran",
    "Visitors viewing products in the exhibition area"
  ),
  apkasiPhoto(
    4,
    "Foto bersama di depan booth Kabupaten Solok Selatan",
    "Group photo in front of the South Solok Regency booth"
  ),
];

/** Urut dari yang terbaru; artikel pertama menjadi berita utama di /sorotan-media. */
export const mediaArticles: MediaArticle[] = [
  {
    slug: "katuju-apkasi-otonomi-expo-2026",
    tagId: "Pameran Nasional",
    tagEn: "National Expo",
    titleId: "KATUJU di Apkasi Otonomi Expo 2026 yang Dibuka Wamendagri Bima Arya",
    titleEn: "KATUJU at Apkasi Otonomi Expo 2026, Opened by Vice Minister Bima Arya",
    source: "Disparbudpora Solok Selatan",
    date: "2026-08-27",
    excerptId:
      "Pemilik KATUJU ikut mewakili pebisnis muda asal Solok Selatan di pameran tahunan pemerintah kabupaten se-Indonesia.",
    excerptEn:
      "KATUJU's owner joined other young entrepreneurs from South Solok at the annual expo of Indonesia's regency governments.",
    bodyId: [
      "Wakil Menteri Dalam Negeri Bima Arya Sugiarto membuka Apkasi Otonomi Expo 2026 pada Kamis, 27 Agustus 2026, di ICE BSD City, Kabupaten Tangerang. Pameran tahunan ini mempertemukan pemerintah kabupaten dari seluruh Indonesia untuk urusan perdagangan, pariwisata, investasi, dan pengadaan.",
      "Kabupaten Solok Selatan menjadi salah satu pesertanya. Selain UMKM lokal, Disparbudpora Solok Selatan tahun ini mengajak pebisnis muda asal daerah itu yang sudah berkembang di perantauan. Salah satunya Ade, pemilik rendang KATUJU.",
      "Lewat kolaborasi ini, Disparbudpora berharap ide para perantau muda membuka peluang baru bagi Solok Selatan. Hampers KATUJU ikut tampil dalam foto bersama di booth pameran.",
    ],
    bodyEn: [
      "Vice Minister of Home Affairs Bima Arya Sugiarto opened Apkasi Otonomi Expo 2026 on Thursday, 27 August 2026, at ICE BSD City in Tangerang Regency. The annual expo brings together regency governments from across Indonesia for trade, tourism, investment, and procurement.",
      "South Solok Regency was one of the participants. Alongside local small businesses, its tourism office this year invited young entrepreneurs from the area who have built their businesses elsewhere. One of them is Ade, the owner of KATUJU rendang.",
      "The tourism office hopes the ideas of these young entrepreneurs will open new opportunities for South Solok. A KATUJU hamper also appeared in the group photo at the exhibition booth.",
    ],
    cover: apkasiPhotos[0],
    media: {
      type: "gallery",
      photos: apkasiPhotos,
      creditId: "Foto: Instagram @disparbudporasolsel",
      creditEn: "Photos: Instagram @disparbudporasolsel",
    },
    sources: [
      {
        label: "Instagram @disparbudporasolsel",
        href: "https://www.instagram.com/p/Dciet7RlKYn/",
      },
      {
        label: "Apkasi Expo",
        href: "https://apkasiexpo.com/apkasi-opens-aoe-2026-with-focus-on-markets-and-investment/",
      },
    ],
  },
  {
    slug: "karya-kreatif-indonesia-2026",
    tagId: "Kurasi Nasional",
    tagEn: "National Curation",
    titleId: "KATUJU Masuk Katalog Karya Kreatif Indonesia 2026",
    titleEn: "KATUJU Joins the Karya Kreatif Indonesia 2026 Catalog",
    source: "Karya Kreatif Indonesia",
    excerptId:
      "Terpilih sebagai bagian dari katalog kurasi UMKM unggulan Indonesia untuk produk pangan olahan.",
    excerptEn:
      "Selected for the curated catalog of leading Indonesian small businesses in processed food.",
    bodyId: [
      "KATUJU terpilih masuk katalog kurasi Karya Kreatif Indonesia (KKI) 2026 untuk kategori pangan olahan. Katalog ini memuat UMKM unggulan dari berbagai daerah di Indonesia.",
      "Video profil di halaman ini memperlihatkan proses di balik produknya: rempah yang ditakar, daging yang dimasak bersama bumbu di kuali, sampai pengemasan.",
    ],
    bodyEn: [
      "KATUJU was selected for the Karya Kreatif Indonesia (KKI) 2026 curated catalog in processed food. The catalog features leading small businesses from regions across Indonesia.",
      "The profile video on this page shows the work behind the products: measured spices, meat cooked with the paste in a large wok, and packing.",
    ],
    cover: {
      src: "/images/media/profil-katuju-rempah.webp",
      altId: "Wadah berisi aneka rempah di dapur KATUJU",
      altEn: "Containers of assorted spices in the KATUJU kitchen",
    },
    media: {
      type: "video",
      src: "/images/video/video.mp4",
      captionId: "Video profil KATUJU",
      captionEn: "KATUJU profile video",
    },
    sources: [{ label: "karyakreatifindonesia.co.id", href: "https://karyakreatifindonesia.co.id" }],
  },
  {
    slug: "gordon-ramsay-belajar-rendang",
    tagId: "Tradisi Rendang",
    tagEn: "Rendang Tradition",
    titleId: "Gordon Ramsay Belajar Memasak Rendang di Sumatera Barat",
    titleEn: "Gordon Ramsay Learns to Cook Rendang in West Sumatra",
    source: "National Geographic",
    date: "2020-06-28",
    excerptId:
      "Serial Gordon Ramsay: Uncharted membawa rendang Minangkabau ke penonton televisi dunia.",
    excerptEn:
      "The series Gordon Ramsay: Uncharted brought Minangkabau rendang to a worldwide television audience.",
    bodyId: [
      "Dalam serial Gordon Ramsay: Uncharted musim kedua, Gordon Ramsay datang ke Sumatera Barat untuk mempelajari masakan Minangkabau. Chef William Wongso menantangnya menguasai rendang daging.",
      "Ramsay belajar menghaluskan bumbu rendang dengan cobek dan ulekan. Di akhir perjalanan, ia memasak rendang daging dan rendang ikan untuk gubernur Sumatera Barat.",
      "Episode ini mengangkat tradisi rendang Minangkabau secara umum, bukan ulasan produk KATUJU. Tradisi yang sama menjadi dasar resep kami di Padang.",
    ],
    bodyEn: [
      "In season two of Gordon Ramsay: Uncharted, Gordon Ramsay travels to West Sumatra to study Minangkabau cooking. Chef William Wongso challenges him to master beef rendang.",
      "Ramsay learns to grind rendang paste with a cobek and ulekan, the local mortar and pestle. At the end of the trip, he cooks beef rendang and fish rendang for the governor of West Sumatra.",
      "The episode covers the Minangkabau rendang tradition in general and is not a review of KATUJU products. That same tradition is the basis of our recipes in Padang.",
    ],
    cover: {
      src: "https://i.ytimg.com/vi/7Pe0AwDgNws/sddefault.jpg",
      altId: "Cuplikan video Gordon Ramsay memasak rendang",
      altEn: "Preview of the video of Gordon Ramsay cooking rendang",
    },
    media: {
      type: "youtube",
      youtubeId: "7Pe0AwDgNws",
      captionId: "Video: kanal YouTube Viva Indonesia, dari serial National Geographic",
      captionEn: "Video: Viva Indonesia YouTube channel, from the National Geographic series",
    },
    sources: [
      {
        label: "National Geographic",
        href: "https://www.nationalgeographic.com/shows/gordon-ramsay-uncharted/gordon-ramsay-s2-indonesia-cooking/",
      },
      { label: "YouTube", href: "https://www.youtube.com/watch?v=7Pe0AwDgNws" },
    ],
  },
];

export function getMediaArticle(slug: string) {
  return mediaArticles.find((article) => article.slug === slug);
}

export function formatArticleDate(date: string, locale: "id" | "en") {
  return new Intl.DateTimeFormat(locale === "id" ? "id-ID" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(date));
}
