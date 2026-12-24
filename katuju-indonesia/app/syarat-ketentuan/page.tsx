import type { Metadata } from "next";
import { LegalContent } from "@/components/pages/LegalContent";

export const metadata: Metadata = {
  title: "Syarat & Ketentuan",
  description: "Syarat dan ketentuan penggunaan katalog resmi KATUJU Indonesia.",
};

export default function SyaratKetentuanPage() {
  return <LegalContent type="terms" />;
}
