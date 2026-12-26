import type { Metadata } from "next";
import { MediaContent } from "@/components/pages/MediaContent";

export const metadata: Metadata = {
  title: "Sorotan Media",
  description:
    "Liputan tradisi rendang Minangkabau, kunjungan Wakil Menteri ke booth KATUJU, dan kurasi Karya Kreatif Indonesia (KKI 2026).",
};

export default function SorotanMediaPage() {
  return <MediaContent />;
}
