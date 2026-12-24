import { Suspense } from "react";
import type { Metadata } from "next";
import { CatalogClient } from "@/components/catalog/CatalogClient";
import { products } from "@/data/products";

export const metadata: Metadata = {
  title: "Katalog Produk",
  description:
    `Jelajahi ${products.length} varian rendang siap saji, nasi siap saji, paket duo, seri vegan, seri anak, bumbu pasta retort, dan hampers KATUJU Indonesia. Pesan langsung melalui Shopee, Tokopedia, TikTok Shop, atau WhatsApp.`,
};

function CatalogLoadingFallback() {
  return (
    <div className="px-5 pt-28 pb-16 sm:px-8 sm:pt-32">
      <div className="mx-auto max-w-6xl">
        <div className="h-5 w-48 animate-pulse rounded-full bg-surface-warm" />
        <div className="mt-4 h-12 w-80 max-w-full animate-pulse rounded-2xl bg-surface-warm" />
        <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, idx) => (
            <div
              key={idx}
              className="aspect-[3/5] animate-pulse rounded-3xl bg-surface-warm"
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function ProdukPage() {
  return (
    <Suspense fallback={<CatalogLoadingFallback />}>
      <CatalogClient />
    </Suspense>
  );
}
