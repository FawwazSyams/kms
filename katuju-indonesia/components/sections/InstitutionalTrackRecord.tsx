"use client";

import { motion } from "framer-motion";
import { ClipboardCheck, HandHeart, LifeBuoy, Plane } from "lucide-react";
import { institutionalTrackRecord } from "@/data/certifications";
import { useLanguage } from "@/contexts/LanguageContext";
import { CountUp } from "@/components/ui/CountUp";
import { cn } from "@/lib/utils";

const visuals = {
  kemensos: { icon: HandHeart, count: 222860, suffixId: " kemasan", suffixEn: " packs" },
  bnpb: { icon: LifeBuoy },
  lkpp: { icon: ClipboardCheck },
  kemenhaj: { icon: Plane },
} as const;

const easeCurve: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface InstitutionalTrackRecordProps {
  className?: string;
}

/** Rekam jejak kelembagaan: ringkas, ikon beranimasi + hitungan angka. */
export function InstitutionalTrackRecord({ className }: InstitutionalTrackRecordProps) {
  const { t } = useLanguage();

  return (
    <section
      className={cn(
        "on-dark minang-pattern-dark relative overflow-hidden rounded-[32px] bg-gold-950 p-6 text-white sm:p-10",
        className
      )}
    >
      {/* Cahaya latar bergerak */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-gold-400/20 blur-3xl"
        animate={{ x: [0, 120, 0], y: [0, 40, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: easeCurve }}
        className="relative text-center"
      >
        <p className="text-eyebrow text-gold-400">
          {t("Dipercaya Institusi", "Trusted by Institutions")}
        </p>
        <h2 className="text-section mt-2 text-white">
          {t("Rekam Jejak Kelembagaan", "Institutional Track Record")}
        </h2>
      </motion.div>

      <div className="relative mt-10 grid grid-cols-2 gap-6 lg:grid-cols-4">
        {/* Garis penghubung antar ikon (desktop) */}
        <motion.span
          aria-hidden="true"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 1.4, ease: easeCurve }}
          className="absolute top-10 right-[12.5%] left-[12.5%] hidden h-px origin-left bg-gradient-to-r from-gold-400/0 via-gold-400/60 to-gold-400/0 lg:block"
        />

        {institutionalTrackRecord.map((item, idx) => {
          const visual = visuals[item.id];
          const Icon = visual.icon;
          const metric = "metric" in item ? t(item.metric, item.metricEn) : t(item.metricId, item.metricEn);

          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, delay: idx * 0.12, ease: easeCurve }}
              className="group relative flex flex-col items-center text-center"
            >
              <div className="relative flex h-20 w-20 items-center justify-center">
                {/* Cincin putus-putus berputar */}
                <motion.span
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full border-2 border-dashed border-gold-400/50"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
                />
                {/* Denyut */}
                <motion.span
                  aria-hidden="true"
                  className="absolute inset-2 rounded-full bg-gold-400/25"
                  animate={{ scale: [1, 1.25, 1], opacity: [0.6, 0, 0.6] }}
                  transition={{ duration: 2.6, repeat: Infinity, delay: idx * 0.4 }}
                />
                <motion.span
                  initial={{ scale: 0, rotate: -120 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", stiffness: 200, damping: 13, delay: 0.2 + idx * 0.12 }}
                  className="relative inline-flex h-14 w-14 items-center justify-center rounded-full bg-gold-400 text-gold-950 shadow-[0_10px_30px_-10px_rgba(212,175,106,0.8)] transition-transform duration-300 group-hover:scale-110"
                >
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </motion.span>
              </div>

              <p className="mt-4 text-base font-bold text-white">{item.title}</p>
              <p className="mt-1 text-sm font-semibold text-gold-400">
                {"count" in visual ? (
                  <CountUp
                    to={visual.count}
                    suffix={t(visual.suffixId, visual.suffixEn)}
                    duration={2.2}
                    delay={0.3}
                  />
                ) : (
                  metric
                )}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
