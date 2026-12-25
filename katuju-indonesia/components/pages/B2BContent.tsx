"use client";

import { motion } from "framer-motion";
import { Building2, Factory, Globe2, MapPin, Plane, UtensilsCrossed } from "lucide-react";
import { exportTargetRegions } from "@/data/timeline";
import { useLanguage } from "@/contexts/LanguageContext";
import { RfqForm } from "@/components/forms/RfqForm";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { CountUp } from "@/components/ui/CountUp";
import { InstitutionalTrackRecord } from "@/components/sections/InstitutionalTrackRecord";

const solutions = [
  {
    id: "makloon",
    icon: Factory,
    titleId: "Makloon / Private Label",
    titleEn: "OEM / Private Label",
    descId: "Produksi retort dengan merek Anda.",
    descEn: "Retort production under your brand.",
    stat: { value: 9, suffixId: " mitra aktif", suffixEn: " active partners" },
  },
  {
    id: "horeca",
    icon: UtensilsCrossed,
    titleId: "HORECA & Katering",
    titleEn: "HORECA & Catering",
    descId: "Rasa konsisten, cepat disajikan.",
    descEn: "Consistent taste, fast to serve.",
    stat: null,
  },
  {
    id: "b2g",
    icon: Building2,
    titleId: "B2G & e-Katalog LKPP",
    titleEn: "B2G & e-Katalog LKPP",
    descId: "Pasokan skala besar tanpa rantai dingin.",
    descEn: "Bulk ambient supply, no cold chain.",
    stat: null,
  },
  {
    id: "export",
    icon: Globe2,
    titleId: "Ekspor & Haji / Umrah",
    titleEn: "Export & Hajj / Umrah",
    descId: "Halal, HACCP, ISO 22000, SKP-KKP.",
    descEn: "Halal, HACCP, ISO 22000, SKP-KKP.",
    stat: null,
  },
] as const;

const regionShort: Record<string, { id: string; en: string }> = {
  "Saudi Arabia & Middle East": { id: "Haji, umrah & diaspora", en: "Hajj, Umrah & diaspora" },
  ASEAN: { id: "Ritel & e-commerce", en: "Retail & e-commerce" },
  China: { id: "Bumbu pasta & lauk halal", en: "Spice pastes & halal meals" },
  Europe: { id: "Lini rendang vegan", en: "Vegan rendang line" },
};

const easeCurve: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function B2BContent() {
  const { t } = useLanguage();

  return (
    <>
      <PageHero
        eyebrow={t("Solusi B2B, B2G & Ekspor", "B2B, B2G & Export Solutions")}
        title={t(
              "Mitra Produksi Pangan Retort untuk Skala Bisnis Anda.",
              "Your Retort Food Manufacturing Partner at Scale."
            )}
        description={t(
              "Makloon, pasokan institusi, hingga ekspor — tahan suhu ruang, aman berlapis.",
              "OEM, institutional supply, and export — ambient-stable, safety-first."
            )}
      />
      <div className="px-5 pb-16 sm:px-8">
      <div className="mx-auto max-w-6xl">
        {/* 4 Pilar Solusi */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {solutions.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: idx * 0.1, ease: easeCurve }}
                whileHover={{ y: -6 }}
                className="group flex flex-col rounded-[28px] border border-black/6 bg-surface p-6 shadow-[0_2px_8px_-2px_rgba(27,25,23,0.04)] transition-shadow duration-300 hover:shadow-[0_20px_44px_-24px_rgba(42,29,6,0.45)]"
              >
                <motion.span
                  initial={{ scale: 0, rotate: -90 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", stiffness: 220, damping: 14, delay: 0.15 + idx * 0.1 }}
                  className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-spice-600 to-spice-700 text-white shadow-[0_12px_24px_-12px_rgba(154,43,29,0.8)] transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110"
                >
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </motion.span>
                <h2 className="mt-5 font-display text-xl font-bold text-gold-900">
                  {t(item.titleId, item.titleEn)}
                </h2>
                <p className="mt-1.5 text-sm text-ink-secondary">{t(item.descId, item.descEn)}</p>
                {item.stat && (
                  <p className="mt-auto pt-4 text-sm font-bold text-spice-700">
                    <CountUp
                      to={item.stat.value}
                      suffix={t(item.stat.suffixId, item.stat.suffixEn)}
                      delay={0.2}
                    />
                  </p>
                )}
              </motion.article>
            );
          })}
        </div>

        {/* Rekam Jejak Kelembagaan */}
        <InstitutionalTrackRecord className="mt-10" />

        {/* Kawasan Target Ekspor */}
        <Reveal as="section" className="mt-10">
          <p className="text-eyebrow text-gold-600">
            {t("Jangkauan Internasional", "International Focus")}
          </p>
          <h2 className="text-section mt-2 text-gold-900">
            {t("Pasar Ekspor Prioritas", "Priority Export Regions")}
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-[auto_1fr] lg:items-center lg:gap-8">
            {/* Titik asal */}
            <motion.div
              initial={{ scale: 0.6, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 200, damping: 15 }}
              className="on-dark relative mx-auto flex h-32 w-32 flex-col items-center justify-center rounded-full bg-gold-900 text-white shadow-[0_20px_40px_-20px_rgba(42,29,6,0.7)]"
            >
              <motion.span
                aria-hidden="true"
                className="absolute inset-0 rounded-full border-2 border-gold-400/60"
                animate={{ scale: [1, 1.35], opacity: [0.8, 0] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: "easeOut" }}
              />
              <MapPin className="h-6 w-6 text-gold-400" aria-hidden="true" />
              <span className="mt-1 font-display text-lg font-bold">Padang</span>
            </motion.div>

            <div className="flex flex-col gap-3">
              {exportTargetRegions.map((item, idx) => {
                const short = regionShort[item.regionEn];
                return (
                  <motion.div
                    key={item.regionEn}
                    initial={{ opacity: 0, x: 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.6, delay: idx * 0.12, ease: easeCurve }}
                    className="flex items-center gap-3 rounded-full border border-black/6 bg-surface py-2 pr-2 pl-5 shadow-[0_2px_8px_-2px_rgba(27,25,23,0.04)] sm:gap-4"
                  >
                    {/* Jalur penerbangan beranimasi */}
                    <div className="relative hidden h-6 flex-1 sm:block">
                      <span className="absolute inset-x-0 top-1/2 border-t-2 border-dashed border-gold-400/50" aria-hidden="true" />
                      <motion.span
                        aria-hidden="true"
                        className="absolute top-1/2 -translate-y-1/2 text-spice-700"
                        initial={{ left: "0%" }}
                        animate={{ left: ["0%", "94%"] }}
                        transition={{ duration: 3.2, repeat: Infinity, delay: idx * 0.5, ease: "easeInOut", repeatDelay: 0.6 }}
                      >
                        <Plane className="h-5 w-5" />
                      </motion.span>
                    </div>
                    <div className="flex min-w-0 flex-1 items-center justify-between gap-3 rounded-full bg-gold-900 px-5 py-3 sm:w-[30rem] sm:flex-none">
                      <span className="font-display text-base font-bold whitespace-nowrap text-gold-400">
                        {t(item.regionId, item.regionEn)}
                      </span>
                      <span className="truncate text-xs text-white/80">
                        {short ? t(short.id, short.en) : null}
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Form RFQ */}
        <Reveal as="section" id="form-rfq" className="mt-14 scroll-mt-24">
          <div className="mb-6 max-w-2xl">
            <p className="text-eyebrow text-gold-600">
              {t("Formulir Permintaan Penawaran", "Request for Quotation")}
            </p>
            <h2 className="text-section mt-2 text-gold-900">
              {t("Kirim Kebutuhan B2B atau Ekspor Anda", "Submit Your B2B or Export Inquiry")}
            </h2>
            <p className="mt-2 text-sm text-ink-secondary">
              {t("Isi formulir atau kirim cepat via WhatsApp.", "Fill the form or send via WhatsApp.")}
            </p>
          </div>

          <RfqForm />
        </Reveal>
      </div>
    </div>
    </>
  );
}
