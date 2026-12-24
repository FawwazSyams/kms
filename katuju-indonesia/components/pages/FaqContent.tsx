"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { faqItems } from "@/data/timeline";
import { siteConfig } from "@/data/site-config";
import { useLanguage } from "@/contexts/LanguageContext";
import { buildWhatsAppUrl, cn } from "@/lib/utils";
import { PillLink } from "@/components/ui/PillButton";

export function FaqContent() {
  const { t } = useLanguage();
  const [openId, setOpenId] = useState<string>(faqItems[0].id);

  const waUrl = buildWhatsAppUrl(
    siteConfig.whatsappNumber,
    t(
      "Halo KATUJU Indonesia, saya memiliki pertanyaan seputar produk atau pemesanan.",
      "Hello KATUJU Indonesia, I have a question regarding products or ordering."
    )
  );

  return (
    <div className="px-5 pt-28 pb-16 sm:px-8 sm:pt-32">
      <div className="mx-auto max-w-4xl">
        <p className="text-eyebrow text-gold-600">
          {t("Bantuan & Informasi", "Help & Information")}
        </p>
        <h1 className="text-hero mt-3 text-gold-900">
          {t("Pertanyaan yang Sering Diajukan", "Frequently Asked Questions")}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-secondary">
          {t(
            "Jawaban ringkas mengenai daya tahan retort, cara penyajian, pemesanan melalui Shopee/WhatsApp, perjalanan ibadah, serta kerja sama makloon.",
            "Quick answers about retort shelf life, serving instructions, ordering via Shopee/WhatsApp, travel/Hajj packing, and OEM/makloon partnerships."
          )}
        </p>

        <div className="mt-10 flex flex-col gap-3">
          {faqItems.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className="overflow-hidden rounded-3xl border border-black/6 bg-surface shadow-[0_2px_8px_-2px_rgba(27,25,23,0.04)]"
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? "" : item.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  className="flex min-h-14 w-full items-center justify-between gap-4 px-6 py-4 text-left font-bold text-gold-900 transition-colors hover:bg-surface-warm/50"
                >
                  <span className="text-[0.9375rem] sm:text-base">
                    {t(item.qId, item.qEn)}
                  </span>
                  <ChevronDown
                    className={cn(
                      "h-5 w-5 shrink-0 text-gold-600 transition-transform duration-300",
                      isOpen && "rotate-180"
                    )}
                    aria-hidden="true"
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-panel-${item.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-black/6 px-6 pt-3.5 pb-5 text-sm leading-[1.7] text-ink-secondary">
                        {t(item.aId, item.aEn)}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-[28px] bg-surface-warm p-6 sm:p-8">
          <div>
            <h2 className="font-display text-2xl font-semibold text-gold-900">
              {t("Masih ada pertanyaan lain?", "Still have a question?")}
            </h2>
            <p className="mt-1 text-sm text-ink-secondary">
              {t(
                "Tim kami siap membantu lewat WhatsApp.",
                "Our team is ready to assist you on WhatsApp."
              )}
            </p>
          </div>
          <PillLink href={waUrl} external variant="wa" size="lg">
            <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
            <span>{t("Chat KATUJU", "Chat KATUJU")}</span>
          </PillLink>
        </div>
      </div>
    </div>
  );
}
