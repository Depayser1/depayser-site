"use client";

import { LangSwitcher } from "@/components/LangSwitcher";
import { useT } from "@/components/LanguageProvider";
import { Wordmark } from "@/components/Logo";
import { useDiagLink } from "@/components/useDiagLink";

export function NavAcademy() {
  const t = useT();
  const diag = useDiagLink();
  return (
    <header className="nav nav-academy">
      <div className="container nav-inner">
        <a className="brand" href="/" aria-label="Dépayser Academy">
          <Wordmark className="wm-nav" />
        </a>

        <nav className="nav-links" aria-label="Navegação principal">
          <LangSwitcher />
          <a href="#metodo">{t.nav.metodo}</a>
          <a href="#programas">{t.nav.programas}</a>
          <a href="#lideranca">{t.nav.lideranca}</a>
          <a href="#faq">{t.nav.faq}</a>
          <a className="cta" href={diag} target="_blank" rel="noreferrer">
            {t.nav.cta}
          </a>
        </nav>
      </div>
    </header>
  );
}
