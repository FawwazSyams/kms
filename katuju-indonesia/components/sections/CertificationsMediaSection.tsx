"use client";

import Image from "next/image";
import { useMemo, type CSSProperties } from "react";
import { Award, BookOpen, Globe2, ShieldCheck, Tv } from "lucide-react";
import LogoLoop from "@/components/LogoLoop";
import {
  certifications,
  institutionalTrackRecord,
  mediaRecognitions,
} from "@/data/certifications";
import { useLanguage } from "@/contexts/LanguageContext";

const mediaIcons = {
  natgeo: Tv,
  book: BookOpen,
  kki: Award,
} as const;

export function CertificationsMediaSection() {
  const { locale, t } = useLanguage();

  // Logo Loop (React Bits) berisi 6 logo sertifikasi resmi
  const certificationLogos = useMemo(
    () =>
      certifications.map((cert) => ({
        ariaLabel: `${cert.code} – ${locale === "en" ? cert.nameEn : cert.nameId}`,
        title: cert.code,
        node: (
          <span className="flex h-[168px] w-[148px] flex-col items-center justify-between gap-3 rounded-3xl border border-black/6 bg-surface px-5 py-5 shadow-[0_2px_8px_-2px_rgba(27,25,23,0.04)] sm:w-[168px]">
            <span className="relative block h-16 w-full sm:h-20">
              <Image
                src={cert.logoSrc}
                alt=""
                fill
                sizes="168px"
                draggable={false}
                className="object-contain"
              />
            </span>
            <span className="flex min-h-[2.75rem] flex-col items-center gap-1 text-center">
              <span className="font-display text-base font-bold leading-none text-navy-900">
                {cert.code}
              </span>
              <span className="line-clamp-2 text-[0.65rem] font-semibold leading-tight text-gold-600">
                {locale === "en" ? cert.issuerEn : cert.issuerId}
              </span>
            </span>
          </span>
        ),
      })),
    [locale]
  );

  return (
    <section className="px-5 py-12 sm:px-8 lg:py-16">
      <div className="mx-auto max-w-6xl">
        {/* Bagian 1: 6 Sertifikasi Keamanan Pangan */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-eyebrow text-gold-600">
              {t("Jaminan Mutu & Legalitas", "Quality & Compliance")}
            </p>
            <h2 className="text-section mt-2 text-navy-900">
              {t("6 Sertifikasi Utama Keamanan Pangan", "6 Core Food-Safety Certifications")}
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-ink-secondary sm:text-sm">
            {t(
              "Pratinjau nomor dan dokumen sertifikat diberikan kepada mitra B2B/B2G setelah konfirmasi izin publikasi resmi.",
              "Certificate numbers and preview documents are shared with B2B/B2G partners upon official verification."
            )}
          </p>
        </div>

        <div className="mt-7">
          <LogoLoop
            logos={certificationLogos}
            speed={60}
            direction="left"
            logoHeight={16}
            gap={16}
            hoverSpeed={0}
            scaleOnHover={false}
            fadeOut
            fadeOutWidth={0.08}
            ariaLabel={t("Logo sertifikasi KATUJU", "KATUJU certification logos")}
            style={{ "--logoloop-pad": "8px" } as CSSProperties}
          />
        </div>

        {/* Bagian 2: Rekam Jejak Institusional Publik (tanpa nominal transaksi rahasia) */}
        <div className="mt-10 rounded-[28px] border border-black/6 bg-surface-warm p-6 sm:p-8">
          <div className="mb-5 flex items-center gap-2 text-eyebrow text-navy-900">
            <ShieldCheck className="h-4 w-4 text-spice-700" aria-hidden="true" />
            <span>
              {t(
                "Rekam Jejak Kelembagaan & Program Publik",
                "Institutional & Public Program Track Record"
              )}
            </span>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {institutionalTrackRecord.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-black/6 bg-surface p-4"
              >
                <p className="text-sm font-bold text-navy-900">{item.title}</p>
                <p className="mt-1 tabular-nums text-xs font-bold text-spice-700">
                  {"metric" in item
                    ? t(item.metric, item.metricEn)
                    : t(item.metricId, item.metricEn)}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
                  {t(item.descriptionId, item.descriptionEn)}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Bagian 3: Sorotan Media & Pengakuan Kuliner */}
        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
          {mediaRecognitions.map((item) => {
            const Icon = mediaIcons[item.id];
            return (
              <article
                key={item.id}
                className="flex flex-col rounded-3xl border border-black/6 bg-surface p-6 shadow-[0_2px_8px_-2px_rgba(27,25,23,0.04)]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-surface-warm text-spice-700">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="text-[0.6875rem] font-semibold uppercase tracking-[0.08em] text-gold-600">
                    {t(item.tagId, item.tagEn)}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-xl font-bold text-navy-900">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs font-semibold text-ink-secondary">
                  {item.source}
                </p>
                <p className="mt-2.5 text-xs leading-relaxed text-ink-secondary sm:text-[0.8125rem]">
                  {t(item.descriptionId, item.descriptionEn)}
                </p>
              </article>
            );
          })}
        </div>

        <div className="mt-6 flex items-center gap-2 text-xs text-ink-secondary">
          <Globe2 className="h-4 w-4 shrink-0 text-gold-600" aria-hidden="true" />
          <p>
            {t(
              "Catatan keterbukaan: hanya data publik terverifikasi yang ditampilkan pada website ini.",
              "Disclosure note: only verified public information is displayed on this website."
            )}
          </p>
        </div>
      </div>
    </section>
  );
}
