"use client";

import Image from "next/image";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  Clock,
  Flame,
  Package,
  ShieldCheck,
  Utensils,
} from "lucide-react";
import type { Product } from "@/data/products";
import { useLanguage } from "@/contexts/LanguageContext";
import { EditorialProductMedia } from "@/components/ui/EditorialMedia";
import { MarketplaceLinks } from "@/components/ui/MarketplaceLinks";
import { ProductCard } from "@/components/ui/ProductCard";
import { formatPriceLabel } from "@/lib/utils";
import { siteConfig } from "@/data/site-config";

interface ProductDetailClientProps {
  product: Product;
  related: Product[];
}

export function ProductDetailClient({
  product,
  related,
}: ProductDetailClientProps) {
  const { locale, t } = useLanguage();
  const displayName = locale === "en" ? product.nameEn : product.name;
  const ingredients = locale === "en" ? product.ingredientsEn : product.ingredientsId;

  return (
    <div className="relative isolate px-5 pt-28 pb-16 sm:px-8 sm:pt-32">
      {/* Header latar: gambar hero + gradasi bawah */}
      {siteConfig.media.heroImageSrc && (
        <div className="absolute inset-x-0 top-0 -z-10 h-[420px] overflow-hidden bg-gold-950 sm:h-[460px]" aria-hidden="true">
          <Image
            src={siteConfig.media.heroImageSrc}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/50 to-black/25" />
          <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-b from-transparent via-canvas/60 to-canvas" />
        </div>
      )}
      <div className="mx-auto max-w-6xl">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="on-dark mb-6 flex flex-wrap items-center gap-2 text-xs font-medium text-white/75"
        >
          <Link
            href="/produk"
            className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-gold-400"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t("Kembali ke Katalog", "Back to Catalog")}</span>
          </Link>
          <span>/</span>
          <span>{product.brand}</span>
          <span>/</span>
          <span className="text-white">{displayName}</span>
        </nav>

        {/* Grid Utama Detail Produk */}
        <div className="grid grid-cols-1 gap-8 rounded-[32px] border border-black/6 bg-surface p-5 shadow-[0_2px_8px_-2px_rgba(27,25,23,0.04)] sm:p-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <EditorialProductMedia
              product={product}
              aspectClass="aspect-[4/5]"
              priority
            />
          </div>

          <div className="flex flex-col lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-surface-warm px-3 py-1 text-eyebrow text-gold-600">
                {product.brand}
              </span>
              <span className="rounded-full border border-black/8 px-3 py-1 text-xs font-semibold text-ink-secondary">
                {locale === "en" ? product.subCategoryEn : product.subCategoryId}
              </span>
              {product.badges.map((badge) => (
                <span
                  key={badge}
                  className="rounded-full bg-spice-700 px-3 py-1 text-xs font-semibold text-white"
                >
                  {badge}
                </span>
              ))}
            </div>

            {product.brandNote && (
              <p className="mt-2.5 text-xs italic text-ink-secondary">
                *{product.brandNote}
              </p>
            )}

            <h1 className="mt-3 font-display text-3xl font-bold leading-tight text-gold-900 sm:text-4xl">
              {displayName}
            </h1>

            <p className="mt-3 tabular-nums text-3xl font-bold text-spice-700">
              {formatPriceLabel(product.price, locale)}
            </p>
            <p className="mt-1 text-xs text-ink-secondary">
              {product.price === null
                ? t(
                    "Harga & ketersediaan dikonfirmasi langsung oleh admin via WhatsApp atau marketplace.",
                    "Pricing & availability are confirmed directly by our admin via WhatsApp or marketplace."
                  )
                : t(
                    "Harga referensi katalog KKI 2026 (harga akhir mengikuti kanal marketplace).",
                    "Reference price from KKI 2026 catalog (final pricing follows marketplace channel)."
                  )}
            </p>

            <p className="mt-5 text-[0.9375rem] leading-[1.7] text-ink-primary">
              {locale === "en" ? product.descriptionEn : product.descriptionId}
            </p>

            {/* Quick specs */}
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="rounded-2xl bg-surface-warm p-3.5">
                <p className="flex items-center gap-1.5 text-xs font-bold text-gold-900">
                  <Clock className="h-3.5 w-3.5 text-gold-600" aria-hidden="true" />
                  <span>{t("Umur Simpan", "Shelf Life")}</span>
                </p>
                <p className="mt-1 text-xs text-ink-secondary">
                  {locale === "en" ? product.shelfLifeEn : product.shelfLifeId}
                </p>
              </div>
              <div className="rounded-2xl bg-surface-warm p-3.5">
                <p className="flex items-center gap-1.5 text-xs font-bold text-gold-900">
                  <Package className="h-3.5 w-3.5 text-spice-700" aria-hidden="true" />
                  <span>{t("Berat / Isi", "Weight / Pack")}</span>
                </p>
                <p className="mt-1 text-xs text-ink-secondary">
                  {product.weightLabel}
                </p>
              </div>
              <div className="rounded-2xl bg-surface-warm p-3.5">
                <p className="flex items-center gap-1.5 text-xs font-bold text-gold-900">
                  <Flame className="h-3.5 w-3.5 text-spice-700" aria-hidden="true" />
                  <span>{t("Level Rempah", "Spice Level")}</span>
                </p>
                <p className="mt-1 text-xs text-ink-secondary">
                  {product.spiceLevel === 0
                    ? t("Lembut (Ramah Anak)", "Mild (Kid-Friendly)")
                    : `${product.spiceLevel} / 3`}
                </p>
              </div>
            </div>

            {/* Blok CTA Pembelian Multi-Kanal (PRD Sec. 6) */}
            <div className="mt-7 rounded-3xl border border-black/8 bg-canvas p-5">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.1em] text-gold-900">
                {t("Pilih Kanal Pembelian Resmi", "Choose Official Purchase Channel")}
              </p>
              <MarketplaceLinks
                product={product}
                layout="full"
                pageContext={`product_detail:${product.slug}`}
              />
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-ink-secondary">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-wa-600" aria-hidden="true" />
                Halal · BPOM · SNI · HACCP · ISO 22000
              </span>
            </div>
          </div>
        </div>

        {/* Komposisi, Penyajian & Alergen */}
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
          <div className="rounded-3xl border border-black/6 bg-surface p-6">
            <h2 className="flex items-center gap-2 font-display text-xl font-semibold text-gold-900">
              <Package className="h-5 w-5 text-gold-600" aria-hidden="true" />
              <span>{t("Komposisi Utama", "Key Ingredients")}</span>
            </h2>
            <ul className="mt-3.5 flex flex-col gap-2 text-sm text-ink-secondary">
              {ingredients.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-spice-700"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-black/6 bg-surface p-6">
            <h2 className="flex items-center gap-2 font-display text-xl font-semibold text-gold-900">
              <Utensils className="h-5 w-5 text-spice-700" aria-hidden="true" />
              <span>{t("Cara Penyajian", "Serving Instructions")}</span>
            </h2>
            <p className="mt-3.5 text-sm leading-relaxed text-ink-secondary">
              {locale === "en" ? product.servingEn : product.servingId}
            </p>
          </div>

          <div className="rounded-3xl border border-black/6 bg-surface p-6">
            <h2 className="flex items-center gap-2 font-display text-xl font-semibold text-gold-900">
              <AlertCircle className="h-5 w-5 text-gold-900" aria-hidden="true" />
              <span>{t("Informasi Alergen", "Allergen Information")}</span>
            </h2>
            <p className="mt-3.5 text-sm leading-relaxed text-ink-secondary">
              {locale === "en" ? product.allergensEn : product.allergensId}
            </p>
          </div>
        </div>

        {/* Produk Terkait */}
        <section className="mt-14">
          <div className="mb-6 flex items-end justify-between gap-4">
            <h2 className="text-section text-gold-900">
              {t("Varian Lainnya", "More to Explore")}
            </h2>
            <Link
              href="/produk"
              className="text-sm font-semibold text-spice-700 underline underline-offset-4 hover:text-spice-600"
            >
              {t("Lihat semua", "View all")}
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-4">
            {related.map((item) => (
              <ProductCard
                key={item.slug}
                product={item}
                pageContext={`related:${product.slug}`}
              />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
