import type { Metadata } from "next";
import { MediaContent } from "@/components/pages/MediaContent";
import { getMediaArticles } from "@/lib/media-articles";

export const metadata: Metadata = {
  title: "Sorotan Media",
  description:
    "KATUJU di Apkasi Otonomi Expo 2026 dan katalog Karya Kreatif Indonesia 2026, serta liputan tradisi rendang Minangkabau.",
};

export default function SorotanMediaPage() {
  return <MediaContent articles={getMediaArticles()} />;
}
