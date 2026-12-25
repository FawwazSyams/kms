"use client";

import { useRef } from "react";
import { motion, useInView, useScroll, useSpring } from "framer-motion";
import { Flame, Globe2, Layers, ShieldCheck, Sprout } from "lucide-react";
import { brandTimeline, type TimelineEntry, type TimelineIcon } from "@/data/timeline";
import { useLanguage } from "@/contexts/LanguageContext";
import { cn } from "@/lib/utils";

const easeCurve: [number, number, number, number] = [0.22, 1, 0.36, 1];

const icons: Record<TimelineIcon, typeof Sprout> = {
  sprout: Sprout,
  flame: Flame,
  shield: ShieldCheck,
  layers: Layers,
  globe: Globe2,
};

function JourneyStep({ item, index }: { item: TimelineEntry; index: number }) {
  const { t } = useLanguage();
  const ref = useRef<HTMLLIElement>(null);
  const active = useInView(ref, { amount: 0.6, margin: "0px 0px -15% 0px" });
  const isLeft = index % 2 === 0;
  const Icon = icons[item.icon];

  return (
    <li
      ref={ref}
      className="relative grid grid-cols-[3rem_1fr] gap-x-4 md:grid-cols-[1fr_4rem_1fr] md:gap-x-6"
    >
      {/* Node ikon di garis */}
      <div className="relative z-10 col-start-1 row-start-1 flex justify-center md:col-start-2">
        <motion.span
          initial={{ scale: 0.4, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ type: "spring", stiffness: 260, damping: 18 }}
          className={cn(
            "inline-flex h-12 w-12 items-center justify-center rounded-full border-4 border-canvas transition-colors duration-500 md:h-14 md:w-14",
            active
              ? "bg-spice-700 text-white shadow-[0_0_0_6px_rgba(154,43,29,0.15)]"
              : "bg-surface-sand text-gold-700"
          )}
        >
          <Icon className="h-5 w-5 md:h-6 md:w-6" aria-hidden="true" />
        </motion.span>
      </div>

      {/* Kartu */}
      <motion.div
        initial={{ opacity: 0, x: isLeft ? -48 : 48, y: 16 }}
        whileInView={{ opacity: 1, x: 0, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.75, ease: easeCurve }}
        className={cn(
          "col-start-2 row-start-1 pb-12 md:pb-16",
          isLeft ? "md:col-start-1 md:text-right" : "md:col-start-3"
        )}
      >
        <span
          className={cn(
            "block font-display text-4xl leading-none font-bold tabular-nums transition-colors duration-500 sm:text-5xl",
            active ? "text-spice-700" : "text-gold-400"
          )}
        >
          {item.year}
        </span>
        <h3 className="mt-2 text-lg font-bold text-gold-900">{t(item.titleId, item.titleEn)}</h3>
        <p className="mt-1 text-sm leading-relaxed text-ink-secondary">
          {t(item.shortId, item.shortEn)}
        </p>
        <div className={cn("mt-3 flex flex-wrap gap-2", isLeft && "md:justify-end")}>
          {item.highlights.map((h, i) => (
            <motion.span
              key={h.id}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.25 + i * 0.1 }}
              className="rounded-full border border-gold-400/40 bg-surface-warm px-3 py-1 text-[0.75rem] font-semibold text-gold-900"
            >
              {t(h.id, h.en)}
            </motion.span>
          ))}
        </div>
      </motion.div>
    </li>
  );
}

export function JourneyTimeline() {
  const containerRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 70%", "end 60%"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.3 });

  return (
    <ol ref={containerRef} className="relative mt-12">
      {/* Garis dasar */}
      <span
        className="absolute top-0 bottom-12 left-6 w-[3px] -translate-x-1/2 rounded-full bg-surface-sand md:left-1/2"
        aria-hidden="true"
      />
      {/* Garis progres mengikuti scroll */}
      <motion.span
        style={{ scaleY: progress }}
        className="absolute top-0 bottom-12 left-6 w-[3px] origin-top -translate-x-1/2 rounded-full bg-gradient-to-b from-gold-400 via-spice-600 to-spice-700 md:left-1/2"
        aria-hidden="true"
      />
      {brandTimeline.map((item, index) => (
        <JourneyStep key={item.year} item={item} index={index} />
      ))}
    </ol>
  );
}
