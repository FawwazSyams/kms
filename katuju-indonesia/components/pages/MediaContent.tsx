"use client";

import { mediaRecognitions } from "@/data/certifications";
import { useLanguage } from "@/contexts/LanguageContext";
import { MediaSpotlightCard } from "@/components/ui/MediaSpotlightCard";
import { PageHero } from "@/components/ui/PageHero";
import { PillLink } from "@/components/ui/PillButton";
import { RevealGroup } from "@/components/ui/Reveal";

export function MediaContent() {
  const { t } = useLanguage();

  return (
    <>
      <PageHero
        eyebrow={t("Diplomasi Kuliner", "Culinary Diplomacy")}
        title={t("Sorotan Media & Kurasi Nasional", "Media Spotlights & National Curations")}
        description={t(
          "Liputan tentang tradisi rendang Minangkabau, kunjungan pejabat negara ke booth KATUJU, dan kurasi produk tingkat nasional.",
          "Coverage of the Minangkabau rendang tradition, a government visit to the KATUJU booth, and national product curation."
        )}
      />
      <div className="px-5 pb-16 sm:px-8">
        <div className="mx-auto max-w-6xl">
          {/* Liputan pertama dibuat lebar sebagai fokus halaman */}
          <RevealGroup className="mt-2 grid grid-cols-1 gap-5 md:grid-cols-2">
            {mediaRecognitions.map((item, idx) => (
              <MediaSpotlightCard key={item.id} item={item} headingAs="h2" wide={idx === 0} />
            ))}
          </RevealGroup>

          <div className="mt-10 flex flex-wrap gap-3">
            <PillLink href="/tentang" variant="spice" size="lg">
              {t("Baca Cerita KATUJU", "Read the KATUJU Story")}
            </PillLink>
            <PillLink href="/kontak" variant="outline" size="lg">
              {t("Hubungi Kami", "Contact Us")}
            </PillLink>
          </div>
        </div>
      </div>
    </>
  );
}
