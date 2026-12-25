"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import {
  filterCategories,
  products,
  type Product,
  type ProductFilterCategory,
} from "@/data/products";
import { useLanguage } from "@/contexts/LanguageContext";
import { ProductCard } from "@/components/ui/ProductCard";
import { ProductQuickModal } from "@/components/ui/ProductQuickModal";
import { cn } from "@/lib/utils";

export function CatalogShowcase() {
  const { t } = useLanguage();
  const [activeCategory, setActiveCategory] =
    useState<ProductFilterCategory>("Semua");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const visibleProducts = useMemo(() => {
    const filtered =
      activeCategory === "Semua"
        ? products.filter((p) => p.featured)
        : products.filter((p) => p.category === activeCategory);
    return filtered.slice(0, 8);
  }, [activeCategory]);

  return (
    <section
      id="katalog-pilihan"
      className="scroll-mt-24 px-5 py-12 sm:px-8 lg:py-16"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-eyebrow text-gold-600">
              {t("Katalog Pilihan", "Featured Catalog")}
            </p>
            <h2 className="text-section mt-2 text-gold-900">
              {t("Pilih Varian Favorit Anda", "Choose Your Favorite Rendang")}
            </h2>
          </div>

          <Link
            href="/produk"
            className="inline-flex min-h-10 items-center gap-1.5 self-start rounded-full border border-gold-900/15 bg-surface px-4 text-sm font-semibold text-gold-900 transition-colors hover:bg-surface-warm sm:self-auto"
          >
            <span>
              {t(`Lihat Semua (${products.length} SKU)`, `View All (${products.length} SKUs)`)}
            </span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Filter Pill Chips */}
        <div
          className="scroll-row scroll-row-fade -mx-5 mt-6 flex snap-x snap-mandatory gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0"
          role="tablist"
          aria-label={t("Filter kategori produk", "Filter product categories")}
        >
          {filterCategories.map((cat) => {
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={(e) => {
                  setActiveCategory(cat.id);
                  e.currentTarget.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
                }}
                className={cn(
                  "relative min-h-10 shrink-0 snap-start scroll-ml-5 whitespace-nowrap rounded-full px-4 text-[0.8125rem] font-semibold transition-colors sm:scroll-ml-0",
                  active
                    ? "text-white"
                    : "border border-black/8 bg-surface-warm text-gold-900 hover:bg-surface-sand"
                )}
              >
                {active && (
                  <motion.span
                    layoutId="homeCatalogFilterPill"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    className="absolute inset-0 -z-0 rounded-full bg-gold-900"
                  />
                )}
                <span className="relative z-10">
                  {t(cat.labelId, cat.labelEn)}
                </span>
              </button>
            );
          })}
        </div>

        {/* Grid 4 Kolom Desktop / 2 Kolom Mobile */}
        <div className="mt-7 grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-4">
          {visibleProducts.map((product) => (
            <ProductCard
              key={product.slug}
              product={product}
              onQuickView={setSelectedProduct}
              pageContext="home_showcase"
            />
          ))}
        </div>

        <p className="mt-5 text-xs text-ink-secondary">
          {t(
            "*Harga referensi KKI 2026. Pembelian ritel diarahkan langsung ke Shopee atau WhatsApp admin.",
            "*Reference prices from KKI 2026. Retail orders redirect directly to Shopee or WhatsApp."
          )}
        </p>
      </div>

      <ProductQuickModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </section>
  );
}
