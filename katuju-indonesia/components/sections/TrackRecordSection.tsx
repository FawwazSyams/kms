"use client";

import { Globe2 } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { InstitutionalTrackRecord } from "@/components/sections/InstitutionalTrackRecord";

export function TrackRecordSection() {
  const { t } = useLanguage();

  return (
    <section className="px-5 py-12 sm:px-8 lg:py-16">
      <div className="mx-auto max-w-6xl">
        <InstitutionalTrackRecord />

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
