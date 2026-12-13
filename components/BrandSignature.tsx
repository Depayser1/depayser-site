"use client";

import { useT } from "@/components/LanguageProvider";
import { Monogram } from "@/components/Logo";

export function BrandSignature() {
  const t = useT();
  return (
    <section className="brand-signature" aria-label="Dépayser">
      <div className="container brand-signature-inner">
        <div className="brand-stamp">
          <Monogram className="mono-stamp" />
        </div>
        <p className="brand-signature-phrase">{t.brand.phrase}</p>
        <p className="brand-signature-sub">{t.brand.sub}</p>
      </div>
    </section>
  );
}
