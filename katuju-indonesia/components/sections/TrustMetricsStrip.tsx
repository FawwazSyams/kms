"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { BadgeCheck, CalendarDays, Handshake, UtensilsCrossed } from "lucide-react";
import { trustMetrics } from "@/data/site-config";
import { useLanguage } from "@/contexts/LanguageContext";
import { CountUp, parseMetric } from "@/components/ui/CountUp";

const metricIcons = [CalendarDays, UtensilsCrossed, Handshake, BadgeCheck];

const RING_RADIUS = 26;
const RING_LENGTH = 2 * Math.PI * RING_RADIUS;

function MetricCard({ item, idx }: { item: (typeof trustMetrics)[number]; idx: number }) {
  const { t } = useLanguage();
  const [progress, setProgress] = useState(0);
  const Icon = metricIcons[idx % metricIcons.length];
  const parsed = parseMetric(item.value);
  const done = progress >= 0.999;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="group relative overflow-hidden rounded-3xl border border-black/6 bg-surface p-5 shadow-[0_2px_8px_-2px_rgba(27,25,23,0.04)] transition-shadow duration-300 hover:shadow-[0_18px_40px_-22px_rgba(42,29,6,0.4)] sm:p-6"
    >
      {/* Kilau saat hitungan selesai */}
      <motion.span
        aria-hidden="true"
        initial={{ x: "-120%" }}
        animate={done ? { x: "120%" } : undefined}
        transition={{ duration: 0.9, ease: "easeOut" }}
        className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-gold-400/20 to-transparent"
      />

      <div className="flex items-center gap-4">
        {/* Ikon dengan cincin progres hitungan */}
        <div className="relative h-16 w-16 shrink-0">
          <svg viewBox="0 0 64 64" className="h-16 w-16 -rotate-90" aria-hidden="true">
            <circle cx="32" cy="32" r={RING_RADIUS} fill="none" strokeWidth="4" className="stroke-surface-sand" />
            <circle
              cx="32"
              cy="32"
              r={RING_RADIUS}
              fill="none"
              strokeWidth="4"
              strokeLinecap="round"
              className="stroke-spice-700"
              strokeDasharray={RING_LENGTH}
              strokeDashoffset={RING_LENGTH * (1 - progress)}
            />
          </svg>
          <motion.span
            initial={{ scale: 0, rotate: -90 }}
            whileInView={{ scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 220, damping: 14, delay: 0.15 + idx * 0.08 }}
            className="absolute inset-0 flex items-center justify-center text-spice-700"
          >
            <motion.span
              animate={done ? { scale: [1, 1.25, 1] } : undefined}
              transition={{ duration: 0.45 }}
              className="inline-flex"
            >
              <Icon className="h-6 w-6" aria-hidden="true" />
            </motion.span>
          </motion.span>
        </div>

        <div className="min-w-0">
          <p className="font-display text-3xl font-bold tracking-tight text-gold-900 sm:text-[2.25rem]">
            {parsed ? (
              <CountUp
                to={parsed.num}
                from={parsed.isYear ? 1990 : 0}
                plain={parsed.isYear}
                suffix={parsed.suffix}
                duration={parsed.isYear ? 1.6 : 2}
                delay={0.2 + idx * 0.08}
                onProgress={setProgress}
              />
            ) : (
              item.value
            )}
          </p>
          <p className="mt-0.5 text-sm font-bold text-ink-primary">{t(item.labelId, item.labelEn)}</p>
        </div>
      </div>
      <p className="mt-3 text-xs leading-relaxed text-ink-secondary">{t(item.detailId, item.detailEn)}</p>
    </motion.div>
  );
}

export function TrustMetricsStrip() {
  const { t } = useLanguage();

  return (
    <section
      aria-label={t("Statistik publik KATUJU", "KATUJU public metrics")}
      className="px-5 py-8 sm:px-8 lg:py-10"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
          {trustMetrics.map((item, idx) => (
            <MetricCard key={item.value} item={item} idx={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
