"use client";

import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import { useUiOverlay } from "@/contexts/UiOverlayContext";
import { useLanguage } from "@/contexts/LanguageContext";
import { siteConfig } from "@/data/site-config";
import { buildWhatsAppUrl } from "@/lib/utils";
import { trackEvent } from "@/lib/analytics";

export function FloatingWA() {
  const pathname = usePathname();
  const { isOverlayOpen } = useUiOverlay();
  const { t } = useLanguage();

  const message = pathname.startsWith("/b2b-ekspor")
    ? t(
      "Halo tim B2B KATUJU, saya ingin berdiskusi tentang kerja sama makloon / pasokan B2B atau ekspor.",
      "Hello KATUJU B2B team, I would like to discuss OEM/makloon, B2B supply, or export partnership."
    )
    : pathname.startsWith("/teknologi-mutu")
      ? t(
        "Halo KATUJU, saya ingin bertanya lebih lanjut tentang teknologi retort dan sertifikasi produk.",
        "Hello KATUJU, I have a question regarding your retort technology and product certifications."
      )
      : pathname.startsWith("/produk")
        ? t(
          "Halo KATUJU, saya sedang melihat katalog produk dan ingin dibantu pemesanan.",
          "Hello KATUJU, I am browsing your catalog and would like help with an order."
        )
        : t(
          "Halo KATUJU Indonesia, saya ingin informasi produk rendang siap saji dan pemesanan.",
          "Hello KATUJU Indonesia, I would like information about your ready-to-eat rendang and ordering."
        );

  const waUrl = buildWhatsAppUrl(siteConfig.whatsappNumber, message);

  return (
    <AnimatePresence>
      {!isOverlayOpen && (
        <motion.a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, scale: 0.85, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.85, y: 12 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          onClick={() =>
            trackEvent("click_whatsapp_cta", {
              channel: "whatsapp",
              page: pathname,
              label: "floating_button",
            })
          }
          aria-label={t("Chat KATUJU via WhatsApp", "Chat KATUJU on WhatsApp")}
          className="fixed right-5 bottom-5 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-wa-600 text-white shadow-[0_14px_30px_-8px_rgba(29,122,82,0.55)] transition-all duration-300 hover:bg-wa-700 hover:scale-[1.03] sm:h-14 sm:w-auto sm:px-5"
        >
          <FaWhatsapp className="w-10 h-10 text-white" />
        </motion.a>
      )}
    </AnimatePresence>
  );
}
