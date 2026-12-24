"use client";

import { motion } from "framer-motion";
import { trustMetrics } from "@/data/site-config";
import { useLanguage } from "@/contexts/LanguageContext";

export function TrustMetricsStrip() {
  const { t } = useLanguage();

  return (
    <section
      aria-label={t("Statistik publik KATUJU", "KATUJU public metrics")}
      className="px-5 py-8 sm:px-8 lg:py-10"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {trustMetrics.map((item, idx) => (
            <motion.div
              key={item.value}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: 0.5,
                delay: idx * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="rounded-3xl border border-black/6 bg-surface p-5 shadow-[0_2px_8px_-2px_rgba(27,25,23,0.04)] sm:p-6"
            >
              <p className="tabular-nums font-display text-3xl font-bold tracking-tight text-navy-900 sm:text-[2.25rem]">
                {item.value}
              </p>
              <p className="mt-1.5 text-sm font-bold text-ink-primary">
                {t(item.labelId, item.labelEn)}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                {t(item.detailId, item.detailEn)}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
