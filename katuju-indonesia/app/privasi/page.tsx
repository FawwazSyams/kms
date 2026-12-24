import type { Metadata } from "next";
import { LegalContent } from "@/components/pages/LegalContent";

export const metadata: Metadata = {
  title: "Kebijakan Privasi",
  description: "Kebijakan privasi resmi website KATUJU Indonesia.",
};

export default function PrivasiPage() {
  return <LegalContent type="privacy" />;
}
