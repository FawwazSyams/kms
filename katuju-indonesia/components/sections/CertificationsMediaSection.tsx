"use client";

import { Globe2 } from "lucide-react";
import { mediaRecognitions } from "@/data/certifications";
import { useLanguage } from "@/contexts/LanguageContext";
import { MediaSpotlightCard } from "@/components/ui/MediaSpotlightCard";
import { Reveal, RevealGroup } from "@/components/ui/Reveal";
import { InstitutionalTrackRecord } from "@/components/sections/InstitutionalTrackRecord";

export function CertificationsMediaSection() {
  const { t } = useLanguage();

  return (
    <section className="px-5 py-12 sm:px-8 lg:py-16">
      <div className="mx-auto max-w-6xl">
        {/* Rekam Jejak Kelembagaan (ringkas & beranimasi) */}
        <InstitutionalTrackRecord />

        {/* Bagian 3: Sorotan Media & Pengakuan Kuliner */}
        <Reveal className="mt-12">
          <p className="text-eyebrow text-gold-600">
            {t("Diplomasi Kuliner", "Culinary Diplomacy")}
          </p>
          <h3 className="text-section mt-2 text-gold-900">
            {t("Sorotan Media", "Media Spotlights")}
          </h3>
        </Reveal>
        <RevealGroup className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
          {mediaRecognitions.map((item) => (
            <MediaSpotlightCard key={item.id} item={item} />
          ))}
        </RevealGroup>

        <div className="mt-6 flex items-center gap-2 text-xs text-ink-secondary">
          <Globe2 className="h-4 w-4 shrink-0 text-gold-600" aria-hidden="true" />
          <p>
            {t(
              "Catatan keterbukaan: hanya data publik terverifikasi yang ditampilkan pada website ini.",
              "Disclosure note: only verified public information is displayed on this website."
            )}
          </p>
        </div>
      </div>
    </section>
  );
}
