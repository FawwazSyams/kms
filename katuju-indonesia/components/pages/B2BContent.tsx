"use client";

import { Building2, Factory, Globe2, PackageCheck, UtensilsCrossed } from "lucide-react";
import { institutionalTrackRecord } from "@/data/certifications";
import { exportTargetRegions } from "@/data/timeline";
import { useLanguage } from "@/contexts/LanguageContext";
import { RfqForm } from "@/components/forms/RfqForm";

const solutions = [
  {
    id: "makloon",
    icon: Factory,
    titleId: "Makloon / Private Label (OEM)",
    titleEn: "OEM / Private Label (Makloon)",
    descId:
      "Layanan produksi makanan dan bumbu pasta retort dengan merek Anda sendiri. Didukung pengalaman melayani 9 mitra makloon aktif.",
    descEn:
      "Turnkey retort meal and spice-paste manufacturing under your own brand, backed by experience with 9 active OEM partners.",
  },
  {
    id: "horeca",
    icon: UtensilsCrossed,
    titleId: "HORECA & Katering",
    titleEn: "HORECA & Catering",
    descId:
      "Pasokan bumbu pasta BARANUSA dan lauk siap saji KATUJU yang konsisten rasanya, cepat disajikan, dan hemat biaya penyimpanan.",
    descEn:
      "Consistent BARANUSA spice pastes and KATUJU dishes for faster prep and lower cold-storage overhead.",
  },
  {
    id: "b2g",
    icon: Building2,
    titleId: "B2G & e-Katalog LKPP",
    titleEn: "B2G & e-Katalog LKPP",
    descId:
      "Kesiapan pasokan skala besar tanpa rantai dingin untuk kementerian, bantuan bencana (BNPB/BPBD), Kemensos, dan program gizi.",
    descEn:
      "Ambient bulk supply readiness for ministries, disaster relief (BNPB/BPBD), Kemensos, and nutrition programs.",
  },
  {
    id: "export",
    icon: Globe2,
    titleId: "Ekspor & Haji / Umrah",
    titleEn: "Export & Hajj / Umrah",
    descId:
      "Didukung kepatuhan Halal, HACCP, ISO 22000, dan SKP-KKP untuk jemaah ibadah serta distribusi internasional termasuk lini rendang vegan.",
    descEn:
      "Backed by Halal, HACCP, ISO 22000, and SKP-KKP compliance for pilgrim supply and international distribution including vegan lines.",
  },
] as const;

export function B2BContent() {
  const { t } = useLanguage();

  return (
    <div className="px-5 pt-28 pb-16 sm:px-8 sm:pt-32">
      <div className="mx-auto max-w-6xl">
        {/* Hero */}
        <div className="max-w-3xl">
          <p className="text-eyebrow text-gold-600">
            {t("Solusi B2B, B2G & Ekspor", "B2B, B2G & Export Solutions")}
          </p>
          <h1 className="text-hero mt-3 text-gold-900">
            {t(
              "Mitra Produksi Pangan Retort untuk Skala Bisnis Anda.",
              "Your Retort Food Manufacturing Partner at Scale."
            )}
          </h1>
          <p className="mt-4 text-base leading-[1.7] text-ink-secondary sm:text-lg">
            {t(
              "Dari layanan makloon private label hingga pasokan institusional dan ekspor, fasilitas kami di Padang menghadirkan efisiensi suhu ruang dengan standar keamanan pangan berlapis.",
              "From OEM private label to institutional procurement and export, our Padang facility delivers ambient-storage efficiency backed by layered food safety compliance."
            )}
          </p>
        </div>

        {/* 4 Pilar Solusi */}
        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
          {solutions.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.id}
                className="flex flex-col rounded-[28px] border border-black/6 bg-surface p-6 shadow-[0_2px_8px_-2px_rgba(27,25,23,0.04)] sm:p-7"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-surface-warm text-spice-700">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h2 className="mt-4 font-display text-2xl font-bold text-gold-900">
                  {t(item.titleId, item.titleEn)}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {t(item.descId, item.descEn)}
                </p>
              </article>
            );
          })}
        </div>

        {/* Rekam Jejak Publik (tanpa angka rahasia) */}
        <section className="mt-10 rounded-[28px] bg-surface-warm p-6 sm:p-8">
          <div className="flex items-center gap-2 text-eyebrow text-gold-900">
            <PackageCheck className="h-4 w-4 text-spice-700" aria-hidden="true" />
            <span>
              {t("Rekam Jejak Publik", "Verified Public Track Record")}
            </span>
          </div>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {institutionalTrackRecord.map((item) => (
              <div key={item.id} className="rounded-2xl bg-surface p-4">
                <p className="text-sm font-bold text-gold-900">{item.title}</p>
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
        </section>

        {/* Kawasan Target Ekspor */}
        <section className="mt-10">
          <p className="text-eyebrow text-gold-600">
            {t("Jangkauan Internasional", "International Focus")}
          </p>
          <h2 className="text-section mt-2 text-gold-900">
            {t("Pasar Ekspor Prioritas", "Priority Export Regions")}
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {exportTargetRegions.map((item) => (
              <div
                key={item.regionEn}
                className="on-dark rounded-3xl bg-gold-900 p-5 text-white"
              >
                <h3 className="font-display text-lg font-bold text-gold-400">
                  {t(item.regionId, item.regionEn)}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-white/80">
                  {t(item.focusId, item.focusEn)}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Form RFQ */}
        <section id="form-rfq" className="mt-14 scroll-mt-24">
          <div className="mb-6 max-w-2xl">
            <p className="text-eyebrow text-gold-600">
              {t("Formulir Permintaan Penawaran", "Request for Quotation")}
            </p>
            <h2 className="text-section mt-2 text-gold-900">
              {t("Kirim Kebutuhan B2B atau Ekspor Anda", "Submit Your B2B or Export Inquiry")}
            </h2>
            <p className="mt-2 text-sm text-ink-secondary">
              {t(
                "Lengkapi detail di bawah ini atau pilih tombol kirim cepat melalui WhatsApp bisnis.",
                "Complete the fields below or use the quick WhatsApp option for direct follow-up."
              )}
            </p>
          </div>

          <RfqForm />
        </section>
      </div>
    </div>
  );
}
