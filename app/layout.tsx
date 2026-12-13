import type { Metadata } from "next";
import localFont from "next/font/local";

import { Suspense } from "react";

import { CookieConsent } from "@/components/CookieConsent";
import { LanguageProvider } from "@/components/LanguageProvider";
import { MetaPixel, MetaPixelEvents } from "@/components/MetaPixel";
import { siteConfig } from "@/data/site";

// Identidade Dépayser: Poppins (títulos) + Inter (textos) — auto-hospedadas.
const poppins = localFont({
  variable: "--font-poppins",
  display: "swap",
  src: [
    { path: "./fonts/poppins-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "./fonts/poppins-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "./fonts/poppins-latin-700-normal.woff2", weight: "700", style: "normal" },
    { path: "./fonts/poppins-latin-800-normal.woff2", weight: "800", style: "normal" },
  ],
});

const inter = localFont({
  variable: "--font-inter",
  display: "swap",
  src: [
    { path: "./fonts/inter-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/inter-latin-400-italic.woff2", weight: "400", style: "italic" },
    { path: "./fonts/inter-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "./fonts/inter-latin-600-normal.woff2", weight: "600", style: "normal" },
  ],
});

import "./globals.css";
import "../styles/navigation.css";
import "../styles/sections.css";
import "../styles/sticky.css";
import "../styles/brand.css";
import "../styles/academy.css";
import "../styles/responsive.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.domain),
  title: {
    default: "Dépayser Academy",
    template: "%s | Dépayser",
  },
  description:
    "A frente de educação e serviços do movimento Dépayser para empresários lusófonos na Europa — uma jornada de transformação 360°.",
  openGraph: {
    title: "Dépayser Academy",
    description: "Transformar talento em autoridade e marcas comuns em marcas memoráveis.",
    url: siteConfig.domain,
    siteName: "Dépayser",
    locale: "pt_BR",
    type: "website",
    images: ["/images/og-academy.png"],
  },
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: "Dépayser Academy",
  url: siteConfig.domain,
  image: `${siteConfig.domain}/images/og-academy.png`,
  description:
    "Educação e serviços para empresários e empreendedores da comunidade lusófona na Europa: gestão, marketing, comunicação e imagem em uma jornada 360°.",
  email: siteConfig.email,
  sameAs: [siteConfig.instagram],
  address: { "@type": "PostalAddress", addressLocality: "Paris", addressCountry: "FR" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${poppins.variable} ${inter.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <MetaPixel />
        <Suspense fallback={null}>
          <MetaPixelEvents />
        </Suspense>
        <LanguageProvider>
          {children}
          <CookieConsent />
        </LanguageProvider>
      </body>
    </html>
  );
}
