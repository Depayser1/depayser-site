"use client";

import { useT } from "@/components/LanguageProvider";
import { siteConfig } from "@/data/site";

/** Link do WhatsApp business com a mensagem de "agendar diagnóstico" no idioma ativo. */
export function useDiagLink() {
  const t = useT();
  return `https://wa.me/${siteConfig.whatsappRaw}?text=${encodeURIComponent(t.common.waMsg)}`;
}
