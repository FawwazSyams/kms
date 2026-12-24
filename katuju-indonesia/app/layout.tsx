import type { Metadata } from "next";
import "@fontsource/fraunces/600.css";
import "@fontsource/fraunces/700.css";
import "@fontsource/plus-jakarta-sans/400.css";
import "@fontsource/plus-jakarta-sans/500.css";
import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/plus-jakarta-sans/700.css";
import { AppProviders } from "@/components/providers/AppProviders";
import { PillNavbar } from "@/components/layout/PillNavbar";
import { FloatingWA } from "@/components/layout/FloatingWA";
import { Footer } from "@/components/layout/Footer";
import { siteConfig } from "@/data/site-config";
import "./globals.css";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: "KATUJU Indonesia | Rendang Asli Minang Siap Saji & Bumbu Retort",
    template: "%s | KATUJU Indonesia",
  },
  description:
    "Katalog resmi KATUJU, BARANUSA, dan MAMBUMI dari Padang sejak 2017. Lauk rendang retort tahan suhu ruang tanpa pengawet, tersertifikasi Halal, BPOM, SNI, HACCP, ISO 22000, dan SKP-KKP.",
  keywords: [
    "KATUJU Indonesia",
    "rendang Padang siap saji",
    "rendang retort tanpa pengawet",
    "rendang vegan jamur",
    "bumbu pasta rendang",
    "makloon rendang",
    "BARANUSA",
    "MAMBUMI",
  ],
  openGraph: {
    type: "website",
    locale: "id_ID",
    alternateLocale: ["en_US"],
    url: siteConfig.siteUrl,
    siteName: siteConfig.siteName,
    title: "KATUJU Indonesia | Rendang Asli Minang, Hangat Kapan Saja",
    description:
      "Lauk rendang siap saji, bumbu pasta retort, dan sambal Nusantara dari Padang. Belanja ritel via Shopee/WhatsApp atau ajukan kemitraan B2B & Ekspor.",
  },
  twitter: {
    card: "summary_large_image",
    title: "KATUJU Indonesia | Indonesia Spicing The World",
    description:
      "Lauk rendang asli Minang berteknologi hot chain retort ±121°C tanpa pengawet. Halal, BPOM, SNI, HACCP, ISO 22000, SKP-KKP.",
  },
  alternates: {
    canonical: siteConfig.siteUrl,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.siteName,
    legalName: siteConfig.entityName,
    url: siteConfig.siteUrl,
    slogan: siteConfig.tagline,
    foundingDate: "2017",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Jl. Lolong Karan No. 24, Sungai Sapih, Kec. Kuranji",
      addressLocality: "Kota Padang",
      addressRegion: "Sumatera Barat",
      postalCode: "25159",
      addressCountry: "ID",
    },
    sameAs: [siteConfig.instagramUrl],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      email: siteConfig.email,
      areaServed: ["ID", "SA", "CN", "MY", "SG", "EU"],
      availableLanguage: ["Indonesian", "English"],
    },
  };

  return (
    <html lang="id" suppressHydrationWarning className={cn("font-sans", geist.variable)}>
      <body className="flex min-h-screen flex-col bg-canvas font-sans text-ink-primary antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <AppProviders>
          <a href="#main-content" className="skip-link">
            Lewati ke konten utama
          </a>
          <PillNavbar />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
          <FloatingWA />
        </AppProviders>
      </body>
    </html>
  );
}
