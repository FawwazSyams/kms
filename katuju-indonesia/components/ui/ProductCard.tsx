"use client";

import Link from "next/link";
import { MessageCircle } from "lucide-react";
import type { Product, ProductBadgeType } from "@/data/products";
import { siteConfig } from "@/data/site-config";
import { useLanguage } from "@/contexts/LanguageContext";
import { EditorialProductMedia } from "@/components/ui/EditorialMedia";
import { MarketplaceLinks } from "@/components/ui/MarketplaceLinks";
import { buildWhatsAppUrl, cn, formatPriceLabel, isExternalHttpUrl } from "@/lib/utils";
import { trackEvent } from "@/lib/analytics";

interface ProductCardProps {
  product: Product;
  onQuickView?: (product: Product) => void;
  pageContext?: string;
}

const badgeStyles: Record<ProductBadgeType, string> = {
  "Best Seller": "bg-spice-700 text-white",
  Vegan: "bg-wa-600 text-white",
  Kids: "bg-navy-900 text-gold-400",
  Hampers: "bg-navy-900 text-white",
  Bumbu: "bg-navy-700 text-white",
};

export function ProductCard({
  product,
  onQuickView,
  pageContext = "catalog",
}: ProductCardProps) {
  const { locale, t } = useLanguage();
  const displayName = locale === "en" ? product.nameEn : product.name;
  const subCategory = locale === "en" ? product.subCategoryEn : product.subCategoryId;
  const waUrl = buildWhatsAppUrl(siteConfig.whatsappNumber, product.whatsappMessage);

  const hasFallbackLink =
    isExternalHttpUrl(product.fallbackLinks.tokopediaUrl) ||
    isExternalHttpUrl(product.fallbackLinks.tiktokShopUrl) ||
    isExternalHttpUrl(siteConfig.marketplaces.tokopediaStoreUrl) ||
    isExternalHttpUrl(siteConfig.marketplaces.tiktokShopStoreUrl);

  return (
    <article className="katuju-card group flex h-full flex-col rounded-3xl p-3 sm:p-3.5">
      {/* Frame Media + Maks. 2 Badge */}
      <div className="relative">
        <Link
          href={`/produk/${product.slug}`}
          className="block rounded-[18px] focus-visible:outline-2 focus-visible:outline-offset-2"
          aria-label={displayName}
        >
          <EditorialProductMedia product={product} aspectClass="aspect-[4/5]" />
        </Link>

        {product.badges.length > 0 && (
          <div className="pointer-events-none absolute top-2.5 left-2.5 z-20 flex flex-wrap gap-1.5">
            {product.badges.slice(0, 2).map((badge) => (
              <span
                key={badge}
                className={cn(
                  "rounded-full px-2.5 py-1 text-[0.65rem] font-bold tracking-wide shadow-xs",
                  badgeStyles[badge]
                )}
              >
                {badge}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Konten Bawah */}
      <div className="mt-3.5 flex flex-1 flex-col">
        <div className="flex items-center justify-between gap-2 text-[0.6875rem] font-semibold uppercase tracking-[0.06em] text-ink-secondary">
          <span className="text-gold-600">{product.brand}</span>
          <span className="truncate">{subCategory}</span>
        </div>

        <Link href={`/produk/${product.slug}`} className="mt-1.5">
          <h3 className="line-clamp-2 text-[1rem] sm:text-[1.0625rem] font-bold leading-[1.28] tracking-[-0.01em] text-navy-900 transition-colors group-hover:text-spice-700">
            {displayName}
          </h3>
        </Link>

        <p className="mt-2 tabular-nums text-[1.05rem] sm:text-[1.125rem] font-bold text-navy-900">
          {formatPriceLabel(product.price, locale)}
        </p>

        {/* Spacer agar semua tombol sejajar di bawah kartu */}
        <div className="mt-auto pt-3.5 flex flex-col gap-2">
          <MarketplaceLinks
            product={product}
            layout="compact"
            pageContext={pageContext}
          />

          <div className="flex items-center gap-1.5">
            {onQuickView ? (
              <button
                type="button"
                onClick={() => onQuickView(product)}
                className="inline-flex min-h-9 flex-1 items-center justify-center rounded-full border border-black/8 bg-surface-warm px-3 text-[0.75rem] font-semibold text-navy-900 transition-colors hover:bg-surface-sand"
              >
                {t("Lihat Detail", "Quick View")}
              </button>
            ) : (
              <Link
                href={`/produk/${product.slug}`}
                className="inline-flex min-h-9 flex-1 items-center justify-center rounded-full border border-black/8 bg-surface-warm px-3 text-[0.75rem] font-semibold text-navy-900 transition-colors hover:bg-surface-sand"
              >
                {t("Lihat Detail", "View Details")}
              </Link>
            )}

            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent("click_whatsapp_cta", {
                  slug: product.slug,
                  brand: product.brand,
                  channel: "whatsapp",
                  page: pageContext,
                })
              }
              aria-label={t(
                `Tanya ${displayName} via WhatsApp`,
                `Ask about ${displayName} via WhatsApp`
              )}
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-wa-600 text-white transition-colors hover:bg-wa-700"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          {hasFallbackLink && (
            <p className="text-center text-[0.6875rem] text-ink-secondary">
              {t("Juga tersedia di Tokopedia / TikTok Shop", "Also on Tokopedia / TikTok Shop")}
            </p>
          )}
        </div>
      </div>
    </article>
  );
}
