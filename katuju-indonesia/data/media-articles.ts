export interface MediaPhoto {
  src: string;
  altId: string;
  altEn: string;
  /** "contain": foto tampil utuh di galeri, untuk foto yang sangat lebar */
  fit?: "contain";
}

export type MediaArticleAsset =
  | { type: "gallery"; photos: MediaPhoto[]; creditId: string; creditEn: string }
  | { type: "video"; src: string; captionId: string; captionEn: string }
  | { type: "youtube"; youtubeId: string; captionId: string; captionEn: string };

/** Isi artikel ada di content/sorotan-media/*.json dan dibaca oleh lib/media-articles.ts. */
export interface MediaArticle {
  slug: string;
  tagId: string;
  tagEn: string;
  titleId: string;
  titleEn: string;
  source: string;
  date?: string;
  excerptId: string;
  excerptEn: string;
  bodyId: string[];
  bodyEn: string[];
  cover: MediaPhoto;
  media: MediaArticleAsset;
  sources: Array<{ label: string; href: string }>;
}

export function formatArticleDate(date: string, locale: "id" | "en") {
  return new Intl.DateTimeFormat(locale === "id" ? "id-ID" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(date));
}
