"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { siteConfig } from "@/data/site-config";
import { cn } from "@/lib/utils";

const easeCurve: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface PageHeroProps {
  eyebrow: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  /** Konten tambahan di sisi kanan (desktop) / bawah (mobile) */
  aside?: ReactNode;
  /** Konten tambahan di bawah deskripsi (mis. tombol) */
  children?: ReactNode;
  imageSrc?: string | null;
  imageAlt?: string;
  /** Judul lebih kecil untuk halaman legal */
  compact?: boolean;
  className?: string;
}

/**
 * Header halaman dengan gambar latar hero + gradasi gelap dan
 * gradasi bawah yang melebur ke warna kanvas halaman.
 */
export function PageHero({
  eyebrow,
  title,
  description,
  aside,
  children,
  imageSrc = siteConfig.media.heroImageSrc,
  imageAlt = "",
  compact = false,
  className,
}: PageHeroProps) {
  return (
    <section
      className={cn(
        "on-dark relative isolate overflow-hidden bg-gold-950 px-5 pt-32 pb-20 sm:px-8 sm:pt-36 sm:pb-24",
        compact ? "min-h-[340px] sm:min-h-[380px]" : "min-h-[440px] sm:min-h-[500px]",
        className
      )}
    >
      {imageSrc && (
        <motion.div
          className="absolute inset-0 -z-20"
          initial={{ scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.6, ease: easeCurve }}
        >
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </motion.div>
      )}

      {/* Scrim arah kiri untuk keterbacaan teks */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-black/80 via-black/55 to-black/25"
        aria-hidden="true"
      />
      {/* Gradasi bawah melebur ke kanvas halaman */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-b from-transparent via-canvas/60 to-canvas sm:h-48"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid w-full max-w-6xl grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: easeCurve }}
          className={aside ? "lg:col-span-8" : "lg:col-span-10"}
        >
          <p className="text-eyebrow text-gold-400">{eyebrow}</p>
          <h1
            // Catatan: jangan pakai cn() di sini — tailwind-merge menganggap
            // text-hero/text-section sebagai warna & membuang text-white.
            className={`${compact ? "text-section" : "text-hero"} mt-3 text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.35)]`}
          >
            {title}
          </h1>
          {description && (
            <div className="mt-4 max-w-2xl text-base leading-[1.7] text-white/85 sm:text-lg">
              {description}
            </div>
          )}
          {children && <div className="mt-6">{children}</div>}
        </motion.div>

        {aside && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.15, ease: easeCurve }}
            className="lg:col-span-4 lg:text-right"
          >
            {aside}
          </motion.div>
        )}
      </div>
    </section>
  );
}
