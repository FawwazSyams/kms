"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, ShoppingBag, X } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { useLanguage } from "@/contexts/LanguageContext";
import { MobileNavGroup } from "@/components/layout/MobileNavGroup";
import { NavDropdown } from "@/components/layout/NavDropdown";
import { useUiOverlay } from "@/contexts/UiOverlayContext";
import { siteConfig } from "@/data/site-config";
import { buildWhatsAppUrl, cn, isExternalHttpUrl } from "@/lib/utils";
import { trackEvent } from "@/lib/analytics";

interface NavLink {
  href: string;
  labelId: string;
  labelEn: string;
}

interface NavGroup {
  id: string;
  labelId: string;
  labelEn: string;
  children: NavLink[];
}

const navItems: Array<NavLink | NavGroup> = [
  { href: "/", labelId: "Home", labelEn: "Home" },
  { href: "/produk", labelId: "Katalog", labelEn: "Catalog" },
  // { href: "/#video-profil", labelId: "Video", labelEn: "Video" },
  {
    id: "tentang",
    labelId: "Tentang",
    labelEn: "About",
    children: [
      { href: "/tentang", labelId: "Sejarah", labelEn: "About Us" },
      { href: "/sorotan-media", labelId: "Katujuspot", labelEn: "Katujuspot" },
      { href: "/kontak", labelId: "Kontak", labelEn: "Contact" },
    ],
  },
  { href: "/teknologi-mutu", labelId: "Teknologi", labelEn: "Technology" },
  { href: "/b2b-ekspor", labelId: "B2B & Ekspor", labelEn: "B2B & Export" },
];

export function PillNavbar() {
  const pathname = usePathname();
  const { locale, setLocale, t } = useLanguage();
  const { pushOverlay, popOverlay } = useUiOverlay();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    pushOverlay();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      popOverlay();
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen, pushOverlay, popOverlay]);

  const isActive = (href: string) => {
    if (href === "/#video-profil") return false;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const waUrl = buildWhatsAppUrl(
    siteConfig.whatsappNumber,
    t(
      "Halo KATUJU Indonesia, saya ingin bertanya tentang katalog produk dan pemesanan.",
      "Hello KATUJU Indonesia, I would like to inquire about your product catalog and ordering."
    )
  );

  const shopeeUrl = isExternalHttpUrl(siteConfig.marketplaces.shopeeStoreUrl)
    ? siteConfig.marketplaces.shopeeStoreUrl
    : "";

  return (
    <>
      <header className="fixed top-4 left-1/2 z-50 w-[calc(100%-24px)] max-w-5xl -translate-x-1/2">
        <nav
          aria-label={t("Navigasi utama", "Primary navigation")}
          className={cn(
            "flex items-center justify-between rounded-full border transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
            scrolled
              ? "border-gold-900/10 bg-white/95 px-3 py-1.5 shadow-[0_12px_32px_-8px_rgba(42,29,6,0.16)] backdrop-blur-[18px] sm:px-4"
              : "border-white/70 bg-white/82 px-3.5 py-2.5 shadow-[0_12px_32px_-8px_rgba(42,29,6,0.14)] backdrop-blur-[18px] sm:px-5"
          )}
        >
          {/* Zona 1: Logo */}
          <div className="flex items-center">
            <Link
              href="/"
              className="inline-flex min-h-10 items-center gap-2 rounded-full px-1.5 transition-opacity hover:opacity-85"
            >
              <img src="/images/logos/logo-only.png" alt="Logo" width={40} height={40} />
              <img src="/images/logos/logo-text.png" alt="Logo Text" width={100} height={100} />
            </Link>
          </div>

          {/* Zona 2: Navigasi Desktop dengan sliding active pill */}
          <ul className="hidden items-center gap-0.5 md:flex">
            {navItems.map((item) => {
              if ("children" in item) {
                return (
                  <NavDropdown
                    key={item.id}
                    id={`nav-${item.id}`}
                    label={t(item.labelId, item.labelEn)}
                    items={item.children.map((child) => ({
                      href: child.href,
                      label: t(child.labelId, child.labelEn),
                      active: isActive(child.href),
                    }))}
                  />
                );
              }
              const active = isActive(item.href);
              return (
                <li key={item.href} className="relative">
                  <Link
                    href={item.href}
                    className={cn(
                      "relative z-10 inline-flex min-h-10 items-center rounded-full px-3.5 text-[0.875rem] font-semibold transition-colors",
                      active
                        ? "text-gold-900"
                        : "text-ink-secondary hover:text-gold-900"
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="navPill"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 34,
                        }}
                        className="absolute inset-0 -z-10 rounded-full bg-surface-warm"
                      />
                    )}
                    {t(item.labelId, item.labelEn)}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Zona 3: Switcher ID | EN + CTA WhatsApp + Mobile trigger */}
          <div className="flex items-center gap-2">
            <div
              className="inline-flex items-center rounded-full border border-black/8 bg-surface-warm p-0.5"
              role="group"
              aria-label={t("Pilih bahasa", "Select language")}
            >
              <button
                type="button"
                onClick={() => setLocale("id")}
                className={cn(
                  "min-h-8 min-w-8 rounded-full px-2 text-xs font-bold transition-colors",
                  locale === "id"
                    ? "bg-white text-gold-900 shadow-xs"
                    : "text-ink-secondary hover:text-gold-900"
                )}
                aria-pressed={locale === "id"}
              >
                ID
              </button>
              <button
                type="button"
                onClick={() => setLocale("en")}
                className={cn(
                  "min-h-8 min-w-8 rounded-full px-2 text-xs font-bold transition-colors",
                  locale === "en"
                    ? "bg-white text-gold-900 shadow-xs"
                    : "text-ink-secondary hover:text-gold-900"
                )}
                aria-pressed={locale === "en"}
              >
                EN
              </button>
            </div>

            {/* <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent("click_whatsapp_cta", {
                  channel: "whatsapp",
                  page: pathname,
                  label: "navbar",
                })
              }
              className="hidden min-h-10 items-center gap-1.5 rounded-full bg-wa-600 px-4 text-[0.875rem] font-semibold text-white transition-all duration-300 hover:bg-wa-700 sm:inline-flex"
            >
              <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
              <span>WhatsApp</span>
            </a> */}

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label={t("Buka menu navigasi", "Open navigation menu")}
              aria-expanded={mobileOpen}
              className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-full border border-black/8 bg-surface-warm text-gold-900 transition-colors hover:bg-surface-sand md:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Bottom Sheet Drawer (rounded-t-[32px]) */}
      <AnimatePresence>
        {mobileOpen && (
          <div
            className="fixed inset-0 z-50 md:hidden"
            // Lenis tidak ikut menggulir halaman di belakang drawer
            data-lenis-prevent
            role="dialog"
            aria-modal="true"
            aria-label={t("Menu navigasi KATUJU", "KATUJU navigation menu")}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setMobileOpen(false)}
              className="absolute inset-0 bg-gold-950/55 backdrop-blur-[2px]"
            />

            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              className="absolute right-0 bottom-0 left-0 max-h-[88dvh] overflow-y-auto overscroll-contain rounded-t-[32px] bg-canvas p-6 pb-8 shadow-2xl"
            >
              <div className="mb-5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Link
                    href="/"
                    className="inline-flex min-h-10 items-center gap-2 rounded-full px-1.5 transition-opacity hover:opacity-85"
                  >
                    <img src="/images/logos/logo-only.png" alt="Logo" width={40} height={40} />
                    <img src="/images/logos/logo-text.png" alt="Logo Text" width={100} height={100} />
                  </Link>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label={t("Tutup menu", "Close menu")}
                  className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full bg-surface-warm text-gold-900"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <ul className="flex flex-col gap-1.5">
                {navItems.map((item) => {
                  if ("children" in item) {
                    return (
                      <MobileNavGroup
                        key={item.id}
                        id={`mobile-nav-${item.id}`}
                        label={t(item.labelId, item.labelEn)}
                        items={item.children.map((child) => ({
                          href: child.href,
                          label: t(child.labelId, child.labelEn),
                          active: isActive(child.href),
                        }))}
                        onNavigate={() => setMobileOpen(false)}
                      />
                    );
                  }
                  const active = isActive(item.href);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className={cn(
                          "flex min-h-12 items-center justify-between rounded-2xl px-4 text-base font-semibold transition-colors",
                          active
                            ? "bg-gold-900 text-white"
                            : "bg-white text-gold-900 hover:bg-surface-warm"
                        )}
                      >
                        <span>{t(item.labelId, item.labelEn)}</span>
                      </Link>
                    </li>
                  );
                })}
                <li>
                  <Link
                    href="/kontak"
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "flex min-h-12 items-center justify-between rounded-2xl px-4 text-base font-semibold transition-colors",
                      isActive("/kontak")
                        ? "bg-gold-900 text-white"
                        : "bg-white text-gold-900 hover:bg-surface-warm"
                    )}
                  >
                    <span>{t("Kontak & Lokasi", "Contact & Location")}</span>
                  </Link>
                </li>
              </ul>

              <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {shopeeUrl ? (
                  <a
                    href={shopeeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => {
                      trackEvent("click_shopee_product", {
                        channel: "shopee",
                        page: pathname,
                        label: "mobile_drawer",
                      });
                      setMobileOpen(false);
                    }}
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-spice-700 px-5 text-sm font-semibold text-white"
                  >
                    <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                    <span>{t("Toko Shopee", "Shopee Store")}</span>
                  </a>
                ) : (
                  <Link
                    href="/produk"
                    onClick={() => setMobileOpen(false)}
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-spice-700 px-5 text-sm font-semibold text-white"
                  >
                    <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                    <span>{t("Lihat Katalog Produk", "Browse Catalog")}</span>
                  </Link>
                )}

                {/* <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => {
                    trackEvent("click_whatsapp_cta", {
                      channel: "whatsapp",
                      page: pathname,
                      label: "mobile_drawer",
                    });
                    setMobileOpen(false);
                  }}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-wa-600 px-5 text-sm font-semibold text-white"
                >
                  <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
                  <span>{t("Chat via WhatsApp", "Chat on WhatsApp")}</span>
                </a>
                */}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
