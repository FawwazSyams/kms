import type { Metadata } from "next";
import { AboutContent } from "@/components/pages/AboutContent";

export const metadata: Metadata = {
  title: "Tentang Kami",
  description:
    "Cerita KATUJU Indonesia (CV Kuliner Makmur Sejahtera) sejak 2017 di Padang, visi Indonesia Spicing The World, timeline 2017–2026, dan diplomasi kuliner.",
};

export default function TentangPage() {
  return <AboutContent />;
}
