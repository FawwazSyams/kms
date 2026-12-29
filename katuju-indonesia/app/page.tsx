import { HeroSection } from "@/components/sections/HeroSection";
import { CertificationLogoStrip } from "@/components/sections/CertificationLogoStrip";
import { VideoProfileSection } from "@/components/sections/VideoProfileSection";
import { TrustMetricsStrip } from "@/components/sections/TrustMetricsStrip";
import { BrandBento } from "@/components/sections/BrandBento";
import { CatalogShowcase } from "@/components/sections/CatalogShowcase";
import { RetortToggle } from "@/components/sections/RetortToggle";
import { MediaSpotlightSection } from "@/components/sections/MediaSpotlightSection";
import { TrackRecordSection } from "@/components/sections/TrackRecordSection";
import { B2BCtaBanner } from "@/components/sections/B2BCtaBanner";
import { getMediaArticles } from "@/lib/media-articles";
import { Reveal } from "@/components/ui/Reveal";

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
      {/* 4b. Sorotan Media (slider, 8 artikel terbaru) */}
      <MediaSpotlightSection articles={getMediaArticles().slice(0, 8)} />
      {/* 5. Bento Grid 3 Lini Merek */}
      <BrandBento />
      {/* 6. Katalog Produk Pilihan (Showcase Only) */}
      <CatalogShowcase />
      {/* 7. Blok Gelap: Hot Chain vs Cold Chain + 9 Langkah */}
      <Reveal amount={0.08}>
        <RetortToggle compact />
      </Reveal>
      {/* 8. Rekam Jejak Kelembagaan */}
      <Reveal amount={0.08}>
        <TrackRecordSection />
      </Reveal>
      {/* 9. Banner CTA B2B, Makloon & Ekspor */}
      <Reveal amount={0.08}>
        <B2BCtaBanner />
      </Reveal>
    </>
  );
}
