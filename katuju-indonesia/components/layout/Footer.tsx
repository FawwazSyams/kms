"use client";

import Link from "next/link";
import { Mail, MapPin, ShoppingBag } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { InstagramIcon } from "@/components/ui/SocialIcons";
import { KatujuLogo } from "@/components/ui/KatujuLogo";
import { useLanguage } from "@/contexts/LanguageContext";
import { siteConfig } from "@/data/site-config";
import { buildWhatsAppUrl, isExternalHttpUrl } from "@/lib/utils";
import { trackEvent } from "@/lib/analytics";

export function Footer() {
  const { t } = useLanguage();

  const waUrl = buildWhatsAppUrl(
    siteConfig.whatsappNumber,
    t(
      "Halo KATUJU Indonesia, saya menghubungi melalui website resmi.",
      "Hello KATUJU Indonesia, I am reaching out from the official website."
    )
  );

  const shopeeUrl = isExternalHttpUrl(siteConfig.marketplaces.shopeeStoreUrl)
    ? siteConfig.marketplaces.shopeeStoreUrl
    : "";
  const tokopediaUrl = isExternalHttpUrl(siteConfig.marketplaces.tokopediaStoreUrl)
    ? siteConfig.marketplaces.tokopediaStoreUrl
    : "";
  const tiktokUrl = isExternalHttpUrl(siteConfig.marketplaces.tiktokShopStoreUrl)
    ? siteConfig.marketplaces.tiktokShopStoreUrl
    : "";

  return (
    <footer className="on-dark mt-20 rounded-t-[32px] bg-gold-500 text-white/85">
      <div className="mx-auto max-w-6xl px-5 pt-14 pb-10 sm:px-8 lg:pt-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Kolom Brand & Alamat */}
          <div className="md:col-span-5">
            <div className="flex flex-row items-center gap-2">
              <img src="images/logos/logo-only-white.png" alt="Logo Katuju Indonesia" width={40} height={40} />
              <img src="images/logos/logo-text-white.png" alt="Logo Text Katuju Indonesia" width={160} height={160} />
            </div>
            <p className="mt-4 font-display text-xl font-semibold text-gold-400">
              &ldquo;{siteConfig.tagline}&rdquo;
            </p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-justify text-white/75">
              {t(
                "Produsen lauk rendang retort, bumbu pasta, dan sambal Nusantara dari Padang. Berdiri sejak 2017 di bawah naungan CV Kuliner Makmur Sejahtera.",
                "Padang-based producer of retort rendang dishes, spice pastes, and Nusantara sambal. Established in 2017 under CV Kuliner Makmur Sejahtera."
              )}
            </p>

            <div className="mt-6 flex flex-col gap-3 text-sm text-white/80">
              <a
                href={siteConfig.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-start gap-2.5 transition-colors hover:text-gold-400"
              >
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" aria-hidden="true" />
                <span>{siteConfig.address}</span>
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                className="inline-flex items-center gap-2.5 transition-colors hover:text-gold-400"
              >
                <Mail className="h-4 w-4 shrink-0 text-gold-400" aria-hidden="true" />
                <span>{siteConfig.email}</span>
              </a>
              <a
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 transition-colors hover:text-gold-400"
              >
                <InstagramIcon className="h-4 w-4 shrink-0 text-gold-400" />
                <span>{siteConfig.instagramHandle}</span>
              </a>
            </div>
          </div>

          {/* Navigasi Cepat */}
          <div className="md:col-span-3">
            <h2 className="text-eyebrow text-gold-400">
              {t("Navigasi", "Explore")}
            </h2>
            <ul className="mt-4 flex flex-col gap-2.5 text-sm">
              <li>
                <Link href="/produk" className="text-white/80 transition-colors hover:text-white">
                  {t("Katalog Produk", "Product Catalog")}
                </Link>
              </li>
              <li>
                <Link href="/tentang" className="text-white/80 transition-colors hover:text-white">
                  {t("Tentang Kami", "About Us")}
                </Link>
              </li>
              <li>
                <Link href="/teknologi-mutu" className="text-white/80 transition-colors hover:text-white">
                  {t("Teknologi & Mutu", "Technology & Quality")}
                </Link>
              </li>
              <li>
                <Link href="/b2b-ekspor" className="text-white/80 transition-colors hover:text-white">
                  {t("B2B, Makloon & Ekspor", "B2B, OEM & Export")}
                </Link>
              </li>
              <li>
                <Link href="/kontak" className="text-white/80 transition-colors hover:text-white">
                  {t("Kontak & Peta", "Contact & Map")}
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-white/80 transition-colors hover:text-white">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Kanal Pembelian & B2B */}
          <div className="md:col-span-4">
            <h2 className="text-eyebrow text-gold-400">
              {t("Kanal Pembelian Resmi", "Official Channels")}
            </h2>
            <p className="mt-3 text-sm text-white/75">
              {t(
                "Website ini berfokus sebagai katalog. Seluruh transaksi ritel diarahkan ke Shopee, kanal cadangan marketplace, atau WhatsApp admin.",
                "This site is a showcase catalog. Retail orders redirect to Shopee, backup marketplaces, or WhatsApp."
              )}
            </p>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {shopeeUrl ? (
                <a
                  href={shopeeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent("click_shopee_product", {
                      channel: "shopee",
                      page: "footer",
                    })
                  }
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-spice-700 px-4 text-xs font-semibold text-white transition-colors hover:bg-spice-600"
                >
                  <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Shopee</span>
                </a>
              ) : (
                <Link
                  href="/produk"
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-white/10 px-4 text-xs font-semibold text-white/90 hover:bg-white/15"
                >
                  <ShoppingBag className="h-3.5 w-3.5 text-gold-400" aria-hidden="true" />
                  <span>Shopee · {t("Lihat Katalog", "Catalog")}</span>
                </Link>
              )}

              {tokopediaUrl ? (
                <a
                  href={tokopediaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center rounded-full border border-white/20 px-4 text-xs font-semibold text-white/90 hover:bg-white/10"
                >
                  Tokopedia
                </a>
              ) : (
                <span className="inline-flex min-h-10 items-center rounded-full border border-dashed border-white/20 px-4 text-xs text-white/60">
                  Tokopedia
                </span>
              )}

              {tiktokUrl ? (
                <a
                  href={tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center rounded-full border border-white/20 px-4 text-xs font-semibold text-white/90 hover:bg-white/10"
                >
                  TikTok Shop
                </a>
              ) : (
                <span className="inline-flex min-h-10 items-center rounded-full border border-dashed border-white/20 px-4 text-xs text-white/60">
                  TikTok Shop
                </span>
              )}

              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("click_whatsapp_cta", {
                    channel: "whatsapp",
                    page: "footer",
                  })
                }
                className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-wa-600 px-4 text-xs font-semibold text-white transition-colors hover:bg-wa-700"
              >
                <FaWhatsapp className="h-3.5 w-3.5" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-white/65 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {siteConfig.entityName} ({siteConfig.siteName}).{" "}
            {t("Hak cipta dilindungi.", "All rights reserved.")}
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/privasi" className="transition-colors hover:text-white">
              {t("Kebijakan Privasi", "Privacy Policy")}
            </Link>
            <Link href="/syarat-ketentuan" className="transition-colors hover:text-white">
              {t("Syarat & Ketentuan", "Terms of Service")}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
