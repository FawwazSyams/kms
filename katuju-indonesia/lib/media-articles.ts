import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { z } from "zod";
import type { MediaArticle, MediaPhoto } from "@/data/media-articles";

const contentDir = path.join(process.cwd(), "content/sorotan-media");

const text = z.string().trim().min(1, "wajib diisi");
const date = z.iso.date("harus tanggal yang benar dengan format TTTT-BB-HH, contoh 2026-08-27");
const localFile = z
  .string()
  .startsWith("/", "harus diawali /, contoh /images/media/nama/1.webp")
  .refine((src) => existsSync(path.join(process.cwd(), "public", src)), {
    error: (issue) => `file tidak ditemukan: public${String(issue.input)}`,
  });

// Teks Inggris boleh kosong; teks Indonesia dipakai sebagai gantinya
const withEnglish = (p: Omit<MediaPhoto, "altEn"> & { altEn?: string }): MediaPhoto => ({
  ...p,
  altEn: p.altEn || p.altId,
});
const photoText = { altId: text, altEn: z.string().optional() };
const photo = z
  .object({ src: localFile, ...photoText, fit: z.literal("contain").optional() })
  .transform(withEnglish);
// Sampul juga boleh memakai thumbnail YouTube
const coverSrc = z.union([z.string().startsWith("https://i.ytimg.com/"), localFile]);
const coverPhoto = z.object({ src: coverSrc, ...photoText }).transform(withEnglish);

const media = z.discriminatedUnion("type", [
  z.object({
    type: z.literal("gallery"),
    photos: z.array(photo).min(1, "isi minimal satu foto"),
    creditId: text,
    creditEn: z.string().optional(),
  }),
  z.object({
    type: z.literal("video"),
    src: localFile,
    captionId: text,
    captionEn: z.string().optional(),
  }),
  z.object({
    type: z.literal("youtube"),
    youtubeId: z.string().regex(/^[\w-]{11}$/, "harus ID video YouTube 11 karakter"),
    captionId: text,
    captionEn: z.string().optional(),
  }),
]);

const articleSchema = z.strictObject({
  draft: z.boolean().default(false),
  tagId: text,
  tagEn: z.string().optional(),
  titleId: text,
  titleEn: z.string().optional(),
  source: text,
  date: date.optional(),
  sortDate: date.optional(),
  excerptId: text,
  excerptEn: z.string().optional(),
  bodyId: z.array(text).min(1, "isi minimal satu paragraf"),
  bodyEn: z.array(text).optional(),
  cover: coverPhoto.optional(),
  media,
  sources: z.array(z.object({ label: text, href: z.url("harus link lengkap https://") })).default([]),
});

function readArticle(file: string) {
  const fail = (detail: string) =>
    new Error(`Artikel content/sorotan-media/${file} belum benar:\n${detail}`);

  let json: unknown;
  try {
    json = JSON.parse(readFileSync(path.join(contentDir, file), "utf8"));
  } catch (error) {
    throw fail(`- format JSON rusak, cek koma dan tanda kutip (${(error as Error).message})`);
  }

  const parsed = articleSchema.safeParse(json);
  if (!parsed.success) {
    throw fail(
      parsed.error.issues.map((i) => `- ${i.path.join(".") || "isi file"}: ${i.message}`).join("\n")
    );
  }

  const { draft, sortDate, ...a } = parsed.data;
  if (!draft && JSON.stringify(a).includes("[ISI")) {
    throw fail('- masih ada teks contoh "[ISI ...]". Lengkapi dulu, atau kembalikan "draft": true');
  }

  const titleEn = a.titleEn || a.titleId;
  let assets: Pick<MediaArticle, "media" | "cover">;
  if (a.media.type === "gallery") {
    assets = {
      media: { ...a.media, creditEn: a.media.creditEn || a.media.creditId },
      cover: a.cover ?? a.media.photos[0],
    };
  } else {
    const captionEn = a.media.captionEn || a.media.captionId;
    if (a.media.type === "video" && !a.cover) {
      throw fail("- cover: wajib diisi untuk artikel dengan file video");
    }
    assets = {
      media: { ...a.media, captionEn },
      cover: a.cover ?? {
        src: `https://i.ytimg.com/vi/${a.media.type === "youtube" ? a.media.youtubeId : ""}/hqdefault.jpg`,
        altId: `Cuplikan video: ${a.titleId}`,
        altEn: `Video preview: ${titleEn}`,
      },
    };
  }

  const article: MediaArticle = {
    ...a,
    ...assets,
    slug: file.replace(/\.json$/, ""),
    titleEn,
    tagEn: a.tagEn || a.tagId,
    excerptEn: a.excerptEn || a.excerptId,
    bodyEn: a.bodyEn?.length ? a.bodyEn : a.bodyId,
  };
  return { article, draft, order: sortDate ?? a.date ?? "" };
}

/** Semua artikel dari yang terbaru. Draft hanya ikut saat `npm run dev`. */
export function getMediaArticles(): MediaArticle[] {
  return readdirSync(contentDir)
    .filter((file) => file.endsWith(".json"))
    .map(readArticle)
    .filter(({ draft }) => !draft || process.env.NODE_ENV === "development")
    .sort((a, b) => b.order.localeCompare(a.order))
    .map(({ article }) => article);
}
