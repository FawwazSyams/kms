"use client";

import { useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Search, SlidersHorizontal, X } from "lucide-react";
import {
  filterCategories,
  products,
  type Product,
  type ProductBrand,
  type ProductFilterCategory,
} from "@/data/products";
import { useLanguage } from "@/contexts/LanguageContext";
import { ProductCard } from "@/components/ui/ProductCard";
import { ProductQuickModal } from "@/components/ui/ProductQuickModal";
import { cn } from "@/lib/utils";
import { PageHero } from "@/components/ui/PageHero";

const brandOptions: Array<"SEMUA" | ProductBrand> = [
  "SEMUA",
  "KATUJU",
  "BARANUSA",
  "MAMBUMI",
];

const PRODUCTS_PER_PAGE = 20;

/** Nomor halaman ringkas: 1 … 4 5 6 … 10 */
function getPageItems(current: number, total: number): Array<number | "gap"> {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const items: Array<number | "gap"> = [1];
  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);
  if (start > 2) items.push("gap");
  for (let i = start; i <= end; i++) items.push(i);
  if (end < total - 1) items.push("gap");
  items.push(total);
  return items;
}

export function CatalogClient() {
  const { locale, t } = useLanguage();
  const searchParams = useSearchParams();
  const initialBrandParam = searchParams.get("brand")?.toUpperCase();
  const validInitialBrand: "SEMUA" | ProductBrand =
    initialBrandParam === "KATUJU" ||
    initialBrandParam === "BARANUSA" ||
    initialBrandParam === "MAMBUMI"
      ? initialBrandParam
      : "SEMUA";

  const [activeCategory, setActiveCategory] =
    useState<ProductFilterCategory>("Semua");
  const [activeBrand, setActiveBrand] = useState<"SEMUA" | ProductBrand>(
    validInitialBrand
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((p) => {
      if (activeBrand !== "SEMUA" && p.brand !== activeBrand) return false;
      if (activeCategory !== "Semua" && p.category !== activeCategory)
        return false;
      if (q) {
        const hay = `${p.name} ${p.nameEn} ${p.brand} ${p.subCategoryId} ${p.subCategoryEn} ${p.shortDescId} ${p.shortDescEn}`.toLowerCase();
        return hay.includes(q);
      }
      return true;
    });
  }, [activeBrand, activeCategory, searchQuery]);

  // Halaman otomatis kembali ke 1 setiap kali filter/pencarian berubah
  const filterKey = `${activeBrand}|${activeCategory}|${searchQuery.trim().toLowerCase()}`;
  const [pageState, setPageState] = useState({ key: filterKey, page: 1 });
  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / PRODUCTS_PER_PAGE));
  const currentPage =
    pageState.key === filterKey ? Math.min(pageState.page, totalPages) : 1;
  const pageStart = (currentPage - 1) * PRODUCTS_PER_PAGE;
  const pagedProducts = filteredProducts.slice(pageStart, pageStart + PRODUCTS_PER_PAGE);
  const resultsRef = useRef<HTMLDivElement | null>(null);

  const goToPage = (page: number) => {
    const next = Math.min(Math.max(page, 1), totalPages);
    if (next === currentPage) return;
    setPageState({ key: filterKey, page: next });
    resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const resetFilters = () => {
    setActiveBrand("SEMUA");
    setActiveCategory("Semua");
    setSearchQuery("");
  };

  return (
    <>
      <PageHero
        eyebrow={t("Katalog Resmi · Showcase Only", "Official Catalog · Showcase Only")}
        title={t("Semua Produk KATUJU", "All KATUJU Products")}
        description={t(
              "Pilih varian lauk rendang retort, bumbu pasta, atau hampers. Tidak perlu checkout di website: setiap produk mengarahkan Anda ke Shopee atau WhatsApp admin.",
              "Browse retort rendang dishes, spice pastes, and gift hampers. No internal checkout required: every item redirects directly to Shopee or WhatsApp."
            )}
      />
      <div className="px-5 pb-16 sm:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Bar Pencarian & Filter Merek */}
        <div className="flex flex-col gap-4 rounded-[28px] border border-black/6 bg-surface p-4 shadow-[0_2px_8px_-2px_rgba(27,25,23,0.04)] sm:p-5">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            {/* Search Input */}
            <div className="relative flex-1 md:max-w-md">
              <Search
                className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-ink-secondary"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t(
                  "Cari rendang daging, vegan, kids, hampers...",
                  "Search beef, vegan, kids, hampers..."
                )}
                aria-label={t("Cari produk", "Search products")}
                className="min-h-11 w-full rounded-full border border-black/10 bg-canvas pr-10 pl-11 text-sm text-ink-primary placeholder:text-ink-secondary/75 focus:border-gold-900"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label={t("Hapus pencarian", "Clear search")}
                  className="absolute top-1/2 right-2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-ink-secondary hover:bg-surface-warm"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>

            {/* Filter Brand */}
            <div
              className="scroll-row scroll-row-fade -mx-4 flex items-center gap-1.5 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0"
              role="group"
              aria-label={t("Filter merek", "Filter by brand")}
            >
              <span className="mr-1 inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-ink-secondary">
                <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                {t("Merek:", "Brand:")}
              </span>
              {brandOptions.map((brand) => {
                const active = activeBrand === brand;
                return (
                  <button
                    key={brand}
                    type="button"
                    onClick={() => setActiveBrand(brand)}
                    aria-pressed={active}
                    className={cn(
                      "min-h-9 shrink-0 whitespace-nowrap rounded-full px-3.5 text-xs font-bold transition-colors",
                      active
                        ? "bg-spice-700 text-white"
                        : "bg-surface-warm text-gold-900 hover:bg-surface-sand"
                    )}
                  >
                    {brand === "SEMUA" ? t("Semua Merek", "All Brands") : brand}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Filter Kategori Chips */}
          <div
            className="scroll-row scroll-row-fade -mx-4 flex snap-x snap-mandatory gap-2 overflow-x-auto border-t border-black/6 px-4 pt-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0"
            role="tablist"
            aria-label={t("Filter kategori", "Filter by category")}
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
                    "relative min-h-10 shrink-0 snap-start scroll-ml-4 whitespace-nowrap rounded-full px-4 text-[0.8125rem] font-semibold transition-colors sm:scroll-ml-0",
                    active
                      ? "text-white"
                      : "border border-black/8 bg-surface-warm text-gold-900 hover:bg-surface-sand"
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="catalogPageFilterPill"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-full bg-gold-900"
                    />
                  )}
                  <span className="relative z-10">
                    {t(cat.labelId, cat.labelEn)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Status jumlah hasil */}
        <div
          ref={resultsRef}
          className="mt-6 flex scroll-mt-28 items-center justify-between gap-3 text-xs text-ink-secondary sm:text-sm"
        >
          <p className="tabular-nums">
            {t("Menampilkan", "Showing")}{" "}
            <strong className="text-gold-900">
              {filteredProducts.length > PRODUCTS_PER_PAGE
                ? `${pageStart + 1}–${pageStart + pagedProducts.length}`
                : filteredProducts.length}
            </strong>{" "}
            {t(`dari ${products.length} produk`, `of ${products.length} products`)}
            {activeBrand !== "SEMUA" ? ` · ${activeBrand}` : ""}
            {activeCategory !== "Semua" ? ` · ${activeCategory}` : ""}
          </p>
          {(activeBrand !== "SEMUA" ||
            activeCategory !== "Semua" ||
            searchQuery) && (
            <button
              type="button"
              onClick={resetFilters}
              className="font-semibold text-spice-700 underline underline-offset-4 hover:text-spice-600"
            >
              {t("Reset filter", "Reset filters")}
            </button>
          )}
        </div>

        {/* Grid Produk atau Empty State */}
        {filteredProducts.length > 0 ? (
          <div className="mt-5 grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-4">
            {pagedProducts.map((product) => (
              <ProductCard
                key={product.slug}
                product={product}
                onQuickView={setSelectedProduct}
                pageContext="catalog_page"
              />
            ))}
          </div>
        ) : null}

        {filteredProducts.length > 0 && totalPages > 1 && (
          <nav
            className="mt-8 flex flex-wrap items-center justify-center gap-1.5"
            aria-label={t("Navigasi halaman katalog", "Catalog pagination")}
          >
            <button
              type="button"
              onClick={() => goToPage(currentPage - 1)}
              disabled={currentPage === 1}
              aria-label={t("Halaman sebelumnya", "Previous page")}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/8 bg-surface-warm text-gold-900 transition-colors hover:bg-surface-sand disabled:pointer-events-none disabled:opacity-40"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>

            {getPageItems(currentPage, totalPages).map((item, idx) =>
              item === "gap" ? (
                <span
                  key={`gap-${idx}`}
                  className="inline-flex h-10 w-6 items-center justify-center text-sm text-ink-secondary"
                  aria-hidden="true"
                >
                  …
                </span>
              ) : (
                <button
                  key={item}
                  type="button"
                  onClick={() => goToPage(item)}
                  aria-current={item === currentPage ? "page" : undefined}
                  aria-label={t(`Halaman ${item}`, `Page ${item}`)}
                  className={cn(
                    "inline-flex h-10 min-w-10 items-center justify-center rounded-full px-3 text-sm font-bold tabular-nums transition-colors",
                    item === currentPage
                      ? "bg-gold-900 text-white"
                      : "border border-black/8 bg-surface-warm text-gold-900 hover:bg-surface-sand"
                  )}
                >
                  {item}
                </button>
              )
            )}

            <button
              type="button"
              onClick={() => goToPage(currentPage + 1)}
              disabled={currentPage === totalPages}
              aria-label={t("Halaman berikutnya", "Next page")}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/8 bg-surface-warm text-gold-900 transition-colors hover:bg-surface-sand disabled:pointer-events-none disabled:opacity-40"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </nav>
        )}

        {filteredProducts.length === 0 && (
          <div className="mt-8 rounded-[28px] border border-dashed border-black/15 bg-surface p-10 text-center">
            <h2 className="font-display text-2xl font-semibold text-gold-900">
              {activeBrand === "MAMBUMI"
                ? t(
                    "SKU MAMBUMI Sedang Dalam Konfirmasi",
                    "MAMBUMI SKUs Are Being Confirmed"
                  )
                : t(
                    "Tidak ada produk yang cocok dengan filter Anda",
                    "No products matched your filters"
                  )}
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-ink-secondary">
              {activeBrand === "MAMBUMI"
                ? t(
                    "Lini sambal Nusantara MAMBUMI sedang dalam tahap melengkapi daftar SKU ritel publik. Hubungi WhatsApp atau tim B2B kami untuk informasi terbaru.",
                    "The MAMBUMI Nusantara sambal line is finalizing its public retail SKU list. Contact our WhatsApp or B2B team for availability."
                  )
                : t(
                    "Coba ubah kata kunci pencarian atau tampilkan semua kategori produk.",
                    "Try adjusting your search query or viewing all product categories."
                  )}
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 inline-flex min-h-11 items-center justify-center rounded-full bg-gold-900 px-6 text-sm font-semibold text-white hover:bg-gold-700"
            >
              {t("Tampilkan Semua Produk", "Show All Products")}
            </button>
          </div>
        )}

        {/* Catatan konfirmasi data KKI */}
        <div className="mt-10 rounded-3xl border border-black/6 bg-surface-warm p-5 text-xs leading-relaxed text-ink-secondary sm:text-[0.8125rem]">
          <p className="font-bold text-gold-900">
            {t("Catatan Data Katalog Awal (KKI 2026)", "Initial Catalog Note (KKI 2026)")}
          </p>
          <p className="mt-1">
            {locale === "en"
              ? "Reference pricing reflects the curated Karya Kreatif Indonesia (KKI 2026) catalog. Net weight, final packaging photos, direct Shopee product URLs, and Pasta Rendang retail branding (BARANUSA) will be finalized prior to launch."
              : "Harga referensi bersumber dari katalog resmi Karya Kreatif Indonesia (KKI 2026). Detail gramasi, foto studio produk asli, tautan langsung per SKU Shopee, serta konfirmasi merek ritel Pasta Rendang (BARANUSA) dan SKU MAMBUMI dilengkapi sebelum peluncuran final."}
          </p>
        </div>
      </div>

      <ProductQuickModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
    </>
  );
}
