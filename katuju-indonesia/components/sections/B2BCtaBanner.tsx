"use client";

import { ArrowRight } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { useLanguage } from "@/contexts/LanguageContext";
import { siteConfig } from "@/data/site-config";
import { buildWhatsAppUrl } from "@/lib/utils";
import { trackEvent } from "@/lib/analytics";
import { PillLink } from "@/components/ui/PillButton";

export function B2BCtaBanner() {
  const { t } = useLanguage();

  const waB2bUrl = buildWhatsAppUrl(
    siteConfig.whatsappNumber,
    t(
      "Halo tim B2B KATUJU Indonesia, saya tertarik menjajaki kemitraan Makloon/OEM, pasokan HORECA/B2G, atau ekspor.",
      "Hello KATUJU Indonesia B2B team, I am interested in OEM/makloon, HORECA/B2G supply, or export partnership."
    )
  );

  return (
    <section className="px-5 py-8 sm:px-8 lg:py-12">
      <div className="on-dark minang-pattern-dark mx-auto max-w-6xl overflow-hidden rounded-[32px] bg-gold-950 bg-gradient-to-br from-gold-950 via-gold-900 to-[#4a1811] px-6 py-10 text-white shadow-[0_24px_56px_-22px_rgba(42,29,6,0.45)] sm:px-10 sm:py-14">
        <div className="flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-eyebrow text-gold-400">
              {t(
                "B2B · Makloon OEM · B2G · Ekspor",
                "B2B · OEM / Makloon · B2G · Export"
              )}
            </p>
            <h2 className="text-section mt-2 text-white">
              {t(
                "Siap Bermitra untuk Skala Brand, Instansi, atau Pasar Global?",
                "Ready to Partner for Retail Brands, Institutions, or Global Markets?"
              )}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/80 sm:text-[0.9375rem]">
              {t(
                "Dipercaya 9 mitra makloon serta mendukung pengadaan Kemensos, BNPB/BPBD, e-Katalog LKPP, katering haji/umrah, hingga distribusi ekspor.",
                "Trusted by 9 OEM partners and supporting Kemensos, BNPB/BPBD, e-Katalog LKPP, Hajj/Umrah catering, and export distribution."
              )}
            </p>
          </div>

          <div className="flex flex-wrap gap-3 lg:shrink-0">
            <PillLink href="/b2b-ekspor#form-rfq" variant="gold" size="lg">
              <span>{t("Isi Formulir RFQ", "Submit RFQ Form")}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </PillLink>

            <PillLink
              href={waB2bUrl}
              external
              variant="wa"
              size="lg"
              onClick={() =>
                trackEvent("click_whatsapp_cta", {
                  channel: "whatsapp",
                  page: "home",
                  label: "b2b_banner",
                })
              }
            >
              <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
              <span>{t("WhatsApp B2B", "B2B WhatsApp")}</span>
            </PillLink>
          </div>
        </div>
      </div>
    </section>
  );
}
