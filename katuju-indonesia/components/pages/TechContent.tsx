"use client";

import Image from "next/image";
import { certifications } from "@/data/certifications";
import { useLanguage } from "@/contexts/LanguageContext";
import { RetortToggle } from "@/components/sections/RetortToggle";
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

        <div className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {certifications.map((cert) => (
            <article
              key={cert.id}
              className="flex flex-col items-center gap-4 rounded-3xl border border-black/6 bg-surface px-4 py-6 text-center shadow-[0_2px_8px_-2px_rgba(27,25,23,0.04)]"
            >
              <div className="relative h-20 w-full">
                <Image
                  src={cert.logoSrc}
                  alt={t(`Logo ${cert.code}`, `${cert.code} logo`)}
                  fill
                  sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 160px"
                  className="object-contain"
                />
              </div>
              <h3 className="font-display text-lg font-bold leading-tight text-gold-900">
                {cert.code}
              </h3>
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
