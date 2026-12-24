import type { Metadata } from "next";
import { B2BContent } from "@/components/pages/B2BContent";

export const metadata: Metadata = {
  title: "B2B, Makloon & Ekspor",
  description:
    "Layanan makloon/private label (OEM), HORECA, pengadaan B2G & e-Katalog LKPP, serta ekspor halal KATUJU Indonesia. Ajukan RFQ Anda secara online.",
};

export default function B2bEksporPage() {
  return <B2BContent />;
}
