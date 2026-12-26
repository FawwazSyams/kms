"use client";

import type { MediaArticle } from "@/data/media-articles";
import { useLanguage } from "@/contexts/LanguageContext";
import { MediaSpotlightCard } from "@/components/ui/MediaSpotlightCard";
import { PageHero } from "@/components/ui/PageHero";
import { PillLink } from "@/components/ui/PillButton";
import { RevealGroup } from "@/components/ui/Reveal";

export function MediaContent({ articles }: { articles: MediaArticle[] }) {
  const { t } = useLanguage();

  return (
    <>
      <PageHero
        eyebrow={t("Diplomasi Kuliner", "Culinary Diplomacy")}
        title={t("Sorotan Media & Kurasi Nasional", "Media Spotlights & National Curations")}
        description={t(
          "Kabar KATUJU di pameran dan kurasi nasional, serta liputan tentang tradisi rendang Minangkabau.",
          "KATUJU at national expos and curations, plus coverage of the Minangkabau rendang tradition."
        )}
      />
      <div className="px-5 pb-16 sm:px-8">
        <div className="mx-auto max-w-6xl">
          {/* Artikel terbaru dibuat lebar sebagai berita utama */}
          <RevealGroup className="mt-2 grid grid-cols-1 gap-5 md:grid-cols-2">
            {articles.map((article, idx) => (
              <MediaSpotlightCard
                key={article.slug}
                article={article}
                headingAs="h2"
                wide={idx === 0}
              />
            ))}
          </RevealGroup>

          <div className="mt-10 flex flex-wrap gap-3">
            <PillLink href="/tentang" variant="spice" size="lg">
              {t("Baca Cerita KATUJU", "Read the KATUJU Story")}
            </PillLink>
            <PillLink href="/kontak" variant="outline" size="lg">
              {t("Hubungi Kami", "Contact Us")}
            </PillLink>
          </div>
        </div>
      </div>
    </>
  );
}
