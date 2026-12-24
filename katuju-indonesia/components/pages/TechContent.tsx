"use client";

import { certifications } from "@/data/certifications";
import { useLanguage } from "@/contexts/LanguageContext";
import { RetortToggle } from "@/components/sections/RetortToggle";
import { LottieBadge } from "@/components/ui/LottieBadge";
import { PillLink } from "@/components/ui/PillButton";

export function TechContent() {
  const { t } = useLanguage();

  return (
    <div className="pt-28 pb-16 sm:pt-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <p className="text-eyebrow text-gold-600">
          {t("Teknologi & Mutu Pangan", "Food Technology & Quality")}
        </p>
        <h1 className="text-hero mt-3 max-w-4xl text-gold-900">
          {t(
            "Keamanan Steril Tanpa Pengawet untuk Ritel hingga Ekspor.",
            "Preservative-Free Sterile Safety from Retail to Export."
          )}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-[1.7] text-ink-secondary sm:text-lg">
          {t(
            "Kami menggabungkan tradisi memasak lambat Minangkabau dengan teknologi hot chain retort ±121°C serta tata kelola mutu satu arah higienis guna menjamin konsistensi setiap batch.",
            "We unite traditional Minangkabau slow cooking with ±121°C hot chain retort sterilization and one-way hygienic production governance for batch-to-batch consistency."
          )}
        </p>
      </div>

      {/* Blok interaktif Hot Chain vs Cold Chain + 9 Tahap */}
      <div className="mt-4">
        <RetortToggle />
      </div>

      {/* Daftar Sertifikasi Lengkap */}
      <section className="mx-auto mt-10 max-w-6xl px-5 sm:px-8">
        <p className="text-eyebrow text-gold-600">
          {t("Sertifikasi & Kepatuhan", "Certifications & Compliance")}
        </p>
        <h2 className="text-section mt-2 text-gold-900">
          {t("6 Pilar Legalitas Utama", "6 Core Regulatory & Safety Pillars")}
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-ink-secondary">
          {t(
            "Dokumen salinan sertifikat lengkap tersedia bagi tim pengadaan B2G, mitra makloon, dan importir resmi setelah konfirmasi kebutuhan kemitraan.",
            "Full certificate copies are made available to B2G procurement teams, OEM partners, and verified importers during onboarding."
          )}
        </p>

        <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert) => (
            <article
              key={cert.id}
              className="flex flex-col rounded-3xl border border-black/6 bg-surface p-6 shadow-[0_2px_8px_-2px_rgba(27,25,23,0.04)]"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-display text-2xl font-bold text-gold-900">
                  {cert.code}
                </span>
                <LottieBadge name="seal-check" className="h-9 w-9" />
              </div>
              <p className="mt-2 text-sm font-bold text-ink-primary">
                {t(cert.nameId, cert.nameEn)}
              </p>
              <p className="mt-0.5 text-xs font-semibold text-gold-600">
                {t(cert.issuerId, cert.issuerEn)}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                {t(cert.scopeId, cert.scopeEn)}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          <PillLink href="/b2b-ekspor#form-rfq" variant="deep" size="lg">
            {t("Minta Dokumen Kemitraan B2B", "Request B2B Compliance Pack")}
          </PillLink>
          <PillLink href="/produk" variant="outline" size="lg">
            {t("Lihat Katalog Produk", "Browse Product Catalog")}
          </PillLink>
        </div>
      </section>
    </div>
  );
}
