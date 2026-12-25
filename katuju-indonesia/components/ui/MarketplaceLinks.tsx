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


  const waUrl = buildWhatsAppUrl(siteConfig.whatsappNumber, product.whatsappMessage);

  const handleShopeeClick = () => {
    trackEvent("click_shopee_product", {
      slug: product.slug,
      brand: product.brand,
      channel: "shopee",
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
