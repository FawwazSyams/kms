import type { Metadata } from "next";
import { faqItems } from "@/data/timeline";
import { FaqContent } from "@/components/pages/FaqContent";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Pertanyaan yang sering diajukan seputar produk rendang retort KATUJU Indonesia, umur simpan, cara penyajian, pemesanan Shopee/WhatsApp, dan kerja sama makloon.",
};

export default function FaqPage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.qId,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.aId,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <FaqContent />
    </>
  );
}
