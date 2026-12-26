"use client";

import Link from "next/link";
import type { ComponentType } from "react";
import { Mail, MapPin } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { SiShopee } from "react-icons/si";
import { InstagramIcon } from "@/components/ui/SocialIcons";
import { useLanguage } from "@/contexts/LanguageContext";
import { siteConfig } from "@/data/site-config";
import { buildWhatsAppUrl, cn, isExternalHttpUrl } from "@/lib/utils";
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

  // Kanal resmi: ikon saja dengan warna brand masing-masing
  const channels: Array<{
    id: string;
    label: string;
    href: string;
    internal?: boolean;
    icon: ComponentType<{ className?: string }>;
    bgClass: string;
    onClick?: () => void;
  }> = [
      {
        id: "shopee",
        label: shopeeUrl ? "Shopee" : t("Shopee · Lihat Katalog", "Shopee · View Catalog"),
        href: shopeeUrl || "/produk",
        internal: !shopeeUrl,
        icon: SiShopee,
        bgClass: "bg-[#EE4D2D]",
        onClick: () =>
          trackEvent("click_shopee_product", { channel: "shopee", page: "footer" }),
      },
      {
        id: "whatsapp",
        label: "WhatsApp",
        href: waUrl,
        icon: FaWhatsapp,
        bgClass: "bg-[#25D366]",
        onClick: () =>
          trackEvent("click_whatsapp_cta", { channel: "whatsapp", page: "footer" }),
      },
    ];

  return (
    <footer className="on-dark relative mt-20 overflow-hidden rounded-t-[32px] bg-gradient-to-br from-[#2a1d06] via-[#4a3410] to-[#7a5418] text-white/85">
      {/* Garis emas atas & kilau radial */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#8a621c] via-[#f3d58c] to-[#8a621c]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-32 right-[-10%] h-[420px] w-[420px] rounded-full bg-[#d4af6a]/25 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-[-30%] left-[-10%] h-[360px] w-[360px] rounded-full bg-[#b88a3b]/20 blur-3xl"
        aria-hidden="true"
      />
      <div className="minang-pattern-dark pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="relative mx-auto max-w-6xl px-5 pt-14 pb-10 sm:px-8 lg:pt-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Kolom Brand & Alamat */}
          <div className="md:col-span-5">
            <div className="flex flex-row items-center gap-2">
              <img src="/images/logos/logo-only-white.png" alt="Logo Katuju Indonesia" width={40} height={40} />
              <img src="/images/logos/logo-text-white.png" alt="Logo Text Katuju Indonesia" width={160} height={160} />
            </div>
            <p className="mt-4 bg-gradient-to-r from-[#f3d58c] via-[#d4af6a] to-[#f7e3ae] bg-clip-text font-display text-xl font-semibold text-transparent">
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
            <h2 className="text-eyebrow text-[#f3d58c]">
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
                <Link href="/sorotan-media" className="text-white/80 transition-colors hover:text-white">
                  {t("Sorotan Media", "Media Spotlights")}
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
            <h2 className="text-eyebrow text-[#f3d58c]">
              {t("Kanal Pembelian Resmi", "Official Channels")}
            </h2>
            <p className="mt-3 text-sm text-white/75">
              {t(
                "Website ini berfokus sebagai katalog. Seluruh transaksi ritel diarahkan ke Shopee atau WhatsApp admin.",
                "This site is a showcase catalog. Retail orders redirect to Shopee or WhatsApp."
              )}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              {channels.map((channel) => {
                const Icon = channel.icon;
                const className = cn(
                  "inline-flex h-11 w-11 items-center justify-center rounded-full text-white shadow-[0_8px_18px_-8px_rgba(42,29,6,0.55)] transition-transform duration-300 hover:scale-[1.08]",
                  channel.bgClass,
                  !channel.href && "pointer-events-none opacity-60"
                );
                const label = channel.href
                  ? channel.label
                  : `${channel.label} · ${t("Segera Hadir", "Coming Soon")}`;

                if (!channel.href) {
                  return (
                    <span key={channel.id} className={className} title={label} aria-label={label} role="img">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                  );
                }

                return channel.internal ? (
                  <Link key={channel.id} href={channel.href} className={className} title={label} aria-label={label}>
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </Link>
                ) : (
                  <a
                    key={channel.id}
                    href={channel.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={channel.onClick}
                    className={className}
                    title={label}
                    aria-label={label}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col gap-4 border-t border-[#d4af6a]/25 pt-6 text-xs text-white/65 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {siteConfig.entityName}.{" "}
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
