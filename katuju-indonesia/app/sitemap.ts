import type { MetadataRoute } from "next";
import { getMediaArticles } from "@/lib/media-articles";
import { products } from "@/data/products";
import { siteConfig } from "@/data/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/produk",
    "/tentang",
    "/sorotan-media",
    "/teknologi-mutu",
    "/b2b-ekspor",
    "/kontak",
    "/faq",
    "/privasi",
    "/syarat-ketentuan",
  ];

  const now = new Date();

  const pages: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${siteConfig.siteUrl}${route}`,
    lastModified: now,
    changeFrequency: route === "" || route === "/produk" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/produk" ? 0.9 : 0.7,
  }));

  const productPages: MetadataRoute.Sitemap = products.map((product) => ({
    url: `${siteConfig.siteUrl}/produk/${product.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const articlePages: MetadataRoute.Sitemap = getMediaArticles().map((article) => ({
    url: `${siteConfig.siteUrl}/sorotan-media/${article.slug}`,
    lastModified: now,
    changeFrequency: "yearly",
    priority: 0.6,
  }));

  return [...pages, ...productPages, ...articlePages];
}
