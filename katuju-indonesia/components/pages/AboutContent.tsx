"use client";

import { FileDown, Globe2, ShieldCheck, Users } from "lucide-react";
import { brandTimeline } from "@/data/timeline";
import { mediaRecognitions } from "@/data/certifications";
import { siteConfig } from "@/data/site-config";
import { useLanguage } from "@/contexts/LanguageContext";
import { PillLink } from "@/components/ui/PillButton";

export function AboutContent() {
  const { t } = useLanguage();

  return (
    <div className="px-5 pt-28 pb-16 sm:px-8 sm:pt-32">
      <div className="mx-auto max-w-6xl">
        {/* Hero Tentang Kami */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="text-eyebrow text-gold-600">
              {t("Tentang Kami · Sejak 2017", "About Us · Since 2017")}
            </p>
            <h1 className="text-hero mt-3 text-gold-900">
              {t(
                "Dari Padang Membawa Rempah Indonesia ke Dunia.",
                "From Padang, Bringing Indonesian Spices to the World."
              )}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-[1.7] text-ink-secondary sm:text-lg">
              {t(
                "Di bawah naungan CV Kuliner Makmur Sejahtera, kami mengembangkan tiga lini merek: KATUJU (lauk siap saji), BARANUSA (bumbu pasta retort), dan MAMBUMI (sambal Nusantara) dengan standar keamanan pangan teruji.",
                "Under CV Kuliner Makmur Sejahtera, we craft three brand pillars: KATUJU (ready-to-eat dishes), BARANUSA (retort spice pastes), and MAMBUMI (Nusantara sambal) backed by rigorous food-safety standards."
              )}
            </p>
          </div>

          <div className="lg:col-span-4 lg:text-right">
            {siteConfig.media.publicProfilePdfUrl ? (
              <PillLink
                href={siteConfig.media.publicProfilePdfUrl}
                external
                variant="deep"
                size="lg"
              >
                <FileDown className="h-4 w-4" aria-hidden="true" />
                <span>
                  {t("Unduh Profil Publik (PDF)", "Download Public Profile (PDF)")}
                </span>
              </PillLink>
            ) : (
              <div className="inline-flex flex-col rounded-3xl border border-dashed border-black/15 bg-surface-warm px-5 py-3.5 text-left">
                <span className="inline-flex items-center gap-2 text-xs font-bold text-gold-900">
                  <FileDown className="h-4 w-4 text-gold-600" aria-hidden="true" />
                  {t("Company Profile Publik (PDF)", "Public Company Profile (PDF)")}
                </span>
                <span className="mt-1 text-[0.75rem] text-ink-secondary">
                  {t(
                    "Menunggu edisi publik tanpa data finansial internal.",
                    "Awaiting public edition excluding internal financial data."
                  )}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Visi */}
        <div className="on-dark minang-pattern-dark mt-10 rounded-[32px] bg-gold-900 p-7 text-white sm:p-10">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-eyebrow text-gold-400">
                {t("Visi Merek", "Brand Vision")}
              </p>
              <p className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
                &ldquo;{siteConfig.tagline}&rdquo;
              </p>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-white/80">
              {t(
                "Menjadikan kuliner autentik Minangkabau mudah dinikmati kapan saja di rumah, perjalanan ibadah, bantuan kemanusiaan, hingga meja makan internasional.",
                "Making authentic Minangkabau cuisine effortless to enjoy at home, on pilgrim journeys, in humanitarian relief, and across global dining tables."
              )}
            </p>
          </div>
        </div>

        {/* Timeline 2017–2026 */}
        <section className="mt-14">
          <p className="text-eyebrow text-gold-600">
            {t("Perjalanan Kami", "Our Journey")}
          </p>
          <h2 className="text-section mt-2 text-gold-900">
            {t("Tonggak Sejarah 2017–2026", "Milestones 2017–2026")}
          </h2>

          <ol className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {brandTimeline.map((item) => (
              <li
                key={item.year}
                className="flex flex-col rounded-3xl border border-black/6 bg-surface p-6 shadow-[0_2px_8px_-2px_rgba(27,25,23,0.04)]"
              >
                <span className="tabular-nums font-display text-2xl font-bold text-spice-700">
                  {item.year}
                </span>
                <h3 className="mt-2 text-base font-bold text-gold-900">
                  {t(item.titleId, item.titleEn)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {t(item.descriptionId, item.descriptionEn)}
                </p>
              </li>
            ))}
          </ol>
        </section>

        {/* Manajemen (Honest Placeholder tanpa nama fiktif) */}
        <section className="mt-14 rounded-[28px] border border-black/6 bg-surface-warm p-6 sm:p-8">
          <div className="flex items-start gap-3.5">
            <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold-900 text-gold-400">
              <Users className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h2 className="font-display text-2xl font-semibold text-gold-900">
                {t("Tim & Manajemen", "Team & Leadership")}
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-secondary">
                {t(
                  "Profil resmi pimpinan, foto tim dapur, dan struktur manajemen CV Kuliner Makmur Sejahtera akan ditampilkan di bagian ini setelah konfirmasi persetujuan publikasi aset dari pihak KATUJU.",
                  "Official leadership profiles, kitchen team photography, and management structure of CV Kuliner Makmur Sejahtera will be published here once approved."
                )}
              </p>
            </div>
          </div>
        </section>

        {/* Diplomasi Kuliner & Pengakuan */}
        <section className="mt-14">
          <div className="flex items-center gap-2 text-eyebrow text-gold-600">
            <Globe2 className="h-4 w-4" aria-hidden="true" />
            <span>{t("Diplomasi Kuliner", "Culinary Diplomacy")}</span>
          </div>
          <h2 className="text-section mt-2 text-gold-900">
            {t("Sorotan Media & Kurasi Nasional", "Media Spotlights & National Curations")}
          </h2>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
            {mediaRecognitions.map((item) => (
              <article
                key={item.id}
                className="rounded-3xl border border-black/6 bg-surface p-6 shadow-[0_2px_8px_-2px_rgba(27,25,23,0.04)]"
              >
                <p className="text-[0.6875rem] font-bold uppercase tracking-[0.1em] text-gold-600">
                  {t(item.tagId, item.tagEn)}
                </p>
                <h3 className="mt-2 font-display text-xl font-bold text-gold-900">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs font-semibold text-ink-secondary">
                  {item.source}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                  {t(item.descriptionId, item.descriptionEn)}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <PillLink href="/produk" variant="spice" size="lg">
              {t("Jelajahi Katalog Produk", "Browse Product Catalog")}
            </PillLink>
            <PillLink href="/teknologi-mutu" variant="outline" size="lg">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              <span>{t("Lihat Teknologi & Sertifikasi", "View Tech & Certifications")}</span>
            </PillLink>
          </div>
        </section>
      </div>
    </div>
  );
}
