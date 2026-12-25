"use client";

import LogoLoop from "@/components/LogoLoop";
import { certifications } from "@/data/certifications";
import { useLanguage } from "@/contexts/LanguageContext";

const certificationLogos = certifications.map((cert) => ({
  src: cert.logoSrc,
  alt: cert.code,
  title: cert.code,
}));

/** Logo Loop (React Bits) sertifikasi resmi — tepat di bawah hero, logo saja */
export function CertificationLogoStrip() {
  const { t } = useLanguage();

  return (
    <section
      className="cert-strip relative z-10 -mt-24 px-0 pb-6 sm:-mt-32 sm:px-8 sm:pb-10"
      aria-label={t("Sertifikasi resmi KATUJU", "KATUJU official certifications")}
    >
      <div className="mx-auto max-w-6xl">
        <LogoLoop
          logos={certificationLogos}
          speed={60}
          direction="left"
          logoHeight={56}
          gap={72}
          hoverSpeed={0}
          fadeOut
          fadeOutWidth={0.1}
          ariaLabel={t("Logo sertifikasi KATUJU", "KATUJU certification logos")}
        />
      </div>
    </section>
  );
}
