"use client";

import Link from "next/link";
import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Clock, Flame, ShieldCheck, X } from "lucide-react";
import type { Product } from "@/data/products";
import { useLanguage } from "@/contexts/LanguageContext";
import { useUiOverlay } from "@/contexts/UiOverlayContext";
import { EditorialProductMedia } from "@/components/ui/EditorialMedia";
import { MarketplaceLinks } from "@/components/ui/MarketplaceLinks";
import { formatPriceLabel } from "@/lib/utils";

interface ProductQuickModalProps {
  product: Product | null;
  onClose: () => void;
}

export function ProductQuickModal({ product, onClose }: ProductQuickModalProps) {
  const { locale, t } = useLanguage();
  const { pushOverlay, popOverlay } = useUiOverlay();

  useEffect(() => {
    if (!product) return;
    pushOverlay();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      popOverlay();
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [product, onClose, pushOverlay, popOverlay]);

  return (
    <AnimatePresence>
      {product && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={locale === "en" ? product.nameEn : product.name}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-navy-950/60 backdrop-blur-[2px]"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-[28px] bg-surface p-5 shadow-2xl sm:p-7"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label={t("Tutup detail produk", "Close product details")}
              className="absolute top-4 right-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full bg-surface-warm text-navy-900 transition-colors hover:bg-surface-sand"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
              <div className="md:col-span-5">
                <EditorialProductMedia product={product} aspectClass="aspect-[4/5]" />
              </div>

              <div className="flex flex-col md:col-span-7">
                <div className="flex flex-wrap items-center gap-2 pr-10">
                  <span className="text-eyebrow text-gold-600">{product.brand}</span>
                  <span className="text-xs text-ink-secondary">·</span>
                  <span className="text-xs font-semibold text-ink-secondary">
                    {locale === "en" ? product.subCategoryEn : product.subCategoryId}
                  </span>
                </div>

                <h2 className="mt-2 pr-8 font-display text-2xl font-bold leading-tight text-navy-900 sm:text-3xl">
                  {locale === "en" ? product.nameEn : product.name}
                </h2>

                <p className="mt-2 tabular-nums text-2xl font-bold text-spice-700">
                  {formatPriceLabel(product.price, locale)}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                  {locale === "en" ? product.descriptionEn : product.descriptionId}
                </p>

                {/* Info ringkas */}
                <div className="mt-4 grid grid-cols-2 gap-2.5 text-xs">
                  <div className="rounded-2xl bg-surface-warm px-3.5 py-2.5">
                    <span className="flex items-center gap-1.5 font-semibold text-navy-900">
                      <Clock className="h-3.5 w-3.5 text-gold-600" aria-hidden="true" />
                      {t("Umur Simpan", "Shelf Life")}
                    </span>
                    <p className="mt-1 text-ink-secondary">
                      {locale === "en" ? product.shelfLifeEn : product.shelfLifeId}
                    </p>
                  </div>
                  <div className="rounded-2xl bg-surface-warm px-3.5 py-2.5">
                    <span className="flex items-center gap-1.5 font-semibold text-navy-900">
                      <Flame className="h-3.5 w-3.5 text-spice-700" aria-hidden="true" />
                      {t("Gramasi / Isi", "Net Weight")}
                    </span>
                    <p className="mt-1 text-ink-secondary">{product.weightLabel}</p>
                  </div>
                </div>

                <div className="mt-4 rounded-2xl border border-black/6 bg-canvas p-3.5 text-xs leading-relaxed text-ink-secondary">
                  <p className="font-semibold text-navy-900">
                    {t("Cara Penyajian", "How to Serve")}
                  </p>
                  <p className="mt-1">
                    {locale === "en" ? product.servingEn : product.servingId}
                  </p>
                </div>

                <div className="mt-5">
                  <MarketplaceLinks
                    product={product}
                    layout="full"
                    pageContext="quick_modal"
                  />
                </div>

                <div className="mt-4 flex items-center justify-between gap-3 border-t border-black/8 pt-4 text-xs">
                  <span className="inline-flex items-center gap-1.5 text-ink-secondary">
                    <ShieldCheck className="h-4 w-4 text-wa-600" aria-hidden="true" />
                    {t("Halal & BPOM · Tanpa Pengawet", "Halal & BPOM · No Preservatives")}
                  </span>
                  <Link
                    href={`/produk/${product.slug}`}
                    onClick={onClose}
                    className="font-semibold text-navy-900 underline underline-offset-4 hover:text-spice-700"
                  >
                    {t("Halaman lengkap", "Full details")}
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
