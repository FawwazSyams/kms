"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Clock,
  Flame,
  Snowflake,
  Thermometer,
  Truck,
  Utensils,
} from "lucide-react";
import { retortProcessSteps } from "@/data/certifications";
import { useLanguage } from "@/contexts/LanguageContext";
import { LottieBadge } from "@/components/ui/LottieBadge";
import { cn } from "@/lib/utils";

type ChainMode = "hot" | "cold";

interface RetortToggleProps {
  compact?: boolean;
}

export function RetortToggle({ compact = false }: RetortToggleProps) {
  const { t } = useLanguage();
  const [mode, setMode] = useState<ChainMode>("hot");

  const specs =
    mode === "hot"
      ? [
          {
            icon: Thermometer,
            labelId: "Suhu Simpan",
            labelEn: "Storage Temp",
            valueId: "Suhu Ruang",
            valueEn: "Ambient Room Temp",
            noteId: "Tidak memerlukan kulkas atau freezer selama segel utuh.",
            noteEn: "No fridge or freezer needed while sealed.",
          },
          {
            icon: Clock,
            labelId: "Umur Simpan",
            labelEn: "Shelf Life",
            valueId: "12–24 bln*",
            valueEn: "12–24 mos*",
            noteId: "Mengikuti tanggal kedaluwarsa tertera di kemasan.",
            noteEn: "Follows printed expiry date on each pack.",
          },
          {
            icon: Utensils,
            labelId: "Penyajian",
            labelEn: "Preparation",
            valueId: "Siap Santap",
            valueEn: "Ready to Eat",
            noteId: "Cukup rendam air panas 3–5 menit sebelum disajikan.",
            noteEn: "Warm sealed pouch in hot water for 3–5 minutes.",
          },
          {
            icon: Truck,
            labelId: "Logistik & Ekspor",
            labelEn: "Logistics & Export",
            valueId: "Efisien & Ringan",
            valueEn: "Lightweight & Dry",
            noteId: "Hemat biaya kirim untuk ritel, B2G, haji/umrah, dan ekspor.",
            noteEn: "Lower freight cost for retail, B2G, Hajj, and export.",
          },
        ]
      : [
          {
            icon: Snowflake,
            labelId: "Suhu Simpan",
            labelEn: "Storage Temp",
            valueId: "-18°C",
            valueEn: "-18°C",
            noteId: "Wajib rantai dingin tanpa putus sejak pabrik hingga dapur.",
            noteEn: "Requires uninterrupted cold chain from factory to kitchen.",
          },
          {
            icon: Clock,
            labelId: "Umur Simpan",
            labelEn: "Shelf Life",
            valueId: "6–12 bln",
            valueEn: "6–12 mos",
            noteId: "Sensitif terhadap fluktuasi listrik dan suhu saat pengiriman.",
            noteEn: "Sensitive to power interruptions and transit warmth.",
          },
          {
            icon: Utensils,
            labelId: "Penyajian",
            labelEn: "Preparation",
            valueId: "Dicairkan Dulu",
            valueEn: "Thaw First",
            noteId: "Memerlukan proses thawing dan pemasakan ulang lebih lama.",
            noteEn: "Needs thawing and longer reheating before serving.",
          },
          {
            icon: Truck,
            labelId: "Logistik & Ekspor",
            labelEn: "Logistics & Export",
            valueId: "Armada Reefer",
            valueEn: "Reefer Trucks",
            noteId: "Biaya pengiriman tinggi dan jangkauan wilayah terbatas.",
            noteEn: "Higher freight cost and narrower distribution reach.",
          },
        ];

  return (
    <section className="px-5 py-12 sm:px-8 lg:py-16">
      <div className="on-dark mx-auto max-w-6xl overflow-hidden rounded-[32px] bg-navy-900 px-6 py-10 text-white shadow-[0_28px_60px_-24px_rgba(7,21,38,0.42)] sm:px-10 sm:py-14">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-eyebrow text-gold-400">
              {t("Teknologi Pangan KATUJU", "KATUJU Food Technology")}
            </p>
            <h2 className="text-section mt-2 text-white">
              {t(
                "Hot Chain Retort vs Cold Chain",
                "Hot Chain Retort vs Cold Chain"
              )}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/78 sm:text-[0.9375rem]">
              {t(
                "Sterilisasi termal ±121°C bertekanan tinggi menonaktifkan mikroba secara komersial sehingga lauk rendang tetap aman, lezat, dan tanpa pengawet di suhu ruang.",
                "High-pressure ±121°C thermal sterilization achieves commercial sterility, keeping rendang safe, flavorful, and preservative-free at room temperature."
              )}
            </p>
          </div>

          {/* Segmented Pill Toggle */}
          <div
            className="inline-flex self-start rounded-full border border-white/15 bg-navy-950/60 p-1 lg:self-auto"
            role="tablist"
            aria-label={t("Bandingkan teknologi rantai pasok", "Compare supply chain technologies")}
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === "hot"}
              onClick={() => setMode("hot")}
              className={cn(
                "relative inline-flex min-h-10 items-center gap-2 rounded-full px-4 text-xs font-bold transition-colors sm:px-5 sm:text-sm",
                mode === "hot" ? "text-navy-950" : "text-white/78 hover:text-white"
              )}
            >
              {mode === "hot" && (
                <motion.span
                  layoutId="retortModePill"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  className="absolute inset-0 rounded-full bg-gold-400"
                />
              )}
              <Flame className="relative z-10 h-4 w-4" aria-hidden="true" />
              <span className="relative z-10">
                {t("Hot Chain (Retort)", "Hot Chain (Retort)")}
              </span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={mode === "cold"}
              onClick={() => setMode("cold")}
              className={cn(
                "relative inline-flex min-h-10 items-center gap-2 rounded-full px-4 text-xs font-bold transition-colors sm:px-5 sm:text-sm",
                mode === "cold" ? "text-navy-950" : "text-white/78 hover:text-white"
              )}
            >
              {mode === "cold" && (
                <motion.span
                  layoutId="retortModePill"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  className="absolute inset-0 rounded-full bg-white"
                />
              )}
              <Snowflake className="relative z-10 h-4 w-4" aria-hidden="true" />
              <span className="relative z-10">
                {t("Cold Chain (Frozen)", "Cold Chain (Frozen)")}
              </span>
            </button>
          </div>
        </div>

        {/* Comparison Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={mode}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {specs.map((spec) => {
              const Icon = spec.icon;
              return (
                <div
                  key={spec.labelId}
                  className={cn(
                    "rounded-3xl border p-5",
                    mode === "hot"
                      ? "border-gold-400/25 bg-white/[0.06]"
                      : "border-white/10 bg-white/[0.04]"
                  )}
                >
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-gold-400">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    <span>{t(spec.labelId, spec.labelEn)}</span>
                  </div>
                  <p className="mt-3 tabular-nums font-display text-2xl font-bold text-white">
                    {t(spec.valueId, spec.valueEn)}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-white/75">
                    {t(spec.noteId, spec.noteEn)}
                  </p>
                </div>
              );
            })}
          </motion.div>
        </AnimatePresence>

        {/* Alur 9 Langkah Produksi Satu Arah */}
        <div className="mt-10 border-t border-white/12 pt-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-eyebrow text-gold-400">
                {t("Alur Produksi Satu Arah", "One-Way Hygienic Flow")}
              </p>
              <h3 className="mt-1 font-display text-xl font-semibold text-white sm:text-2xl">
                {t(
                  "9 Tahap Higienis Bebas Kontaminasi Silang",
                  "9 Stages Designed Against Cross-Contamination"
                )}
              </h3>
            </div>
            <LottieBadge name="retort-flow" className="h-6 w-40 shrink-0" />
          </div>

          <ol
            className={cn(
              "mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3",
              compact && "xl:grid-cols-3"
            )}
          >
            {retortProcessSteps.map((item) => (
              <li
                key={item.step}
                className={cn(
                  "flex gap-3.5 rounded-2xl border p-4",
                  item.step === 7
                    ? "border-gold-400/45 bg-gold-400/10"
                    : "border-white/10 bg-navy-950/35"
                )}
              >
                <span
                  className={cn(
                    "tabular-nums inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold",
                    item.step === 7
                      ? "bg-gold-400 text-navy-950"
                      : "bg-white/10 text-gold-400"
                  )}
                >
                  {String(item.step).padStart(2, "0")}
                </span>
                <div>
                  <p className="text-sm font-bold text-white">
                    {t(item.titleId, item.titleEn)}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-white/75">
                    {t(item.descriptionId, item.descriptionEn)}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-white/65">
              {t(
                "*Mengacu pada tanggal kedaluwarsa tertera dan kondisi segel kemasan utuh.",
                "*Based on printed expiry date with packaging seal intact."
              )}
            </p>
            {compact && (
              <Link
                href="/teknologi-mutu"
                className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-white/10 px-4 text-xs font-semibold text-white transition-colors hover:bg-white/18"
              >
                <span>
                  {t("Pelajari Teknologi & Sertifikasi", "Explore Tech & Certifications")}
                </span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
