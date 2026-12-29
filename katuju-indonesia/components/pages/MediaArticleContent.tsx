"use client";

import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { formatArticleDate, type MediaArticle } from "@/data/media-articles";
import { useLanguage } from "@/contexts/LanguageContext";
import { ArticleMedia } from "@/components/ui/ArticleMedia";
import { MediaSpotlightCard } from "@/components/ui/MediaSpotlightCard";
import { RevealGroup } from "@/components/ui/Reveal";

interface MediaArticleContentProps {
  article: MediaArticle;
  others: MediaArticle[];
}

export function MediaArticleContent({ article, others }: MediaArticleContentProps) {
  const { locale, t } = useLanguage();
  const [lead, ...paragraphs] = t(article.bodyId, article.bodyEn);

  return (
    <div className="px-5 pt-28 pb-16 sm:px-8 sm:pt-32">
      <article className="mx-auto max-w-[52rem]">
        <Link
          href="/sorotan-media"
          className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-gold-900 underline-offset-4 hover:underline"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          {t("Semua sorotan media", "All media spotlights")}
        </Link>

        <header className="mt-4 mb-7">
          <p className="text-sm font-semibold text-spice-700">{t(article.tagId, article.tagEn)}</p>
          <h1 className="text-section mt-2 text-gold-900">
            {t(article.titleId, article.titleEn)}
          </h1>
          <p className="mt-4 text-sm text-ink-secondary">
            {article.source}
            {article.date && (
              <>
                {", "}
                <time dateTime={article.date}>{formatArticleDate(article.date, locale)}</time>
              </>
            )}
          </p>
        </header>

        <ArticleMedia article={article} />

        <div className="mt-8 space-y-5 text-justify leading-[1.75] text-ink-primary">
          <p className="text-lg leading-[1.7] font-medium">{lead}</p>
          {paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        {article.sources.length > 0 && (
          <p className="mt-6 flex flex-wrap items-center gap-x-4 text-sm text-ink-secondary">
            <span>{t("Sumber:", "Sources:")}</span>
            {article.sources.map((source) => (
              <a
                key={source.href}
                href={source.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-spice-700 underline-offset-4 hover:underline"
              >
                {source.label}
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="sr-only">{t("(tab baru)", "(new tab)")}</span>
              </a>
            ))}
          </p>
        )}
      </article>

      <section
        aria-labelledby="artikel-lainnya"
        className="mx-auto mt-14 max-w-[52rem] border-t border-gold-900/15 pt-10"
      >
        <h2 id="artikel-lainnya" className="font-display text-2xl font-bold text-gold-900">
          {t("Artikel lainnya", "Other articles")}
        </h2>
        <RevealGroup className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {others.map((item) => (
            <MediaSpotlightCard key={item.slug} article={item} />
          ))}
        </RevealGroup>
      </section>
    </div>
  );
}
