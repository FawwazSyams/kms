"use client";

import { Globe2, ShieldCheck } from "lucide-react";
import {
  institutionalTrackRecord,
  mediaRecognitions,
} from "@/data/certifications";
import { useLanguage } from "@/contexts/LanguageContext";
import { MediaSpotlightCard } from "@/components/ui/MediaSpotlightCard";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";

export function CertificationsMediaSection() {
  const { t } = useLanguage();

  return (
    <section className="px-5 py-12 sm:px-8 lg:py-16">
      <div className="mx-auto max-w-6xl">
        {/* Bagian 1: 6 Sertifikasi Keamanan Pangan */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-eyebrow text-gold-600">
              {t("Jaminan Mutu & Legalitas", "Quality & Compliance")}
            </p>
            <h2 className="text-section mt-2 text-gold-900">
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

        {/* Bagian 2: Rekam Jejak Institusional Publik (tanpa nominal transaksi rahasia) */}
        <div className="mt-10 rounded-[28px] border border-black/6 bg-surface-warm p-6 sm:p-8">
          <div className="mb-5 flex items-center gap-2 text-eyebrow text-gold-900">
            <ShieldCheck className="h-4 w-4 text-spice-700" aria-hidden="true" />
            <span>
              {t(
                "Rekam Jejak Kelembagaan & Program Publik",
                "Institutional & Public Program Track Record"
              )}
            </span>
          </div>
          <RevealGroup className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {institutionalTrackRecord.map((item) => (
              <RevealItem
                key={item.id}
                className="rounded-2xl border border-black/6 bg-surface p-4"
              >
                <p className="text-sm font-bold text-gold-900">{item.title}</p>
                <p className="mt-1 tabular-nums text-xs font-bold text-spice-700">
                  {"metric" in item
                    ? t(item.metric, item.metricEn)
                    : t(item.metricId, item.metricEn)}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
                  {t(item.descriptionId, item.descriptionEn)}
                </p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>

        {/* Bagian 3: Sorotan Media & Pengakuan Kuliner */}
        <Reveal className="mt-12">
          <p className="text-eyebrow text-gold-600">
            {t("Diplomasi Kuliner", "Culinary Diplomacy")}
          </p>
          <h3 className="text-section mt-2 text-gold-900">
            {t("Sorotan Media", "Media Spotlights")}
          </h3>
        </Reveal>
        <RevealGroup className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
          {mediaRecognitions.map((item) => (
            <MediaSpotlightCard key={item.id} item={item} />
          ))}
        </RevealGroup>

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
