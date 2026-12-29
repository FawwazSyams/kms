"use client";

import { institutionalTrackRecord } from "@/data/certifications";
import { useLanguage } from "@/contexts/LanguageContext";
import { CountUp } from "@/components/ui/CountUp";

const KEMENSOS_PACKS = 222860;

/** Rekam jejak di home: terbuka di atas kanvas, tanpa kartu. Angka Kemensos jadi fokus. */
export function TrackRecordSection() {
  const { locale, t } = useLanguage();
  const [kemensos, ...institutions] = institutionalTrackRecord;

  return (
    <section
      aria-labelledby="rekam-jejak-title"
      className="px-5 py-12 sm:px-8 lg:py-16"
    >
      <div className="mx-auto max-w-6xl">
        <p className="text-eyebrow text-gold-600">
          {t("Dipercaya Institusi", "Trusted by Institutions")}
        </p>
        <h2 id="rekam-jejak-title" className="text-section mt-2 text-gold-900">
          {t("Rekam Jejak Kelembagaan", "Institutional Track Record")}
        </h2>

        <div className="mt-8 grid gap-10 lg:mt-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="font-display text-[clamp(4rem,10vw,7.5rem)] leading-none font-semibold tracking-tight text-spice-700">
              <CountUp
                to={KEMENSOS_PACKS}
                locale={locale === "en" ? "en-US" : "id-ID"}
                duration={2.2}
              />
            </p>
            <h3 className="mt-4 text-lg font-bold text-ink-primary">
              {t(`kemasan untuk ${kemensos.title}`, `packs for ${kemensos.title}`)}
            </h3>
            <p className="mt-2 max-w-md text-base leading-relaxed text-ink-secondary">
              {t(kemensos.descriptionId, kemensos.descriptionEn)}
            </p>
          </div>

          <ul className="divide-y divide-gold-900/15 border-y border-gold-900/15">
            {institutions.map((item) => (
              <li
                key={item.id}
                className="grid gap-x-6 gap-y-2 py-5 sm:grid-cols-[11rem_1fr] sm:py-6"
              >
                <div>
                  <h3 className="font-display text-xl leading-snug font-semibold text-gold-900">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-gold-600">
                    {t(item.metricId, item.metricEn)}
                  </p>
                </div>
                <p className="text-sm leading-relaxed text-ink-secondary">
                  {t(item.descriptionId, item.descriptionEn)}
                </p>
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-6 text-xs text-ink-secondary">
          {t(
            "Catatan keterbukaan: hanya data publik terverifikasi yang ditampilkan pada website ini.",
            "Disclosure note: only verified public information is displayed on this website."
          )}
        </p>
      </div>
    </section>
  );
}
