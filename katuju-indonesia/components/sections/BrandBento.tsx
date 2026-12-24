"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, ChefHat, Flame, UtensilsCrossed } from "lucide-react";
import { brandLines } from "@/data/site-config";
import { useLanguage } from "@/contexts/LanguageContext";

const easeCurve: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function BrandBento() {
  const { t } = useLanguage();
  const [katuju, baranusa, mambumi] = brandLines;

  return (
    <section className="px-5 py-12 sm:px-8 lg:py-16">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-eyebrow text-gold-600">
              {t("Ekosistem Merek", "Brand Ecosystem")}
            </p>
            <h2 className="text-section mt-2 text-gold-900">
              {t("Tiga Lini Cita Rasa Nusantara", "Three Pillars of Nusantara Flavor")}
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-ink-secondary">
            {t(
              "Dari lauk siap santap hingga bumbu pasta dan sambal, seluruh lini dikembangkan untuk kepraktisan suhu ruang tanpa mengorbankan karakter rempah.",
              "From ready-to-eat dishes to spice pastes and sambal, every brand line is engineered for ambient convenience without losing spice depth."
            )}
          </p>
        </div>

        <div className="grid grid-cols-12 gap-4 sm:gap-5">
          {/* KATUJU: Kartu Besar col-span-12 lg:col-span-7 */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: easeCurve }}
            className="col-span-12 lg:col-span-7"
          >
            <Link
              href={`/produk?brand=${katuju.filterQuery}`}
              className="group relative flex h-full min-h-[300px] flex-col justify-between overflow-hidden rounded-[28px] bg-gradient-to-br from-[#8B2418] via-[#9A2B1D] to-[#58160E] p-7 text-white shadow-[0_18px_40px_-20px_rgba(154,43,29,0.5)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 sm:p-9"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-semibold text-white">
                  <Flame className="h-3.5 w-3.5 text-gold-400" aria-hidden="true" />
                  <span>{t(katuju.categoryId, katuju.categoryEn)}</span>
                </span>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                </span>
              </div>

              <div className="mt-12 max-w-lg">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#FFD9C9]">
                  {t(katuju.highlightId, katuju.highlightEn)}
                </p>
                <h3 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                  {katuju.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/90 sm:text-[0.9375rem]">
                  {t(katuju.descriptionId, katuju.descriptionEn)}
                </p>
              </div>
            </Link>
          </motion.div>

          {/* BARANUSA: Kartu Gold Gelap col-span-12 lg:col-span-5 */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08, ease: easeCurve }}
            className="col-span-12 lg:col-span-5"
          >
            <Link
              href={`/produk?brand=${baranusa.filterQuery}`}
              className="on-dark group minang-pattern-dark relative flex h-full min-h-[300px] flex-col justify-between overflow-hidden rounded-[28px] bg-gold-900 p-7 text-white shadow-[0_18px_40px_-20px_rgba(42,29,6,0.5)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 sm:p-9"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-gold-400">
                  <ChefHat className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t(baranusa.categoryId, baranusa.categoryEn)}</span>
                </span>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                </span>
              </div>

              <div className="mt-10">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-400">
                  {t(baranusa.highlightId, baranusa.highlightEn)}
                </p>
                <h3 className="mt-2 font-display text-3xl font-bold tracking-tight">
                  {baranusa.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/80">
                  {t(baranusa.descriptionId, baranusa.descriptionEn)}
                </p>
              </div>
            </Link>
          </motion.div>

          {/* MAMBUMI: Wide Split Warm Oat + Rendang Terracotta */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.14, ease: easeCurve }}
            className="col-span-12"
          >
            <div className="minang-pattern-warm flex flex-col justify-between gap-6 rounded-[28px] border border-black/6 bg-surface-warm p-7 sm:p-9 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-2 rounded-full bg-spice-700 px-3.5 py-1.5 text-xs font-semibold text-white">
                    <UtensilsCrossed className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t(mambumi.categoryId, mambumi.categoryEn)}</span>
                  </span>
                  <span className="text-xs font-semibold text-gold-600">
                    {t(mambumi.highlightId, mambumi.highlightEn)}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-3xl font-bold tracking-tight text-gold-900">
                  {mambumi.name}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary sm:text-[0.9375rem]">
                  {t(mambumi.descriptionId, mambumi.descriptionEn)}
                </p>
              </div>

              <div className="shrink-0">
                <Link
                  href="/b2b-ekspor"
                  className="inline-flex min-h-12 items-center gap-2 rounded-full bg-gold-900 px-6 text-sm font-semibold text-white transition-all duration-300 hover:bg-gold-700"
                >
                  <span>{t("Tanya Ketersediaan B2B", "Inquire B2B Availability")}</span>
                  <ArrowUpRight className="h-4 w-4 text-gold-400" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
