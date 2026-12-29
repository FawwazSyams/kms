"use client";

import type { MediaArticle } from "@/data/media-articles";
import { useLanguage } from "@/contexts/LanguageContext";
import { MediaSpotlightCard } from "@/components/ui/MediaSpotlightCard";
import { PillLink } from "@/components/ui/PillButton";
import { CardSlider } from "@/components/ui/CardSlider";
import { Reveal } from "@/components/ui/Reveal";

export function MediaSpotlightSection({ articles }: { articles: MediaArticle[] }) {
  const { t } = useLanguage();

  return (
    <section className="px-5 py-12 sm:px-8 lg:py-16">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-eyebrow text-gold-600">
                {t("Diplomasi Kuliner", "Culinary Diplomacy")}
              </p>
              <h2 className="text-section mt-2 text-gold-900">
                {t("Sorotan Media", "Media Spotlights")}
              </h2>
            </div>
            <PillLink href="/sorotan-media" variant="outline" className="shrink-0 max-sm:hidden">
              {t("Buka Katujuspot", "Open the Katujuspot")}
            </PillLink>
          </div>
          <p className="mt-3 text-base leading-relaxed text-ink-secondary">
            {t(
              "Perjalanan rendang KATUJU dari Padang ke pameran nasional, penghargaan pemerintah, meja para duta besar, hingga layar televisi dunia.",
              "How KATUJU rendang travelled from Padang to national expos, government awards, ambassadors' tables, and television screens worldwide."
            )}
          </p>
          <PillLink href="/sorotan-media" variant="outline" className="mt-4 sm:hidden">
            {t("Buka Katujuspot", "Open the Katujuspot")}
          </PillLink>
        </Reveal>
        <div className="mt-6">
          <CardSlider label={t("Daftar sorotan media", "Media spotlights list")}>
            {articles.map((article) => (
              <li key={article.slug} className="flex w-[82vw] max-w-[330px] shrink-0 snap-start">
                <MediaSpotlightCard article={article} sizes="330px" compact />
              </li>
            ))}
          </CardSlider>
        </div>
      </div>
    </section>
  );
}
