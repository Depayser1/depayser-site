"use client";

import { useEffect, useState } from "react";

import { useT } from "@/components/LanguageProvider";
import { useDiagLink } from "@/components/useDiagLink";

/** Botão flutuante "Agendar diagnóstico" (WhatsApp). Some no topo, nas seções de CTA e no rodapé. */
export function StickyCta() {
  const t = useT();
  const diag = useDiagLink();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const scrolledPastHero = window.scrollY > 700;
      const isInView = (el: Element | null) => {
        if (!el) return false;
        const rect = el.getBoundingClientRect();
        return rect.top < window.innerHeight * 0.85 && rect.bottom > 0;
      };
      const blocked =
        isInView(document.getElementById("comecar")) || isInView(document.querySelector("footer"));
      setVisible(scrolledPastHero && !blocked);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <a
      className={`sticky-cta${visible ? " is-visible" : ""}`}
      href={diag}
      target="_blank"
      rel="noreferrer"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
    >
      <span className="sticky-cta-label">{t.common.stickyLabel}</span>
      <span className="sticky-cta-arrow" aria-hidden="true">
        →
      </span>
    </a>
  );
}
