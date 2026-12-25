"use client";

import Link from "next/link";
import { useRef, type PointerEvent, type ReactNode } from "react";
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
  type Variants,
} from "framer-motion";
import { ArrowUpRight, ChefHat, Flame, UtensilsCrossed } from "lucide-react";
import { brandLines } from "@/data/site-config";
import { useLanguage } from "@/contexts/LanguageContext";
import { cn } from "@/lib/utils";
import { useSafeReducedMotion } from "@/lib/use-safe-reduced-motion";

const easeCurve: [number, number, number, number] = [0.22, 1, 0.36, 1];

/** Kartu muncul dengan tirai clip-path + naik + blur memudar, bergiliran */
const cardVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 40,
    clipPath: "inset(18% 6% 0% 6% round 28px)",
    filter: "blur(6px)",
  },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    clipPath: "inset(0% 0% 0% 0% round 28px)",
    filter: "blur(0px)",
    transition: { duration: 0.9, delay: i * 0.14, ease: easeCurve },
    transitionEnd: { clipPath: "none", filter: "none" },
  }),
};

/** Isi kartu muncul berurutan setelah kartu terbuka */
const innerVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: 0.35 + i * 0.08, ease: easeCurve },
  }),
};

/** Judul muncul kata per kata dari balik garis */
const wordVariants: Variants = {
  hidden: { y: "110%" },
  visible: (i: number) => ({
    y: "0%",
    transition: { duration: 0.7, delay: 0.1 + i * 0.07, ease: easeCurve },
  }),
};

/** Spotlight mengikuti kursor lewat CSS variable (tanpa re-render) */
function trackPointer(e: PointerEvent<HTMLElement>) {
  if (e.pointerType !== "mouse") return;
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
}

function Watermark({
  text,
  x,
  className,
}: {
  text: string;
  x?: MotionValue<string>;
  className?: string;
}) {
  return (
    <motion.span
      aria-hidden="true"
      style={{ x }}
      className={cn(
        "pointer-events-none absolute -bottom-4 left-0 font-display text-[5.5rem] leading-none font-bold tracking-tighter whitespace-nowrap select-none sm:-bottom-6 sm:text-[8.5rem]",
        className
      )}
    >
      {text}
    </motion.span>
  );
}

function IconBadge({ children, ringClass }: { children: ReactNode; ringClass: string }) {
  return (
    <span className="brand-float relative inline-flex h-12 w-12 shrink-0 items-center justify-center sm:h-14 sm:w-14">
      <span
        className={cn("brand-ring absolute inset-0 rounded-full border border-dashed", ringClass)}
        aria-hidden="true"
      />
      {children}
    </span>
  );
}

export function BrandBento() {
  const { t } = useLanguage();
  const [katuju, baranusa, mambumi] = brandLines;
  const sectionRef = useRef<HTMLElement | null>(null);
  const reduceMotion = useSafeReducedMotion();

  // Parallax watermark nama merek: bergeser berlawanan arah saat di-scroll
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const driftLeftValue = useTransform(scrollYProgress, [0, 1], ["12%", "-22%"]);
  const driftRightValue = useTransform(scrollYProgress, [0, 1], ["-18%", "8%"]);
  const driftLeft = reduceMotion ? undefined : driftLeftValue;
  const driftRight = reduceMotion ? undefined : driftRightValue;

  const titleWords = t("Tiga Lini Cita Rasa Nusantara", "Three Pillars of Nusantara Flavor").split(" ");

  return (
    <section ref={sectionRef} className="overflow-x-clip px-5 py-12 sm:px-8 lg:py-16">
      <div className="mx-auto max-w-6xl">
        <div className="mb-7 flex flex-col gap-3 sm:mb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <motion.p
              initial={{ opacity: 0, letterSpacing: "0.32em" }}
              whileInView={{ opacity: 1, letterSpacing: "0.12em" }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.8, ease: easeCurve }}
              className="text-eyebrow text-gold-600"
            >
              {t("Ekosistem Merek", "Brand Ecosystem")}
            </motion.p>
            <motion.h2
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.6 }}
              className="text-section mt-2 text-gold-900"
              aria-label={titleWords.join(" ")}
            >
              {titleWords.map((word, i) => (
                <span key={`${word}-${i}`} className="inline-block overflow-hidden pb-1 align-bottom" aria-hidden="true">
                  <motion.span
                    className="inline-block"
                    custom={i}
                    variants={wordVariants}
                  >
                    {word}
                    {i < titleWords.length - 1 ? "\u00A0" : ""}
                  </motion.span>
                </span>
              ))}
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.7, delay: 0.3, ease: easeCurve }}
            className="max-w-md text-sm leading-relaxed text-ink-secondary"
          >
            {t(
              "Dari lauk siap santap hingga bumbu pasta dan sambal, seluruh lini dikembangkan untuk kepraktisan suhu ruang tanpa mengorbankan karakter rempah.",
              "From ready-to-eat dishes to spice pastes and sambal, every brand line is engineered for ambient convenience without losing spice depth."
            )}
          </motion.p>
        </div>

        <div className="grid grid-cols-12 gap-3.5 sm:gap-5">
          {/* KATUJU */}
          <motion.div
            custom={0}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            className="col-span-12 lg:col-span-7"
          >
            <Link
              href={`/produk?brand=${katuju.filterQuery}`}
              onPointerMove={trackPointer}
              className="brand-card group relative isolate flex h-full min-h-[260px] flex-col justify-between overflow-hidden rounded-[28px] bg-gradient-to-br from-[#8B2418] via-[#9A2B1D] to-[#58160E] p-6 text-white shadow-[0_18px_40px_-20px_rgba(154,43,29,0.5)] transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:shadow-[0_28px_60px_-24px_rgba(154,43,29,0.65)] sm:min-h-[320px] sm:p-9"
            >
              <span className="brand-card-spotlight pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />
              <span className="brand-card-shine pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />
              <Watermark text={katuju.name} x={driftLeft} className="-z-20 text-white/[0.07]" />

              <motion.div custom={0} variants={innerVariants} className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <IconBadge ringClass="border-gold-400/50">
                    <Flame className="h-5 w-5 text-gold-400" aria-hidden="true" />
                  </IconBadge>
                  <span className="rounded-full bg-white/15 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-sm">
                    {t(katuju.categoryId, katuju.categoryEn)}
                  </span>
                </div>
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/15 text-white transition-all duration-300 group-hover:rotate-45 group-hover:bg-white group-hover:text-[#8B2418]">
                  <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                </span>
              </motion.div>

              <div className="mt-10 max-w-lg sm:mt-12">
                <motion.p custom={1} variants={innerVariants} className="text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-[#FFD9C9] sm:text-xs">
                  <span className="mr-2 text-white/50 tabular-nums">01</span>
                  {t(katuju.highlightId, katuju.highlightEn)}
                </motion.p>
                <motion.h3 custom={2} variants={innerVariants} className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                  {katuju.name}
                </motion.h3>
                <motion.p custom={3} variants={innerVariants} className="mt-2.5 text-sm leading-relaxed text-white/90 sm:mt-3 sm:text-[0.9375rem]">
                  {t(katuju.descriptionId, katuju.descriptionEn)}
                </motion.p>
              </div>
            </Link>
          </motion.div>

          {/* BARANUSA */}
          <motion.div
            custom={1}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            className="col-span-12 lg:col-span-5"
          >
            <Link
              href={`/produk?brand=${baranusa.filterQuery}`}
              onPointerMove={trackPointer}
              className="brand-card on-dark minang-pattern-dark group relative isolate flex h-full min-h-[260px] flex-col justify-between overflow-hidden rounded-[28px] bg-gold-900 p-6 text-white shadow-[0_18px_40px_-20px_rgba(42,29,6,0.5)] transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:shadow-[0_28px_60px_-24px_rgba(42,29,6,0.7)] sm:min-h-[320px] sm:p-9"
            >
              <span className="brand-card-spotlight pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />
              <span className="brand-card-shine pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />
              <Watermark text={baranusa.name} x={driftRight} className="-z-20 text-gold-400/[0.08]" />

              <motion.div custom={0} variants={innerVariants} className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <IconBadge ringClass="border-gold-400/45">
                    <ChefHat className="h-5 w-5 text-gold-400" aria-hidden="true" />
                  </IconBadge>
                  <span className="rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold text-gold-400 backdrop-blur-sm">
                    {t(baranusa.categoryId, baranusa.categoryEn)}
                  </span>
                </div>
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-white transition-all duration-300 group-hover:rotate-45 group-hover:bg-gold-400 group-hover:text-gold-950">
                  <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                </span>
              </motion.div>

              <div className="mt-10">
                <motion.p custom={1} variants={innerVariants} className="text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-gold-400 sm:text-xs">
                  <span className="mr-2 text-white/45 tabular-nums">02</span>
                  {t(baranusa.highlightId, baranusa.highlightEn)}
                </motion.p>
                <motion.h3 custom={2} variants={innerVariants} className="mt-2 font-display text-3xl font-bold tracking-tight">
                  {baranusa.name}
                </motion.h3>
                <motion.p custom={3} variants={innerVariants} className="mt-2.5 text-sm leading-relaxed text-white/80 sm:mt-3">
                  {t(baranusa.descriptionId, baranusa.descriptionEn)}
                </motion.p>
              </div>
            </Link>
          </motion.div>

          {/* MAMBUMI */}
          <motion.div
            custom={2}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            className="col-span-12"
          >
            <div
              onPointerMove={trackPointer}
              className="brand-card minang-pattern-warm group relative isolate flex flex-col justify-between gap-6 overflow-hidden rounded-[28px] border border-black/6 bg-surface-warm p-6 sm:p-9 lg:flex-row lg:items-center"
            >
              <span className="brand-card-spotlight brand-card-spotlight-warm pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />
              <Watermark text={mambumi.name} x={driftLeft} className="-z-20 text-gold-900/[0.05] lg:left-auto lg:right-0" />

              <div className="flex max-w-2xl items-start gap-4">
                <motion.div custom={0} variants={innerVariants} className="hidden sm:block">
                  <IconBadge ringClass="border-spice-700/40">
                    <UtensilsCrossed className="h-5 w-5 text-spice-700" aria-hidden="true" />
                  </IconBadge>
                </motion.div>
                <div>
                  <motion.div custom={0} variants={innerVariants} className="flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex items-center gap-2 rounded-full bg-spice-700 px-3.5 py-1.5 text-xs font-semibold text-white">
                      <UtensilsCrossed className="h-3.5 w-3.5 sm:hidden" aria-hidden="true" />
                      <span>{t(mambumi.categoryId, mambumi.categoryEn)}</span>
                    </span>
                    <span className="text-xs font-semibold text-gold-600">
                      <span className="mr-1.5 text-gold-900/40 tabular-nums">03</span>
                      {t(mambumi.highlightId, mambumi.highlightEn)}
                    </span>
                  </motion.div>
                  <motion.h3 custom={1} variants={innerVariants} className="mt-3 font-display text-3xl font-bold tracking-tight text-gold-900">
                    {mambumi.name}
                  </motion.h3>
                  <motion.p custom={2} variants={innerVariants} className="mt-2.5 text-sm leading-relaxed text-ink-secondary sm:text-[0.9375rem]">
                    {t(mambumi.descriptionId, mambumi.descriptionEn)}
                  </motion.p>
                </div>
              </div>

              <motion.div custom={3} variants={innerVariants} className="shrink-0">
                <Link
                  href="/b2b-ekspor"
                  className="group/btn inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-gold-900 px-6 text-sm font-semibold text-white transition-all duration-300 hover:bg-gold-700 sm:w-auto"
                >
                  <span>{t("Tanya Ketersediaan B2B", "Inquire B2B Availability")}</span>
                  <ArrowUpRight className="h-4 w-4 text-gold-400 transition-transform duration-300 group-hover/btn:rotate-45" aria-hidden="true" />
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
