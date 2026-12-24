import { HeroSection } from "@/components/sections/HeroSection";
import { CertificationLogoStrip } from "@/components/sections/CertificationLogoStrip";
import { VideoProfileSection } from "@/components/sections/VideoProfileSection";
import { TrustMetricsStrip } from "@/components/sections/TrustMetricsStrip";
import { BrandBento } from "@/components/sections/BrandBento";
import { CatalogShowcase } from "@/components/sections/CatalogShowcase";
import { RetortToggle } from "@/components/sections/RetortToggle";
import { CertificationsMediaSection } from "@/components/sections/CertificationsMediaSection";
import { B2BCtaBanner } from "@/components/sections/B2BCtaBanner";

export default function HomePage() {
  return (
    <>
      {/* 2. Hero Editorial F&B */}
      <HeroSection />
      {/* 2b. Logo Loop Sertifikasi (logo saja) */}
      <CertificationLogoStrip />
      {/* 3. Video Profil KATUJU (Scroll-Expand tepat setelah Hero) */}
      <VideoProfileSection />
      {/* 4. Trust Metrics Strip */}
      <TrustMetricsStrip />
      {/* 5. Bento Grid 3 Lini Merek */}
      <BrandBento />
      {/* 6. Katalog Produk Pilihan (Showcase Only) */}
      <CatalogShowcase />
      {/* 7. Blok Gelap: Hot Chain vs Cold Chain + 9 Langkah */}
      <RetortToggle compact />
      {/* 8. Sertifikasi & Pengakuan Media */}
      <CertificationsMediaSection />
      {/* 9. Banner CTA B2B, Makloon & Ekspor */}
      <B2BCtaBanner />
    </>
  );
}
