"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useScroll,
  useTransform,
} from "framer-motion";
import { Film, Maximize2, Pause, Play, RotateCcw, Volume2, VolumeX } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { siteConfig } from "@/data/site-config";
import { trackEvent } from "@/lib/analytics";
import { useSafeReducedMotion } from "@/lib/use-safe-reduced-motion";

/** "05:37" -> "PT5M37S" untuk schema.org VideoObject */
function toIsoDuration(mmss: string): string {
  const [m = "0", s = "0"] = mmss.split(":");
  return `PT${Number(m)}M${Number(s)}S`;
}

function formatTime(sec: number): string {
  if (!Number.isFinite(sec)) return "00:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

/**
 * Video profil: saat di-scroll kartu membesar hingga memenuhi layar (sticky),
 * dan tombol Play memutar video langsung di tempat (tanpa modal).
 */
export function VideoProfileSection() {
  const { locale, t } = useLanguage();
  const prefersReducedMotion = useSafeReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const isInView = useInView(frameRef, { amount: 0.35 });
  const hasEnteredView = useInView(sectionRef, { once: true, margin: "300px 0px" });

  // "preview" = loop tanpa suara; "playing" = pemutaran penuh dengan kontrol
  const [mode, setMode] = useState<"preview" | "playing">("preview");
  const [isPaused, setIsPaused] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [time, setTime] = useState({ current: 0, duration: 0 });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end end"],
  });

  // Fase 1 (masuk layar → menempel): kartu membesar dari 72% hingga memenuhi layar
  const scale = useTransform(scrollYProgress, [0.15, 0.62], [0.72, 1]);
  const radius = useTransform(scrollYProgress, [0.15, 0.62], [36, 0]);
  const captionOpacity = useTransform(scrollYProgress, [0.45, 0.62], [0, 1]);

  const { profileVideo } = siteConfig.media;
  const hasVideoFile = Boolean(profileVideo.videoSrc);

  // Preview otomatis saat terlihat; pemutaran penuh dijeda bila keluar layar
  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    if (isInView) {
      if (mode === "preview" || !isPaused) el.play().catch(() => {});
    } else {
      el.pause();
    }
  }, [isInView, mode, isPaused, hasEnteredView]);

  const startPlayback = () => {
    trackEvent("play_profile_video", { page: "home", label: "inline_player" });
    const el = videoRef.current;
    setMode("playing");
    setIsPaused(false);
    if (!el) return;
    el.loop = false;
    el.currentTime = 0;
    el.muted = false;
    setIsMuted(false);
    el.play().catch(() => {
      // Autoplay bersuara diblokir browser → putar tanpa suara
      el.muted = true;
      setIsMuted(true);
      el.play().catch(() => {});
    });
  };

  const togglePause = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      el.play().catch(() => {});
      setIsPaused(false);
    } else {
      el.pause();
      setIsPaused(true);
    }
  };

  const toggleMute = () => {
    const el = videoRef.current;
    if (!el) return;
    el.muted = !el.muted;
    setIsMuted(el.muted);
  };

  const enterFullscreen = () => {
    const el = frameRef.current;
    if (el && typeof el.requestFullscreen === "function") {
      el.requestFullscreen().catch(() => {});
    }
  };

  const backToPreview = () => {
    const el = videoRef.current;
    setMode("preview");
    setIsPaused(false);
    if (!el) return;
    el.muted = true;
    el.loop = true;
    el.play().catch(() => {});
  };

  const seek = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = videoRef.current;
    if (!el || !el.duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    el.currentTime = ((e.clientX - rect.left) / rect.width) * el.duration;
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

  const isPlaying = mode === "playing";

  return (
    <section
      id="video-profil"
      ref={sectionRef}
      className="relative h-[200vh] scroll-mt-0"
      aria-label={t("Video Profil KATUJU Indonesia", "KATUJU Indonesia Brand Film")}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(videoJsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden">
        <motion.div
          ref={frameRef}
          style={
            prefersReducedMotion
              ? { scale: 1, borderRadius: 0 }
              : { scale, borderRadius: radius }
          }
          className="on-dark group relative h-full w-full overflow-hidden bg-gold-950 shadow-[0_28px_64px_-24px_rgba(42,29,6,0.42)]"
        >
          {/* Video (preview & pemutaran penuh memakai elemen yang sama) */}
          {hasVideoFile && profileVideo.videoSrc ? (
            <video
              ref={videoRef}
              src={hasEnteredView ? profileVideo.videoSrc : undefined}
              poster={profileVideo.posterSrc || undefined}
              muted
              loop
              playsInline
              preload="none"
              onClick={isPlaying ? togglePause : undefined}
              onTimeUpdate={(e) => {
                const el = e.currentTarget;
                if (!isPlaying) return;
                setTime({ current: el.currentTime, duration: el.duration || 0 });
                setProgress(el.duration ? el.currentTime / el.duration : 0);
              }}
              onEnded={backToPreview}
              className="absolute inset-0 h-full w-full object-cover"
            >
              {profileVideo.subtitlesIdSrc && (
                <track src={profileVideo.subtitlesIdSrc} kind="subtitles" srcLang="id" label="Bahasa Indonesia" default={locale === "id"} />
              )}
              {profileVideo.subtitlesEnSrc && (
                <track src={profileVideo.subtitlesEnSrc} kind="subtitles" srcLang="en" label="English" default={locale === "en"} />
              )}
            </video>
          ) : profileVideo.youtubeEmbedId && isPlaying ? (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${profileVideo.youtubeEmbedId}?autoplay=1&rel=0`}
              title="Video Profil KATUJU Indonesia"
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
              className="absolute inset-0 h-full w-full border-0"
            />
          ) : profileVideo.posterSrc ? (
            <Image
              src={profileVideo.posterSrc}
              alt={t("Poster video profil KATUJU Indonesia", "KATUJU Indonesia brand profile video poster")}
              fill
              sizes="100vw"
              className="object-cover"
            />
          ) : (
            <div className="minang-pattern-dark absolute inset-0 bg-gradient-to-br from-[#2A1D06] via-[#3B290B] to-[#5e1f16]" />
          )}

          {/* Overlay mode preview: scrim, label, tombol play, caption */}
          <AnimatePresence>
            {!isPlaying && (
              <motion.div
                key="overlay"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="absolute inset-0"
              >
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-gold-950/85 via-gold-950/20 to-gold-950/40"
                  aria-hidden="true"
                />

                <div className="absolute top-24 left-5 z-10 sm:left-10">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-gold-950/50 px-3.5 py-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-gold-400 backdrop-blur-md">
                    <Film className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t("Video Profil Resmi", "Official Brand Film")}</span>
                  </span>
                </div>

                <div className="absolute inset-0 z-10 flex items-center justify-center px-4">
                  <button
                    type="button"
                    onClick={startPlayback}
                    aria-label={t("Putar video profil", "Play brand film")}
                    className="relative inline-flex h-20 w-20 items-center justify-center rounded-full border border-white/30 bg-white/15 text-white shadow-2xl backdrop-blur-md transition-all duration-300 hover:scale-[1.08] hover:bg-white/25 sm:h-24 sm:w-24"
                  >
                    <span
                      className="play-pulse-ring pointer-events-none absolute -inset-1 rounded-full border border-gold-400/60"
                      aria-hidden="true"
                    />
                    <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-gold-400 text-gold-950 sm:h-16 sm:w-16">
                      <Play className="ml-1 h-6 w-6 fill-current" aria-hidden="true" />
                    </span>
                  </button>
                </div>

                <motion.div
                  style={prefersReducedMotion ? undefined : { opacity: captionOpacity }}
                  className="absolute right-5 bottom-8 left-5 z-10 mx-auto max-w-6xl sm:right-10 sm:bottom-12 sm:left-10"
                >
                  <p className="font-display text-2xl font-semibold leading-snug text-white sm:text-4xl">
                    {t("Dari Dapur Padang ke Meja Dunia", "From Padang Kitchens to Tables Worldwide")}
                  </p>
                  <p className="mt-2 max-w-xl text-sm text-white/80 sm:text-base">
                    {t(
                      "Proses memasak higienis & retort ±121°C tanpa pengawet.",
                      "Hygienic cooking & ±121°C preservative-free retort."
                    )}
                  </p>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Kontrol pemutaran inline */}
          <AnimatePresence>
            {isPlaying && hasVideoFile && (
              <motion.div
                key="controls"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 16 }}
                transition={{ duration: 0.35 }}
                className="absolute right-4 bottom-5 left-4 z-20 mx-auto max-w-4xl sm:bottom-8"
              >
                <div className="rounded-full bg-gold-950/70 px-3 py-2 backdrop-blur-md sm:px-4">
                  <div className="flex items-center gap-2 sm:gap-3">
                    <button
                      type="button"
                      onClick={togglePause}
                      aria-label={isPaused ? "Play" : "Pause"}
                      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gold-400 text-gold-950 hover:bg-gold-400/90"
                    >
                      {isPaused ? <Play className="ml-0.5 h-4 w-4 fill-current" /> : <Pause className="h-4 w-4" />}
                    </button>
                    <span className="hidden shrink-0 tabular-nums text-xs text-white/80 sm:inline">
                      {formatTime(time.current)}
                    </span>
                    <div
                      role="slider"
                      tabIndex={0}
                      aria-label={t("Posisi video", "Video position")}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-valuenow={Math.round(progress * 100)}
                      onClick={seek}
                      className="relative h-1.5 flex-1 cursor-pointer rounded-full bg-white/20"
                    >
                      <div
                        className="absolute inset-y-0 left-0 rounded-full bg-gold-400"
                        style={{ width: `${progress * 100}%` }}
                      />
                    </div>
                    <span className="hidden shrink-0 tabular-nums text-xs text-white/60 sm:inline">
                      {formatTime(time.duration)}
                    </span>
                    <button
                      type="button"
                      onClick={toggleMute}
                      aria-label={isMuted ? "Unmute" : "Mute"}
                      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
                    >
                      {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                    </button>
                    <button
                      type="button"
                      onClick={enterFullscreen}
                      aria-label="Fullscreen"
                      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
                    >
                      <Maximize2 className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={backToPreview}
                      aria-label={t("Kembali ke pratinjau", "Back to preview")}
                      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
                    >
                      <RotateCcw className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
