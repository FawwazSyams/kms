"use client";

import type { MediaArticle } from "@/data/media-articles";
import { useLanguage } from "@/contexts/LanguageContext";
import { MediaSpotlightCard } from "@/components/ui/MediaSpotlightCard";
import { PillLink } from "@/components/ui/PillButton";
import { Reveal, RevealGroup } from "@/components/ui/Reveal";

export function MediaSpotlightSection({ articles }: { articles: MediaArticle[] }) {
  const { t } = useLanguage();

  return (
    <section className="px-5 py-12 sm:px-8 lg:py-16">
      <div className="mx-auto max-w-6xl">
        <Reveal className="flex flex-col items-start gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-eyebrow text-gold-600">
              {t("Diplomasi Kuliner", "Culinary Diplomacy")}
            </p>
            <h2 className="text-section mt-2 text-gold-900">
              {t("Sorotan Media", "Media Spotlights")}
            </h2>
          </div>
          <PillLink href="/sorotan-media" variant="outline">
            {t("Buka halaman Sorotan Media", "Open the Media Spotlights page")}
          </PillLink>
        </Reveal>
        <RevealGroup className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
          {articles.map((article) => (
            <MediaSpotlightCard key={article.slug} article={article} />
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
