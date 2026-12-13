"use client";

import { useT } from "@/components/LanguageProvider";
import { Wordmark } from "@/components/Logo";
import { siteConfig } from "@/data/site";

export function Footer() {
  const t = useT();
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <Wordmark className="wm-footer" />
          <p className="footer-tagline">{t.footer.tagline}</p>
        </div>
        <div>
          <strong>{t.footer.contato}</strong>
          <p>
            <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
            <br />
            <a href={`https://wa.me/${siteConfig.whatsappRaw}`} target="_blank" rel="noreferrer">
              {siteConfig.whatsappDisplay}
            </a>
          </p>
        </div>
        <div>
          <strong>{t.footer.redes}</strong>
          <p>
            <a href={siteConfig.instagram} target="_blank" rel="noreferrer">
              {siteConfig.instagramLabel}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
