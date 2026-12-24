"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  Film,
  Maximize2,
  Pause,
  Play,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useUiOverlay } from "@/contexts/UiOverlayContext";
import { siteConfig } from "@/data/site-config";
import { trackEvent } from "@/lib/analytics";

/** "05:37" -> "PT5M37S" untuk schema.org VideoObject */
function toIsoDuration(mmss: string): string {
  const [m = "0", s = "0"] = mmss.split(":");
  return `PT${Number(m)}M${Number(s)}S`;
}

export function VideoProfileSection() {
  const { locale, t } = useLanguage();
  const { pushOverlay, popOverlay } = useUiOverlay();
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const previewRef = useRef<HTMLVideoElement | null>(null);
  // Preview video inline baru dimuat saat kartu terlihat (hemat bandwidth)
  const isCardInView = useInView(sectionRef, { margin: "200px 0px" });
  const hasEnteredView = useInView(sectionRef, { once: true, margin: "200px 0px" });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [showSubtitles, setShowSubtitles] = useState(true);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "center center"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [0.92, 1]);
  const borderRadius = useTransform(scrollYProgress, [0, 1], [36, 32]);

  const { profileVideo } = siteConfig.media;
  const hasRealVideo = Boolean(profileVideo.videoSrc || profileVideo.youtubeEmbedId);
  const showInlinePreview = Boolean(profileVideo.videoSrc) && !prefersReducedMotion;

  // Preview inline: putar saat terlihat, jeda saat keluar layar atau modal dibuka
  useEffect(() => {
    const el = previewRef.current;
    if (!el) return;
    if (isCardInView && !isModalOpen) {
      el.play().catch(() => {});
    } else {
      el.pause();
    }
  }, [isCardInView, isModalOpen, hasEnteredView]);

  useEffect(() => {
    if (!isModalOpen) return;
    pushOverlay();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsModalOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      popOverlay();
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isModalOpen, pushOverlay, popOverlay]);

  const openVideo = () => {
    trackEvent("play_profile_video", {
      page: "home",
      label: hasRealVideo ? "video_modal" : "storyboard_preview",
    });
    setIsPlaying(true);
    setIsModalOpen(true);
  };

  const togglePlay = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      el.play().catch(() => {});
      setIsPlaying(true);
    } else {
      el.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const el = videoRef.current;
    if (!el) return;
    el.muted = !el.muted;
    setIsMuted(el.muted);
  };

  const enterFullscreen = () => {
    const el = videoRef.current;
    if (el && typeof el.requestFullscreen === "function") {
      el.requestFullscreen().catch(() => {});
    }
  };

  const videoJsonLd = {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: "Video Profil KATUJU Indonesia",
    description:
      "Dari dapur Padang ke meja dunia: mengenal cerita brand KATUJU, proses memasak higienis, teknologi retort ±121°C tanpa pengawet, dan jangkauan ekspor.",
    thumbnailUrl: profileVideo.posterSrc
      ? `${siteConfig.siteUrl}${profileVideo.posterSrc}`
      : `${siteConfig.siteUrl}/opengraph-image`,
    uploadDate: "2026-12-24",
    duration: toIsoDuration(profileVideo.duration),
    ...(profileVideo.videoSrc && {
      contentUrl: `${siteConfig.siteUrl}${profileVideo.videoSrc}`,
    }),
  };

  return (
    <section
      id="video-profil"
      ref={sectionRef}
      className="scroll-mt-24 px-5 pt-4 pb-12 sm:px-8 sm:pt-8 lg:pb-16"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(videoJsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <div className="mx-auto max-w-6xl">
        <motion.div
          style={
            prefersReducedMotion
              ? { scale: 1, borderRadius: 32 }
              : { scale, borderRadius }
          }
          className="on-dark group relative aspect-[16/9] sm:aspect-[21/10] w-full overflow-hidden bg-navy-950 shadow-[0_28px_64px_-24px_rgba(7,21,38,0.42)]"
        >
          {/* Poster / Latar Sinematik */}
          {showInlinePreview && profileVideo.videoSrc ? (
            <video
              ref={previewRef}
              src={hasEnteredView ? profileVideo.videoSrc : undefined}
              poster={profileVideo.posterSrc || undefined}
              muted
              loop
              playsInline
              preload="none"
              aria-hidden="true"
              tabIndex={-1}
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
            />
          ) : profileVideo.posterSrc ? (
            <Image
              src={profileVideo.posterSrc}
              alt={t(
                "Poster video profil KATUJU Indonesia",
                "KATUJU Indonesia brand profile video poster"
              )}
              fill
              sizes="(max-width: 1200px) 100vw, 1152px"
              className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
            />
          ) : (
            <div className="minang-pattern-dark absolute inset-0 bg-gradient-to-br from-[#071526] via-[#13263d] to-[#5e1f16]">
              {/* Elemen film strip subtle */}
              <div
                className="pointer-events-none absolute inset-0 opacity-20"
                style={{
                  backgroundImage:
                    "radial-gradient(ellipse at 50% 45%, rgba(212,175,106,0.35), transparent 62%)",
                }}
              />
            </div>
          )}

          {/* Dark Scrim untuk kontras teks & tombol Play */}
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-950/88 via-navy-950/25 to-navy-950/35"
            aria-hidden="true"
          />

          {/* Label atas */}
          <div className="absolute top-4 left-4 right-4 z-10 flex items-center justify-between gap-3 sm:top-6 sm:left-6 sm:right-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-navy-950/50 px-3.5 py-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-gold-400 backdrop-blur-md">
              <Film className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t("Video Profil Resmi", "Official Brand Film")}</span>
            </span>

            {!hasRealVideo && (
              <span className="hidden rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[0.6875rem] font-medium text-white/80 sm:inline-flex">
                {t("Pratinjau Alur · Video 1080p Segera", "Storyboard Preview · 1080p Video Soon")}
              </span>
            )}
          </div>

          {/* Glass Pill Play Button (Tengah) */}
          <div className="absolute inset-0 z-10 flex items-center justify-center px-4">
            <button
              type="button"
              onClick={openVideo}
              className="relative inline-flex min-h-14 items-center gap-3 rounded-full border border-white/30 bg-white/15 px-6 py-3.5 text-sm font-semibold text-white shadow-2xl backdrop-blur-md transition-all duration-300 hover:scale-[1.04] hover:bg-white/24 sm:px-7 sm:text-base"
            >
              <span
                className="play-pulse-ring pointer-events-none absolute -inset-1 rounded-full border border-gold-400/60"
                aria-hidden="true"
              />
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-gold-400 text-navy-950">
                <Play className="ml-0.5 h-4 w-4 fill-current" aria-hidden="true" />
              </span>
              <span className="tabular-nums">
                {t("Putar Video Profil", "Play Brand Film")} · {profileVideo.duration}
              </span>
            </button>
          </div>

          {/* Caption Bawah */}
          <div className="absolute right-4 bottom-4 left-4 z-10 flex flex-col gap-1 sm:right-7 sm:bottom-6 sm:left-7 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-xl">
              <p className="font-display text-lg font-semibold leading-snug text-white sm:text-2xl">
                {t(
                  "Dari Dapur Padang ke Meja Dunia",
                  "From Padang Kitchens to Tables Worldwide"
                )}
              </p>
              <p className="mt-1 text-xs text-white/80 sm:text-sm">
                {t(
                  "Mengenal proses memasak higienis dan teknologi retort ±121°C tanpa pengawet.",
                  "Discover our hygienic one-way kitchen and ±121°C preservative-free retort technology."
                )}
              </p>
            </div>
            <span className="hidden text-xs font-medium text-gold-400 sm:inline">
              Padang · {siteConfig.foundedYear}
            </span>
          </div>
        </motion.div>
      </div>

      {/* Lightbox Modal rounded-[32px] */}
      <AnimatePresence>
        {isModalOpen && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={t("Video Profil KATUJU Indonesia", "KATUJU Indonesia Brand Film")}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-navy-950/90 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="on-dark relative z-10 w-full max-w-4xl overflow-hidden rounded-[32px] border border-white/12 bg-navy-900 shadow-2xl"
            >
              <div className="flex items-center justify-between gap-3 border-b border-white/10 px-5 py-3.5 sm:px-6">
                <div>
                  <p className="text-eyebrow text-gold-400">KATUJU Indonesia</p>
                  <p className="text-sm font-semibold text-white">
                    {t(
                      "Video Profil · Dari Dapur Padang ke Meja Dunia",
                      "Brand Film · From Padang Kitchens to Tables Worldwide"
                    )}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  aria-label={t("Tutup video profil", "Close brand film")}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div className="relative aspect-video w-full bg-navy-950">
                {profileVideo.videoSrc ? (
                  <>
                    <video
                      ref={videoRef}
                      src={profileVideo.videoSrc}
                      poster={profileVideo.posterSrc || undefined}
                      autoPlay
                      playsInline
                      controls={false}
                      preload="metadata"
                      className="h-full w-full object-contain"
                    >
                      {profileVideo.subtitlesIdSrc && (
                        <track
                          src={profileVideo.subtitlesIdSrc}
                          kind="subtitles"
                          srcLang="id"
                          label="Bahasa Indonesia"
                          default={locale === "id" && showSubtitles}
                        />
                      )}
                      {profileVideo.subtitlesEnSrc && (
                        <track
                          src={profileVideo.subtitlesEnSrc}
                          kind="subtitles"
                          srcLang="en"
                          label="English"
                          default={locale === "en" && showSubtitles}
                        />
                      )}
                    </video>

                    <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between gap-2 rounded-full bg-navy-950/75 px-4 py-2 backdrop-blur-md">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={togglePlay}
                          aria-label={isPlaying ? "Pause" : "Play"}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
                        >
                          {isPlaying ? (
                            <Pause className="h-4 w-4" aria-hidden="true" />
                          ) : (
                            <Play className="h-4 w-4" aria-hidden="true" />
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={toggleMute}
                          aria-label={isMuted ? "Unmute" : "Mute"}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
                        >
                          {isMuted ? (
                            <VolumeX className="h-4 w-4" aria-hidden="true" />
                          ) : (
                            <Volume2 className="h-4 w-4" aria-hidden="true" />
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => setShowSubtitles((prev) => !prev)}
                          className="rounded-full bg-white/15 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/25"
                        >
                          CC {showSubtitles ? "ON" : "OFF"}
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={enterFullscreen}
                        aria-label="Fullscreen"
                        className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
                      >
                        <Maximize2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </>
                ) : profileVideo.youtubeEmbedId ? (
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${profileVideo.youtubeEmbedId}?autoplay=1&rel=0`}
                    title="Video Profil KATUJU Indonesia"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                    allowFullScreen
                    className="h-full w-full border-0"
                  />
                ) : (
                  /* Storyboard jujur saat file MP4 1080p belum diberikan (Fase 0 PRD) */
                  <div className="minang-pattern-dark flex h-full w-full flex-col justify-between p-6 sm:p-10">
                    <div>
                      <span className="inline-flex items-center gap-2 rounded-full border border-gold-400/35 bg-gold-400/12 px-3.5 py-1 text-xs font-semibold text-gold-400">
                        {t(
                          "Menunggu File Video Resmi (Fase 0 Aset)",
                          "Awaiting Official Video File (Phase 0 Asset)"
                        )}
                      </span>
                      <h3 className="mt-4 font-display text-2xl font-bold text-white sm:text-3xl">
                        {t(
                          "Rencana Alur Video Profil (01:15)",
                          "Brand Film Storyboard (01:15)"
                        )}
                      </h3>
                      <p className="mt-2 max-w-2xl text-sm text-white/75">
                        {t(
                          "Letakkan file katuju-profile.mp4 di public/video/ atau isi youtubeEmbedId pada data/site-config.ts untuk langsung mengaktifkan pemutar video 1080p dengan subtitle ID/EN.",
                          "Place katuju-profile.mp4 in public/video/ or set youtubeEmbedId in data/site-config.ts to enable the 1080p player with ID/EN subtitles."
                        )}
                      </p>
                    </div>

                    <ol className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-4">
                      {[
                        {
                          time: "00:00",
                          titleId: "Dapur & Rempah",
                          titleEn: "Padang Spices",
                          descId: "Asal mula rendang di Padang sejak 2017.",
                          descEn: "Origins in Padang since 2017.",
                        },
                        {
                          time: "00:20",
                          titleId: "Alur Higienis",
                          titleEn: "One-Way Line",
                          descId: "9 tahap produksi satu arah bebas silang.",
                          descEn: "9 hygienic one-way process stages.",
                        },
                        {
                          time: "00:42",
                          titleId: "Retort ±121°C",
                          titleEn: "±121°C Retort",
                          descId: "Steril komersial tanpa pengawet.",
                          descEn: "Commercial sterilization, zero preservatives.",
                        },
                        {
                          time: "01:00",
                          titleId: "Meja Dunia",
                          titleEn: "Global Reach",
                          descId: "6 sertifikasi menuju pasar internasional.",
                          descEn: "6 certifications for export markets.",
                        },
                      ].map((beat) => (
                        <li
                          key={beat.time}
                          className="rounded-2xl border border-white/10 bg-white/5 p-3.5"
                        >
                          <span className="tabular-nums text-[0.7rem] font-bold text-gold-400">
                            {beat.time}
                          </span>
                          <p className="mt-1 text-sm font-bold text-white">
                            {t(beat.titleId, beat.titleEn)}
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-white/70">
                            {t(beat.descId, beat.descEn)}
                          </p>
                        </li>
                      ))}
                    </ol>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
