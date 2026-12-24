import type { Metadata } from "next";
import { TechContent } from "@/components/pages/TechContent";

export const metadata: Metadata = {
  title: "Teknologi & Mutu",
  description:
    "Pelajari teknologi hot chain retort ±121°C vs cold chain, alur 9 tahap produksi satu arah higienis, dan 6 sertifikasi utama KATUJU (Halal, BPOM, SNI, HACCP, ISO 22000, SKP-KKP).",
};

export default function TeknologiMutuPage() {
  return <TechContent />;
}
