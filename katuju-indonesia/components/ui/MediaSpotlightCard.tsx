"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { formatArticleDate, type MediaArticle } from "@/data/media-articles";
import { useLanguage } from "@/contexts/LanguageContext";
import { revealItemVariants } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

interface MediaSpotlightCardProps {
  article: MediaArticle;
  headingAs?: "h2" | "h3";
  /** Berita utama: media di kiri, teks di kanan (md ke atas) */
  wide?: boolean;
  /** Lebar gambar di layar bila kartu tidak mengikuti grid 2 kolom */
  sizes?: string;
  /** Untuk kartu sempit di slider: judul lebih kecil, deskripsi dipotong 2 baris secara visual */
  compact?: boolean;
}

export function MediaSpotlightCard({
  article,
  headingAs: Heading = "h3",
  wide = false,
  sizes = wide ? "(max-width: 768px) 100vw, 700px" : "(max-width: 768px) 100vw, 50vw",
  compact = false,
}: MediaSpotlightCardProps) {
  const { locale, t } = useLanguage();
  const { cover, media } = article;

  return (
    <motion.article
      variants={revealItemVariants}
      className={cn(
        "group relative flex w-full flex-col overflow-hidden rounded-3xl border border-black/6 bg-surface transition-shadow duration-300 hover:shadow-[0_18px_40px_-20px_rgba(42,29,6,0.35)]",
        wide && "md:col-span-2 md:flex-row"
      )}
    >
      <div
        className={cn(
          "relative aspect-video overflow-hidden bg-gold-950",
          wide && "md:aspect-[16/10] md:w-3/5 md:shrink-0"
        )}
      >
        <Image
          src={cover.src}
          alt={t(cover.altId, cover.altEn)}
          fill
          unoptimized={cover.src.startsWith("https://")}
          sizes={sizes}
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {media.type !== "gallery" && (
          <span
            aria-hidden="true"
            className="absolute bottom-3 left-3 inline-flex h-11 w-11 items-center justify-center rounded-full bg-gold-400 text-gold-950"
          >
            <Play className="ml-0.5 h-5 w-5 fill-current" />
          </span>
        )}
      </div>

      <div className={cn("flex flex-1 flex-col p-6", wide && "md:justify-center md:p-10")}>
        <p className="text-xs font-semibold text-spice-700">{t(article.tagId, article.tagEn)}</p>
        <Heading
          className={cn(
            "mt-2 font-display text-xl leading-snug font-bold text-gold-900",
            wide && "md:text-3xl md:leading-tight",
            compact && "text-lg leading-snug"
          )}
        >
          {/* after:inset-0 membuat seluruh kartu bisa diklik lewat satu tautan */}
          <Link
            href={`/sorotan-media/${article.slug}`}
            className="decoration-2 underline-offset-4 group-hover:text-gold-400 after:absolute after:inset-0 after:rounded-3xl after:content-[''] focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:-outline-offset-4 focus-visible:after:outline-spice-700"
          >
            {t(article.titleId, article.titleEn)}
          </Link>
        </Heading>
        <p
          className={cn(
            "mt-2.5 text-sm leading-relaxed text-ink-secondary",
            compact && "line-clamp-2"
          )}
        >
          {t(article.excerptId, article.excerptEn)}
        </p>
        <p className={cn("pt-4 text-xs font-medium text-ink-secondary", !wide && "mt-auto")}>
          {article.source}
          {article.date && (
            <>
              {", "}
              <time dateTime={article.date}>{formatArticleDate(article.date, locale)}</time>
            </>
          )}
        </p>
      </div>
    </motion.article>
  );
}
