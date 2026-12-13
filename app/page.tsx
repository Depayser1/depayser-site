import type { Metadata } from "next";

import {
  AcademyConcept,
  AcademyDepy,
  AcademyFaq,
  AcademyHero,
  AcademyLeadership,
  AcademyMethod,
  AcademyPartners,
  AcademyPrograms,
  AcademyStart,
  AcademyTestimonials,
  AcademyValues,
  AcademyWho,
} from "@/components/Academy";
import { BrandSignature } from "@/components/BrandSignature";
import { Footer } from "@/components/Footer";
import { NavAcademy } from "@/components/NavAcademy";
import { StickyCta } from "@/components/StickyCta";

export const metadata: Metadata = {
  title: "Dépayser Academy — transformar talento em autoridade",
  description:
    "Educação e serviços para empresários lusófonos na Europa: gestão, marketing, comunicação e imagem em uma jornada de transformação 360°. Agende seu diagnóstico.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Dépayser Academy",
    description: "Transformar talento em autoridade e marcas comuns em marcas memoráveis.",
    url: "https://depayseracademy.com",
    siteName: "Dépayser",
    locale: "pt_BR",
    type: "website",
    images: ["/images/og-academy.png"],
  },
};

export default function HomePage() {
  return (
    <>
      <NavAcademy />
      <main>
        <AcademyHero />
        <AcademyConcept />
        <AcademyWho />
        <AcademyMethod />
        <AcademyPrograms />
        <AcademyLeadership />
        <AcademyDepy />
        <AcademyTestimonials />
        <AcademyPartners />
        <AcademyFaq />
        <AcademyStart />
      </main>
      <BrandSignature />
      <AcademyValues />
      <Footer />
      <StickyCta />
    </>
  );
}
