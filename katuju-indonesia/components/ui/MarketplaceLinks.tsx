"use client";

import { ExternalLink, ShoppingBag } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import type { Product } from "@/data/products";
import { siteConfig } from "@/data/site-config";
import { useLanguage } from "@/contexts/LanguageContext";
import { buildWhatsAppUrl, isExternalHttpUrl, cn } from "@/lib/utils";
import { trackEvent } from "@/lib/analytics";
import { getPillClassName } from "@/components/ui/PillButton";

interface MarketplaceLinksProps {
  product: Product;
  layout?: "compact" | "full";
  pageContext?: string;
  className?: string;
}

export function MarketplaceLinks({
  product,
  layout = "compact",
  pageContext = "catalog",
  className,
}: MarketplaceLinksProps) {
  const { t } = useLanguage();

  const shopeeLink = isExternalHttpUrl(product.shopeeUrl)
    ? product.shopeeUrl
    : isExternalHttpUrl(siteConfig.marketplaces.shopeeStoreUrl)
      ? siteConfig.marketplaces.shopeeStoreUrl
      : "";

  const tokopediaLink = isExternalHttpUrl(product.fallbackLinks.tokopediaUrl)
    ? product.fallbackLinks.tokopediaUrl
    : isExternalHttpUrl(siteConfig.marketplaces.tokopediaStoreUrl)
      ? siteConfig.marketplaces.tokopediaStoreUrl
      : "";

  const tiktokLink = isExternalHttpUrl(product.fallbackLinks.tiktokShopUrl)
    ? product.fallbackLinks.tiktokShopUrl
    : isExternalHttpUrl(siteConfig.marketplaces.tiktokShopStoreUrl)
      ? siteConfig.marketplaces.tiktokShopStoreUrl
      : "";

  const waUrl = buildWhatsAppUrl(siteConfig.whatsappNumber, product.whatsappMessage);

  const handleShopeeClick = () => {
    trackEvent("click_shopee_product", {
      slug: product.slug,
      brand: product.brand,
      channel: "shopee",
      page: pageContext,
    });
  };

  const handleFallbackClick = (channel: "tokopedia" | "tiktok_shop") => {
    trackEvent("click_fallback_marketplace", {
      slug: product.slug,
      brand: product.brand,
      channel,
      page: pageContext,
    });
  };

  const handleWaClick = () => {
    trackEvent("click_whatsapp_cta", {
      slug: product.slug,
      brand: product.brand,
      channel: "whatsapp",
      page: pageContext,
    });
  };

  if (layout === "full") {
    return (
      <div className={cn("flex flex-col gap-3", className)}>
        {shopeeLink ? (
          <a
            href={shopeeLink}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleShopeeClick}
            className={getPillClassName("spice", "lg", "w-full justify-center")}
          >
            <ShoppingBag className="h-4 w-4 text-[#FFD9CF]" aria-hidden="true" />
            <span>{t("Beli di Shopee", "Buy on Shopee")}</span>
            <ExternalLink className="h-4 w-4 opacity-85" aria-hidden="true" />
          </a>
        ) : (
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleWaClick}
            className={getPillClassName("spice", "lg", "w-full justify-center")}
          >
            <ShoppingBag className="h-4 w-4 text-[#FFD9CF]" aria-hidden="true" />
            <span>
              {t(
                "Pesan via WhatsApp (Link Shopee Segera Hadir)",
                "Order on WhatsApp (Shopee Link Coming Soon)"
              )}
            </span>
          </a>
        )}

        <div className="flex flex-wrap gap-2.5">
          {tokopediaLink ? (
            <a
              href={tokopediaLink}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => handleFallbackClick("tokopedia")}
              className={getPillClassName("warm", "md", "flex-1 min-w-[140px]")}
            >
              <span>Tokopedia</span>
              <ExternalLink className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
            </a>
          ) : (
            <span
              className="inline-flex min-h-11 flex-1 min-w-[140px] items-center justify-center rounded-full border border-dashed border-black/15 bg-surface-warm/60 px-4 text-xs font-medium text-ink-secondary"
              title={t("Menunggu tautan resmi toko Tokopedia", "Awaiting official Tokopedia link")}
            >
              Tokopedia · {t("Segera", "Soon")}
            </span>
          )}

          {tiktokLink ? (
            <a
              href={tiktokLink}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => handleFallbackClick("tiktok_shop")}
              className={getPillClassName("warm", "md", "flex-1 min-w-[140px]")}
            >
              <span>TikTok Shop</span>
              <ExternalLink className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
            </a>
          ) : (
            <span
              className="inline-flex min-h-11 flex-1 min-w-[140px] items-center justify-center rounded-full border border-dashed border-black/15 bg-surface-warm/60 px-4 text-xs font-medium text-ink-secondary"
              title={t("Menunggu tautan resmi TikTok Shop", "Awaiting official TikTok Shop link")}
            >
              TikTok Shop · {t("Segera", "Soon")}
            </span>
          )}
        </div>

        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleWaClick}
          className={getPillClassName("wa", "lg", "w-full justify-center")}
        >
          <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
          <span>
            {t("Tanya / Pesan via WhatsApp", "Ask / Order via WhatsApp")}
          </span>
        </a>
      </div>
    );
  }

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      {shopeeLink ? (
        <a
          href={shopeeLink}
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleShopeeClick}
          className={getPillClassName("spice", "sm", "w-full min-h-10 text-xs sm:text-[0.8125rem]")}
        >
          <ShoppingBag className="h-3.5 w-3.5 text-[#FFD9CF]" aria-hidden="true" />
          <span>{t("Beli di Shopee", "Buy on Shopee")}</span>
          <ExternalLink className="h-3 w-3 opacity-85" aria-hidden="true" />
        </a>
      ) : (
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleWaClick}
          className={getPillClassName("spice", "sm", "w-full min-h-10 text-xs sm:text-[0.8125rem]")}
        >
          <ShoppingBag className="h-3.5 w-3.5 text-[#FFD9CF]" aria-hidden="true" />
          <span>{t("Beli di Shopee / WA", "Shopee / WhatsApp")}</span>
        </a>
      )}
    </div>
  );
}
