import type { Metadata } from "next";
import { ContactContent } from "@/components/pages/ContactContent";

export const metadata: Metadata = {
  title: "Kontak & Lokasi",
  description:
    "Hubungi KATUJU Indonesia di Padang (Jl. Lolong Karan No. 24, Kec. Kuranji). Tersedia WhatsApp, email bisnis, Instagram @katuju_id, dan kanal marketplace resmi.",
};

export default function KontakPage() {
  return <ContactContent />;
}
