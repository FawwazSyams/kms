"use client";

import { FileDown, Globe2, ShieldCheck, Users } from "lucide-react";
import { mediaRecognitions } from "@/data/certifications";
import { siteConfig } from "@/data/site-config";
import { useLanguage } from "@/contexts/LanguageContext";
import { PillLink } from "@/components/ui/PillButton";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal, RevealGroup } from "@/components/ui/Reveal";
import { MediaSpotlightCard } from "@/components/ui/MediaSpotlightCard";
import { JourneyTimeline } from "@/components/sections/JourneyTimeline";

export function AboutContent() {
  const { t } = useLanguage();

  return (
    <>
      <PageHero
        eyebrow={t("Tentang Kami · Sejak 2017", "About Us · Since 2017")}
        title={t(
          "Dari Padang Membawa Rempah Indonesia ke Dunia.",
          "From Padang, Bringing Indonesian Spices to the World."
        )}
        description={t(
          "Di bawah naungan CV Kuliner Makmur Sejahtera, kami mengembangkan tiga lini merek: KATUJU (lauk siap saji), BARANUSA (bumbu pasta retort), dan MAMBUMI (sambal Nusantara) dengan standar keamanan pangan teruji.",
          "Under CV Kuliner Makmur Sejahtera, we craft three brand pillars: KATUJU (ready-to-eat dishes), BARANUSA (retort spice pastes), and MAMBUMI (Nusantara sambal) backed by rigorous food-safety standards."
        )}
        aside={
          siteConfig.media.publicProfilePdfUrl ? (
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
            <div className="inline-flex flex-col rounded-3xl border border-dashed border-white/30 bg-black/30 px-5 py-3.5 text-left backdrop-blur-sm">
              <span className="inline-flex items-center gap-2 text-xs font-bold text-white">
                <FileDown className="h-4 w-4 text-gold-400" aria-hidden="true" />
                {t("Company Profile Publik (PDF)", "Public Company Profile (PDF)")}
              </span>
              <span className="mt-1 text-[0.75rem] text-white/75">
                {t(
                  "Menunggu edisi publik tanpa data finansial internal.",
                  "Awaiting public edition excluding internal financial data."
                )}
              </span>
            </div>
          )
        }
      />
    <div className="px-5 pb-16 sm:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Visi */}
        <Reveal className="on-dark minang-pattern-dark mt-2 rounded-[32px] bg-gold-900 p-7 text-white sm:p-10">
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
        </Reveal>

        {/* Timeline 2017–2026 (animasi perjalanan) */}
        <section className="mt-16">
          <Reveal className="text-center">
            <p className="text-eyebrow text-gold-600">
              {t("Perjalanan Kami", "Our Journey")}
            </p>
            <h2 className="text-section mt-2 text-gold-900">
              {t("Tonggak Sejarah 2017–2026", "Milestones 2017–2026")}
            </h2>
          </Reveal>
          <JourneyTimeline />
        </section>

        {/* Manajemen (Honest Placeholder tanpa nama fiktif) */}
        <Reveal as="section" className="mt-6 rounded-[28px] border border-black/6 bg-surface-warm p-6 sm:p-8">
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
        </Reveal>

        {/* Diplomasi Kuliner & Pengakuan */}
        <section className="mt-14">
          <Reveal>
          <div className="flex items-center gap-2 text-eyebrow text-gold-600">
            <Globe2 className="h-4 w-4" aria-hidden="true" />
            <span>{t("Diplomasi Kuliner", "Culinary Diplomacy")}</span>
          </div>
          <h2 className="text-section mt-2 text-gold-900">
            {t("Sorotan Media & Kurasi Nasional", "Media Spotlights & National Curations")}
          </h2>
          </Reveal>

          <RevealGroup className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
            {mediaRecognitions.map((item) => (
              <MediaSpotlightCard key={item.id} item={item} />
            ))}
          </RevealGroup>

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
    </>
  );
}
