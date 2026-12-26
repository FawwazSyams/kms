import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getMediaArticles } from "@/lib/media-articles";
import { siteConfig } from "@/data/site-config";
import { MediaArticleContent } from "@/components/pages/MediaArticleContent";

interface MediaArticlePageProps {
  params: Promise<{ slug: string }>;
}

// Artikel dibaca saat build, jadi alamat lain langsung 404
export const dynamicParams = false;

export async function generateStaticParams() {
  return getMediaArticles().map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: MediaArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getMediaArticles().find((item) => item.slug === slug);
  if (!article) return { title: "Artikel Tidak Ditemukan" };

  return {
    title: article.titleId,
    description: article.excerptId,
    openGraph: {
      type: "article",
      title: `${article.titleId} | ${siteConfig.siteName}`,
      description: article.excerptId,
      url: `${siteConfig.siteUrl}/sorotan-media/${article.slug}`,
      images: [article.cover.src],
    },
  };
}

export default async function MediaArticlePage({ params }: MediaArticlePageProps) {
  const { slug } = await params;
  const articles = getMediaArticles();
  const article = articles.find((item) => item.slug === slug);
  if (!article) notFound();

  return (
    <MediaArticleContent
      key={article.slug}
      article={article}
      others={articles.filter((item) => item.slug !== slug).slice(0, 2)}
    />
  );
}
