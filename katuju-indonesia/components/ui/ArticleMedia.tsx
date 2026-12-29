"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";
import type { MediaArticle, MediaPhoto } from "@/data/media-articles";
import { useLanguage } from "@/contexts/LanguageContext";
import { cn } from "@/lib/utils";

const frameClass = "relative aspect-video overflow-hidden rounded-3xl bg-gold-950";

function PhotoGallery({ photos }: { photos: MediaPhoto[] }) {
  const { t } = useLanguage();
  const [index, setIndex] = useState(0);
  const photo = photos[index];
  const step = (delta: number) => setIndex((i) => (i + delta + photos.length) % photos.length);
  const arrowClass =
    "absolute top-1/2 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/95 text-gold-900 transition-colors hover:bg-gold-400 active:bg-gold-500";

  return (
    <div role="group" aria-label={t("Galeri foto", "Photo gallery")}>
      <div className={cn(frameClass, "aspect-[3/2]")}>
        <AnimatePresence initial={false}>
          <motion.div
            key={photo.src}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="absolute inset-0"
          >
            <Image
              src={photo.src}
              alt={t(photo.altId, photo.altEn)}
              fill
              priority={index === 0}
              sizes="(max-width: 900px) 100vw, 832px"
              className={photo.fit === "contain" ? "object-contain" : "object-cover"}
            />
          </motion.div>
        </AnimatePresence>
        {photos.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label={t("Foto sebelumnya", "Previous photo")}
              className={cn(arrowClass, "left-3")}
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label={t("Foto berikutnya", "Next photo")}
              className={cn(arrowClass, "right-3")}
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </>
        )}
      </div>

      {photos.length > 1 && (
        <>
          <ul className="mt-3 grid grid-cols-6 gap-2">
            {photos.map((item, i) => (
              <li key={item.src}>
                <button
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={t(`Tampilkan foto ${i + 1}`, `Show photo ${i + 1}`)}
                  aria-current={i === index}
                  className={cn(
                    "relative block aspect-square w-full cursor-pointer overflow-hidden rounded-xl border-2 transition-opacity sm:aspect-[3/2]",
                    i === index ? "border-spice-700" : "border-transparent opacity-65 hover:opacity-100"
                  )}
                >
                  <Image src={item.src} alt="" fill sizes="140px" className="object-cover" />
                </button>
              </li>
            ))}
          </ul>
          <p aria-live="polite" className="sr-only">
            {t(`Foto ${index + 1} dari ${photos.length}`, `Photo ${index + 1} of ${photos.length}`)}
          </p>
        </>
      )}
    </div>
  );
}

function YoutubePlayer({
  youtubeId,
  cover,
  title,
}: {
  youtubeId: string;
  cover: string;
  title: string;
}) {
  const { t } = useLanguage();
  const [playing, setPlaying] = useState(false);

  return (
    <div className={frameClass}>
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          className="absolute inset-0 h-full w-full"
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={t(`Putar video: ${title}`, `Play video: ${title}`)}
          className="group/yt absolute inset-0 cursor-pointer focus-visible:-outline-offset-4"
        >
          <Image src={cover} alt="" fill priority unoptimized className="object-cover" />
          <span className="absolute inset-0 flex items-center justify-center bg-black/20 transition-colors group-hover/yt:bg-black/35">
            <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-gold-400 text-gold-950 transition-transform group-hover/yt:scale-110 group-active/yt:scale-95">
              <Play className="ml-1 h-7 w-7 fill-current" aria-hidden="true" />
            </span>
          </span>
        </button>
      )}
    </div>
  );
}

export function ArticleMedia({ article }: { article: MediaArticle }) {
  const { t } = useLanguage();
  const { media, cover } = article;

  return (
    <figure>
      {media.type === "gallery" && <PhotoGallery photos={media.photos} />}
      {media.type === "youtube" && (
        <YoutubePlayer
          youtubeId={media.youtubeId}
          cover={cover.src}
          title={t(article.titleId, article.titleEn)}
        />
      )}
      {media.type === "video" && (
        <div className={frameClass}>
          <video
            src={media.src}
            poster={cover.src}
            controls
            playsInline
            preload="none"
            aria-label={t(media.captionId, media.captionEn)}
            className="absolute inset-0 h-full w-full"
          />
        </div>
      )}
      <figcaption className="mt-3 text-xs text-ink-secondary">
        {media.type === "gallery"
          ? t(media.creditId, media.creditEn)
          : t(media.captionId, media.captionEn)}
      </figcaption>
    </figure>
  );
}
