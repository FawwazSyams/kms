"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Award, ExternalLink, Landmark, Play, Tv, Volume2, VolumeX } from "lucide-react";
import type { MediaRecognition } from "@/data/certifications";
import { useLanguage } from "@/contexts/LanguageContext";
import { revealItemVariants } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

const mediaIcons = {
  natgeo: Tv,
  wamen: Landmark,
  kki: Award,
} as const;

function SpotlightVideo({ src, posterSrc }: { src: string; posterSrc?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const inView = useInView(ref, { amount: 0.5 });
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (inView) el.play().catch(() => {});
    else el.pause();
  }, [inView]);

  return (
    <>
      <video
        ref={ref}
        src={src}
        poster={posterSrc}
        muted={muted}
        loop
        playsInline
        preload="metadata"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <button
        type="button"
        onClick={() => setMuted((m) => !m)}
        aria-label={muted ? "Unmute" : "Mute"}
        className="absolute right-3 bottom-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-sm transition-colors hover:bg-black/75"
      >
        {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
      </button>
    </>
  );
}

function SpotlightYoutube({ youtubeId, title }: { youtubeId: string; title: string }) {
  const [playing, setPlaying] = useState(false);
  if (playing) {
    return (
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`}
        title={title}
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        className="absolute inset-0 h-full w-full"
      />
    );
  }
  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      className="group/yt absolute inset-0"
      aria-label={`Play ${title}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`}
        alt=""
        className="h-full w-full object-cover"
      />
      <span className="absolute inset-0 flex items-center justify-center bg-black/25">
        <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-gold-400 text-gold-950 shadow-xl transition-transform group-hover/yt:scale-110">
          <Play className="ml-0.5 h-6 w-6 fill-current" />
        </span>
      </span>
    </button>
  );
}

interface MediaSpotlightCardProps {
  item: MediaRecognition;
  headingAs?: "h2" | "h3";
  /** Kartu selebar dua kolom: media di kiri, teks di kanan (md ke atas) */
  wide?: boolean;
}

export function MediaSpotlightCard({
  item,
  headingAs: Heading = "h3",
  wide = false,
}: MediaSpotlightCardProps) {
  const { t } = useLanguage();
  const Icon = mediaIcons[item.id];
  const title = item.titleEn ? t(item.title, item.titleEn) : item.title;
  const { media } = item;

  return (
    <motion.article
      variants={revealItemVariants}
      className={cn(
        "group flex flex-col overflow-hidden rounded-3xl border border-black/6 bg-surface shadow-[0_2px_8px_-2px_rgba(27,25,23,0.04)] transition-shadow duration-300 hover:shadow-[0_18px_40px_-20px_rgba(42,29,6,0.35)]",
        wide && "md:col-span-2 md:flex-row"
      )}
    >
      <div
        className={cn(
          "relative aspect-[4/3] overflow-hidden bg-gold-950",
          wide && "md:aspect-[16/10] md:w-3/5 md:shrink-0"
        )}
      >
        {media.type === "image" && (
          <Image
            src={media.src}
            alt={media.alt}
            fill
            sizes={wide ? "(max-width: 768px) 100vw, 700px" : "(max-width: 768px) 100vw, 50vw"}
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
        )}
        {media.type === "video" && <SpotlightVideo src={media.src} posterSrc={media.posterSrc} />}
        {media.type === "youtube" && <SpotlightYoutube youtubeId={media.youtubeId} title={title} />}

        {media.type !== "youtube" && (
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/60 to-transparent"
            aria-hidden="true"
          />
        )}
        <span className="pointer-events-none absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-[0.6875rem] font-semibold uppercase tracking-[0.08em] text-gold-900 backdrop-blur-sm">
          <Icon className="h-3.5 w-3.5 text-spice-700" aria-hidden="true" />
          {t(item.tagId, item.tagEn)}
        </span>
      </div>

      <div className={cn("flex flex-1 flex-col p-6", wide && "md:justify-center md:p-10")}>
        <Heading
          className={cn(
            "font-display text-xl font-bold text-gold-900",
            wide && "md:text-3xl"
          )}
        >
          {title}
        </Heading>
        <p className="mt-1 text-xs font-semibold text-ink-secondary">{item.source}</p>
        <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
          {t(item.descriptionId, item.descriptionEn)}
        </p>
        {item.href && (
          <a
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-spice-700 hover:underline"
          >
            {t("Lihat sumber", "View source")}
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        )}
      </div>
    </motion.article>
  );
}
