"use client";

import { ExternalLink, Mail, MapPin, ShoppingBag } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { InstagramIcon } from "@/components/ui/SocialIcons";
import { siteConfig } from "@/data/site-config";
import { useLanguage } from "@/contexts/LanguageContext";
import { buildWhatsAppUrl, isExternalHttpUrl } from "@/lib/utils";
import { trackEvent } from "@/lib/analytics";
import { PillLink } from "@/components/ui/PillButton";

export function ContactContent() {
  const { t } = useLanguage();

  const waUrl = buildWhatsAppUrl(
    siteConfig.whatsappNumber,
    t(
      "Halo KATUJU Indonesia, saya ingin menghubungi tim layanan pelanggan / bisnis.",
      "Hello KATUJU Indonesia, I would like to connect with your customer or business team."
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
    <div className="px-5 pt-28 pb-16 sm:px-8 sm:pt-32">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-3xl">
          <p className="text-eyebrow text-gold-600">
            {t("Kontak & Lokasi", "Contact & Location")}
          </p>
          <h1 className="text-hero mt-3 text-gold-900">
            {t("Terhubung dengan Tim KATUJU.", "Connect with KATUJU.")}
          </h1>
          <p className="mt-4 text-base leading-[1.7] text-ink-secondary sm:text-lg">
            {t(
              "Untuk pemesanan ritel, hampers, maupun diskusi makloon/ekspor, hubungi kami melalui kanal resmi di bawah ini atau kunjungi fasilitas kami di Padang.",
              "For retail orders, gift hampers, or OEM/export inquiries, reach us through our official channels below or visit our facility in Padang."
            )}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Kartu Informasi Kontak */}
          <div className="flex flex-col gap-4 lg:col-span-5">
            <div className="rounded-[28px] border border-black/6 bg-surface p-6 shadow-[0_2px_8px_-2px_rgba(27,25,23,0.04)]">
              <div className="flex items-start gap-3">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-surface-warm text-spice-700">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="text-sm font-bold text-gold-900">
                    {t("Alamat Resmi", "Official Address")}
                  </h2>
                  <p className="mt-1 text-sm leading-relaxed text-ink-secondary">
                    {siteConfig.entityName}
                    <br />
                    {siteConfig.address}
                  </p>
                  <a
                    href={siteConfig.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-bold text-spice-700 hover:text-spice-600"
                  >
                    <span>{t("Buka di Google Maps", "Open in Google Maps")}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-[28px] border border-black/6 bg-surface p-6 shadow-[0_2px_8px_-2px_rgba(27,25,23,0.04)]">
              <div className="flex items-start gap-3">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-wa-600/12 text-wa-600">
                  <FaWhatsapp className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="text-sm font-bold text-gold-900">WhatsApp</h2>
                  <p className="mt-1 tabular-nums text-sm text-ink-secondary">
                    {siteConfig.whatsappNumberDisplay}
                  </p>
                  <div className="mt-3">
                    <PillLink
                      href={waUrl}
                      external
                      variant="wa"
                      size="sm"
                      onClick={() =>
                        trackEvent("click_whatsapp_cta", {
                          channel: "whatsapp",
                          page: "kontak",
                        })
                      }
                    >
                      <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
                      <span>{t("Chat Sekarang", "Chat Now")}</span>
                    </PillLink>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
              <div className="rounded-[28px] border border-black/6 bg-surface p-5 shadow-[0_2px_8px_-2px_rgba(27,25,23,0.04)]">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-surface-warm text-gold-900">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h2 className="text-xs font-bold uppercase tracking-wider text-ink-secondary">
                      Email
                    </h2>
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="truncate text-sm font-semibold text-gold-900 hover:text-spice-700"
                    >
                      {siteConfig.email}
                    </a>
                  </div>
                </div>
              </div>

              <div className="rounded-[28px] border border-black/6 bg-surface p-5 shadow-[0_2px_8px_-2px_rgba(27,25,23,0.04)]">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-surface-warm text-spice-700">
                    <InstagramIcon className="h-5 w-5" />
                  </span>
                  <div>
                    <h2 className="text-xs font-bold uppercase tracking-wider text-ink-secondary">
                      Instagram
                    </h2>
                    <a
                      href={siteConfig.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-semibold text-gold-900 hover:text-spice-700"
                    >
                      {siteConfig.instagramHandle}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Panel Peta & Marketplace */}
          <div className="flex flex-col gap-5 lg:col-span-7">
            {/* Peta Lokasi Padang (OpenStreetMap Embed ringan tanpa API key) */}
            <div className="overflow-hidden rounded-[32px] border border-black/8 bg-surface-warm shadow-[0_2px_8px_-2px_rgba(27,25,23,0.04)]">
              <div className="relative aspect-[16/10] w-full bg-surface-sand">
                <iframe
                  title={t("Peta Lokasi Padang KATUJU Indonesia", "KATUJU Indonesia Padang Location Map")}
                  src="https://www.openstreetmap.org/export/embed.html?bbox=100.3400%2C-0.9600%2C100.4300%2C-0.8800&layer=mapnik"
                  loading="lazy"
                  className="h-full w-full border-0"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4">
                <p className="text-xs font-semibold text-gold-900">
                  Kec. Kuranji, Kota Padang, Sumatera Barat 25159
                </p>
                <a
                  href={siteConfig.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-gold-900 px-4 py-2 text-xs font-semibold text-white hover:bg-gold-700"
                >
                  <span>{t("Arahkan Rute", "Get Directions")}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Kanal Marketplace */}
            <div className="rounded-[28px] border border-black/6 bg-surface p-6 shadow-[0_2px_8px_-2px_rgba(27,25,23,0.04)]">
              <h2 className="flex items-center gap-2 font-display text-xl font-bold text-gold-900">
                <ShoppingBag className="h-5 w-5 text-spice-700" aria-hidden="true" />
                <span>{t("Toko Marketplace Resmi", "Official Marketplace Stores")}</span>
              </h2>
              <p className="mt-2 text-sm text-ink-secondary">
                {t(
                  "Tautan toko resmi Shopee, Tokopedia, dan TikTok Shop dapat diperbarui langsung melalui data/site-config.ts atau variabel lingkungan.",
                  "Official Shopee, Tokopedia, and TikTok Shop store URLs are configured directly in data/site-config.ts or environment variables."
                )}
              </p>

              <div className="mt-4 flex flex-wrap gap-2.5">
                {shopeeUrl ? (
                  <PillLink href={shopeeUrl} external variant="spice" size="md">
                    <span>Shopee</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </PillLink>
                ) : (
                  <span className="inline-flex min-h-11 items-center rounded-full border border-dashed border-black/15 bg-surface-warm px-4 text-xs font-semibold text-ink-secondary">
                    Shopee · {t("Menunggu Tautan", "Awaiting URL")}
                  </span>
                )}

                {tokopediaUrl ? (
                  <PillLink href={tokopediaUrl} external variant="warm" size="md">
                    <span>Tokopedia</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </PillLink>
                ) : (
                  <span className="inline-flex min-h-11 items-center rounded-full border border-dashed border-black/15 bg-surface-warm px-4 text-xs font-semibold text-ink-secondary">
                    Tokopedia · {t("Menunggu Tautan", "Awaiting URL")}
                  </span>
                )}

                {tiktokUrl ? (
                  <PillLink href={tiktokUrl} external variant="warm" size="md">
                    <span>TikTok Shop</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </PillLink>
                ) : (
                  <span className="inline-flex min-h-11 items-center rounded-full border border-dashed border-black/15 bg-surface-warm px-4 text-xs font-semibold text-ink-secondary">
                    TikTok Shop · {t("Menunggu Tautan", "Awaiting URL")}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
