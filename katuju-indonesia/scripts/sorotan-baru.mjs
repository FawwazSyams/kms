// Membuat draft artikel Sorotan Media. Panduan: content/sorotan-media/README.md
import { existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";
import { createInterface } from "node:readline";
import { parseArgs } from "node:util";
import sharp from "sharp";

const root = path.resolve(import.meta.dirname, "..");
const stop = (message) => {
  console.error(`\nBatal: ${message}`);
  process.exit(1);
};

const { values } = parseArgs({
  options: {
    judul: { type: "string" },
    tanggal: { type: "string" },
    sumber: { type: "string" },
    link: { type: "string" },
    media: { type: "string" },
  },
});

const questions = [
  ["judul", "Judul artikel: "],
  ["tanggal", "Tanggal peristiwa (TTTT-BB-HH, contoh 2026-08-27): "],
  ["sumber", "Nama sumber (contoh: Padang Ekspres): "],
  ["link", "Link sumber (https://...): "],
  ["media", "Link YouTube, atau lokasi folder/file foto: "],
];
if (questions.some(([key]) => !values[key])) {
  const rl = createInterface({ input: process.stdin });
  const lines = rl[Symbol.asyncIterator]();
  for (const [key, question] of questions) {
    while (!values[key]) {
      process.stdout.write(question);
      const { value, done } = await lines.next();
      if (done) stop("semua pertanyaan perlu dijawab.");
      values[key] = value.trim();
    }
  }
  rl.close();
}

const { judul, tanggal, sumber, link } = values;
const parsedDate = new Date(`${tanggal}T00:00:00Z`);
if (
  !/^\d{4}-\d{2}-\d{2}$/.test(tanggal) ||
  Number.isNaN(parsedDate.getTime()) ||
  parsedDate.toISOString().slice(0, 10) !== tanggal
) {
  stop(`tanggal "${tanggal}" tidak valid. Formatnya TTTT-BB-HH, contoh 2026-08-27.`);
}
if (!URL.canParse(link) || !/^https?:/.test(link)) stop(`link sumber "${link}" tidak valid.`);

const slug = judul
  .normalize("NFKD")
  .toLowerCase()
  .replace(/[^a-z0-9\s-]/g, "")
  .trim()
  .split(/[\s-]+/)
  .slice(0, 9)
  .join("-");
if (!slug) stop("judul perlu berisi huruf atau angka.");

const articleFile = path.join(root, "content/sorotan-media", `${slug}.json`);
const photoDir = path.join(root, "public/images/media", slug);
if (existsSync(articleFile)) stop(`artikel ${slug} sudah ada.`);

async function buildMedia() {
  const youtubeId = values.media.match(
    /(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/))([\w-]{11})/
  )?.[1];
  if (youtubeId) return { type: "youtube", youtubeId, captionId: `Video: ${sumber}`, captionEn: "" };
  if (/^https?:/.test(values.media)) {
    stop("hanya link YouTube yang bisa dipakai. Untuk Instagram, unduh fotonya ke satu folder dulu.");
  }

  // Terminal macOS menambahkan \ atau kutip saat folder diseret ke jendela
  const input = values.media.replace(/^(['"])(.*)\1$/, "$2").replace(/\\(.)/g, "$1");
  const source = path.resolve(input.replace(/^~(?=\/)/, process.env.HOME ?? "~"));
  if (!existsSync(source)) stop(`folder atau file tidak ditemukan: ${source}`);
  const files = (
    statSync(source).isDirectory() ? readdirSync(source).map((f) => path.join(source, f)) : [source]
  )
    .filter((f) => /\.(jpe?g|png|webp|avif|tiff?)$/i.test(f) && !path.basename(f).startsWith("."))
    .sort((a, b) => a.localeCompare(b, "id", { numeric: true }));
  if (!files.length) stop("tidak ada foto JPG, PNG, atau WebP di lokasi itu.");
  if (existsSync(photoDir)) stop(`folder public/images/media/${slug} sudah ada.`);

  // Semua foto diproses di memori dulu supaya tidak ada sisa file bila satu foto rusak
  const outputs = [];
  for (const file of files) {
    try {
      outputs.push(
        await sharp(file)
          .rotate()
          .resize({ width: 1440, withoutEnlargement: true })
          .webp({ quality: 80 })
          .toBuffer()
      );
    } catch {
      stop(`foto tidak bisa dibaca: ${path.basename(file)}`);
    }
  }
  mkdirSync(photoDir, { recursive: true });
  return {
    type: "gallery",
    photos: outputs.map((buffer, i) => {
      writeFileSync(path.join(photoDir, `${i + 1}.webp`), buffer);
      return {
        src: `/images/media/${slug}/${i + 1}.webp`,
        altId: `[ISI keterangan foto ${i + 1}]`,
        altEn: "",
      };
    }),
    creditId: `Foto: ${sumber}`,
    creditEn: "",
  };
}

const media = await buildMedia();
const article = {
  draft: true,
  tagId: "[ISI kategori, contoh: Pameran Nasional]",
  tagEn: "",
  titleId: judul,
  titleEn: "",
  source: sumber,
  date: tanggal,
  excerptId: "[ISI ringkasan satu kalimat]",
  excerptEn: "",
  bodyId: ["[ISI paragraf pertama]", "[ISI paragraf kedua]"],
  bodyEn: [],
  media,
  sources: [{ label: sumber, href: link }],
};
writeFileSync(articleFile, `${JSON.stringify(article, null, 2)}\n`, { flag: "wx" });

console.log(`
Draft dibuat: content/sorotan-media/${slug}.json
${media.type === "gallery" ? `Foto dikompres: ${media.photos.length} file di public/images/media/${slug}/\n` : ""}
Langkah berikutnya:
1. Buka file itu dan ganti semua teks [ISI ...].
2. Lihat hasilnya dengan npm run dev, lalu buka http://localhost:3000/sorotan-media/${slug}
3. Ubah "draft": true menjadi "draft": false, lalu commit dan push.`);
