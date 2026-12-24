import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProductBySlug, getRelatedProducts, products } from "@/data/products";
import { siteConfig } from "@/data/site-config";
import { ProductDetailClient } from "@/components/catalog/ProductDetailClient";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return { title: "Produk Tidak Ditemukan" };
  }

  return {
    title: product.name,
    description: product.shortDescId,
    openGraph: {
      title: `${product.name} | ${siteConfig.siteName}`,
      description: product.descriptionId,
      url: `${siteConfig.siteUrl}/produk/${product.slug}`,
    },
  };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const related = getRelatedProducts(slug, 4);

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.descriptionId,
    brand: {
      "@type": "Brand",
      name: product.brand,
    },
    category: product.subCategoryId,
    offers: {
      "@type": "Offer",
      url: product.shopeeUrl || `${siteConfig.siteUrl}/produk/${product.slug}`,
      priceCurrency: "IDR",
      ...(product.price !== null && { price: product.price }),
      availability: product.inStock
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
      seller: {
        "@type": "Organization",
        name: siteConfig.entityName,
      },
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(productJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <ProductDetailClient product={product} related={related} />
    </>
  );
}
