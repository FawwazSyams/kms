"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Flame, ShieldCheck, ShoppingBag, Thermometer } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { siteConfig } from "@/data/site-config";
import { PillLink } from "@/components/ui/PillButton";

const easeCurve: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function HeroSection() {
  const { t } = useLanguage();

  return (
    <section className="on-dark relative flex min-h-[max(600px,94svh)] items-end overflow-x-clip bg-gold-950 px-5 pt-28 pb-36 sm:min-h-[max(660px,94svh)] sm:items-center sm:px-8 sm:pt-32 sm:pb-44 lg:pt-36 lg:pb-48">
      {/* Full-bleed background hero image */}
      {siteConfig.media.heroImageSrc && (
        <Image
          src={siteConfig.media.heroImageSrc}
          alt={t(
            "Hidangan rendang asli Minang KATUJU Indonesia",
            "Authentic Minang rendang dish by KATUJU Indonesia"
          )}
          fill
          priority
          sizes="100vw"
          className="object-cover object-right sm:object-center"
        />
      )}

      {/* Subtle directional scrim for crisp text legibility on mobile & desktop */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/82 via-black/52 to-black/15 sm:from-black/68 sm:via-black/32 sm:to-transparent"
        aria-hidden="true"
      />
      {/* Gradasi bawah melebur ke kanvas -> menyambung langsung ke logo loop */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-gradient-to-b from-transparent via-canvas/60 to-canvas sm:h-72"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: easeCurve }}
          className="max-w-xl"
        >
          <p className="text-eyebrow text-gold-400">
            {t("Sejak 2017", "Since 2017")}
          </p>

          <h1 className="text-hero mt-3 text-white sm:mt-4">
            {t("Rendang Asli Minang, ", "Authentic Minang Rendang, ")}
            <span className="text-gold-400">
              {t("Hangat Kapan Saja.", "Warm Anytime.")}
            </span>
          </h1>

          <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-8">
            <PillLink href="/produk" variant="spice" size="lg">
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              <span>{t("Jelajahi Katalog", "Browse Catalog")}</span>
            </PillLink>
          </div>

          {/* Baris penegas faktual singkat */}
          <dl className="mt-8 grid grid-cols-1 gap-y-2.5 border-t border-white/18 pt-5 text-xs font-semibold text-white/90 min-[420px]:flex min-[420px]:flex-wrap min-[420px]:gap-x-6 min-[420px]:gap-y-3 sm:mt-10 sm:text-[0.8125rem]">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-gold-400" aria-hidden="true" />
              <dt className="sr-only">Sertifikasi</dt>
              <dd>{t("Halal & BPOM RI", "Halal & BPOM Certified")}</dd>
            </div>
            <div className="flex items-center gap-2">
              <Thermometer className="h-4 w-4 text-gold-400" aria-hidden="true" />
              <dt className="sr-only">Teknologi</dt>
              <dd>{t("Steril Retort ±121°C", "±121°C Retort Sterilized")}</dd>
            </div>
            <div className="flex items-center gap-2">
              <Flame className="h-4 w-4 text-gold-400" aria-hidden="true" />
              <dt className="sr-only">Kepraktisan</dt>
              <dd>{t("Tanpa Pengawet & Freezer", "No Preservatives, No Freezer")}</dd>
            </div>
          </dl>
        </motion.div>
      </div>
    </section>
  );
}
