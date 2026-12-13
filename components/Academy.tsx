"use client";

import Image from "next/image";

import { IconArrow, IconBook, IconCompass, IconHeart, IconPeople, IconSummit } from "@/components/Icons";
import { useT } from "@/components/LanguageProvider";
import { Monogram, Wordmark } from "@/components/Logo";
import { useDiagLink } from "@/components/useDiagLink";
import { DEPY_IMAGE, DEPY_VIDEO, testimonials } from "@/data/home";
import { siteConfig } from "@/data/site";

const PILLAR_ICONS = [IconCompass, IconPeople, IconBook, IconSummit];
const VALUE_ICONS = [IconCompass, IconPeople, IconBook, IconHeart];

/* ---------------- HERO ---------------- */
export function AcademyHero() {
  const t = useT();
  const diag = useDiagLink();
  return (
    <section className="ac-hero" id="inicio">
      <div className="container ac-hero-grid">
        <div className="ac-hero-copy">
          <div className="eyebrow">{t.hero.eyebrow}</div>
          <h1>
            {t.hero.titleA}
            <span className="gold">{t.hero.titleGold}</span>
            {t.hero.titleB}
          </h1>
          <p className="lead">{t.home.hero.lead}</p>
          <div className="ac-actions">
            <a className="cta" href={diag} target="_blank" rel="noreferrer">
              {t.common.diagnostico}
              <IconArrow className="cta-icon" />
            </a>
            <a className="cta outline" href="#programas">
              {t.common.verProgramas}
            </a>
          </div>
          <p className="ac-note">{t.home.hero.note}</p>
        </div>

        <div className="ac-hero-card">
          <span className="ac-card-tag">{t.home.hero.cardTag}</span>
          {DEPY_VIDEO ? (
            <video
              className="ac-hero-video"
              autoPlay
              muted
              playsInline
              preload="auto"
              poster={DEPY_VIDEO.poster}
              aria-label={t.home.depy.alt}
            >
              <source src={DEPY_VIDEO.webm} type="video/webm" />
              <source src={DEPY_VIDEO.mp4} type="video/mp4" />
            </video>
          ) : DEPY_IMAGE ? (
            <div className="ac-hero-depy">
              <Image src={DEPY_IMAGE} alt={t.home.depy.alt} fill sizes="(max-width: 900px) 80vw, 420px" priority />
            </div>
          ) : (
            <Wordmark className="wm-hero" />
          )}
          <div className="ac-manifesto">
            {t.home.hero.manifesto.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </div>
          <ul className="ac-pillars">
            {t.home.hero.pillars.map((label, i) => {
              const Icon = PILLAR_ICONS[i];
              return (
                <li key={label}>
                  <Icon className="ac-pillar-icon" />
                  <span>{label}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ---------------- CONCEITO ---------------- */
export function AcademyConcept() {
  const t = useT();
  return (
    <section className="section ac-concept" id="conceito">
      <div className="container">
        <div className="eyebrow">{t.concept.eyebrow}</div>
        <h2>
          {t.concept.titleA}
          <br /> {t.concept.titleB}
        </h2>
        <p className="lead">
          {t.concept.leadA}
          <em>{t.concept.leadEm}</em>
          {t.concept.leadB}
        </p>
        <div className="ac-etimo">
          {t.concept.etimo.map((e) => (
            <span key={e}>{e}</span>
          ))}
        </div>
        <p className="ac-quote">&ldquo;{t.concept.quote}&rdquo;</p>
      </div>
    </section>
  );
}

/* ---------------- QUEM SOMOS + NÚMEROS ---------------- */
export function AcademyWho() {
  const t = useT();
  return (
    <section className="section ac-who" id="academy">
      <div className="container ac-who-grid">
        <div>
          <div className="eyebrow">{t.who.eyebrow}</div>
          <h2 className="section-title">{t.who.title}</h2>
          <p className="lead">{t.who.lead1}</p>
          <p className="lead">{t.who.lead2}</p>
        </div>
        <div className="ac-stats">
          {t.home.stats.map((s) => (
            <div className="ac-stat" key={s.label}>
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </div>
          ))}
          <p className="ac-countries">{t.proof.countries}</p>
        </div>
      </div>
    </section>
  );
}

/* ---------------- MÉTODO ---------------- */
export function AcademyMethod() {
  const t = useT();
  const m = t.home.method;
  return (
    <section className="section ac-dark ac-method" id="metodo">
      <div className="container">
        <div className="ac-head">
          <div className="eyebrow">{m.eyebrow}</div>
          <h2 className="section-title">{m.title}</h2>
          <p className="lead">{m.lead}</p>
        </div>
        <ol className="ac-steps">
          {m.steps.map((s) => (
            <li className="ac-step" key={s.n}>
              <span className="ac-step-n">{s.n}</span>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------------- PROGRAMAS ---------------- */
export function AcademyPrograms() {
  const t = useT();
  const diag = useDiagLink();
  const p = t.home.programs;
  return (
    <section className="section ac-programs" id="programas">
      <div className="container">
        <div className="ac-head">
          <div className="eyebrow">{p.eyebrow}</div>
          <h2 className="section-title">{p.title}</h2>
          <p className="lead">{p.lead}</p>
        </div>
        <div className="ac-program-grid">
          {p.items.map((item, i) => (
            <article className="ac-program" key={item.title}>
              <span className="ac-program-n">{String(i + 1).padStart(2, "0")}</span>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
              <ul>
                {item.list.map((li) => (
                  <li key={li}>{li}</li>
                ))}
              </ul>
            </article>
          ))}
          <article className="ac-program ac-program-cta">
            <Monogram className="mono-sm" />
            <h3>{p.ctaTitle}</h3>
            <p>{p.ctaText}</p>
            <a className="cta gold" href={diag} target="_blank" rel="noreferrer">
              {t.common.diagnostico}
              <IconArrow className="cta-icon" />
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}

/* ---------------- LIDERANÇA ---------------- */
export function AcademyLeadership() {
  const t = useT();
  const leaders = [
    { name: "Watson Sartor", role: t.leaders.roles.watson, img: "/images/lider-watson.png", items: t.leaders.watson },
    { name: "Tiago Allaion", role: t.leaders.roles.tiago, img: "/images/lider-tiago.png", items: t.leaders.tiago },
    { name: "Ricardo Carvalho", role: t.leaders.roles.ricardo, img: "/images/lider-ricardo.png", items: t.leaders.ricardo },
  ];
  return (
    <section className="section ac-leaders" id="lideranca">
      <div className="container">
        <div className="ac-head">
          <div className="eyebrow">{t.leaders.eyebrow}</div>
          <h2 className="section-title">{t.leaders.title}</h2>
        </div>
        <div className="ac-leader-grid">
          {leaders.map((l) => (
            <article className="ac-leader" key={l.name}>
              <div className="ac-leader-photo">
                <Image src={l.img} alt={l.name} fill sizes="(max-width: 900px) 100vw, 33vw" />
              </div>
              <div className="ac-leader-body">
                <h3>{l.name}</h3>
                <div className="ac-leader-role">{l.role}</div>
                <ul>
                  {l.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- DÉPY ---------------- */
export function AcademyDepy() {
  const t = useT();
  const d = t.home.depy;
  return (
    <section className="section ac-depy" id="depy">
      <div className="container ac-depy-grid">
        <div className="ac-depy-visual">
          {DEPY_IMAGE ? (
            <Image src={DEPY_IMAGE} alt={d.alt} fill sizes="(max-width: 900px) 90vw, 480px" />
          ) : (
            <Monogram className="mono-xl" />
          )}
        </div>
        <div>
          <div className="eyebrow">{d.eyebrow}</div>
          <h2 className="section-title">{d.title}</h2>
          <p className="lead">{d.p1}</p>
          <p className="lead">{d.p2}</p>
          <p className="ac-depy-quote">{d.quote}</p>
        </div>
      </div>
    </section>
  );
}

/* ---------------- DEPOIMENTOS (só aparece com depoimentos reais) ---------------- */
export function AcademyTestimonials() {
  const t = useT();
  if (testimonials.length === 0) return null;
  return (
    <section className="section ac-testimonials" id="depoimentos">
      <div className="container">
        <div className="ac-head">
          <div className="eyebrow">{t.home.testimonials.eyebrow}</div>
          <h2 className="section-title">{t.home.testimonials.title}</h2>
        </div>
        <div className="ac-testimonial-grid">
          {testimonials.map((item) => (
            <figure className="ac-testimonial" key={item.name}>
              <blockquote>&ldquo;{item.quote}&rdquo;</blockquote>
              <figcaption>
                {item.photo && (
                  <span className="ac-testimonial-photo">
                    <Image src={item.photo} alt={item.name} fill sizes="48px" />
                  </span>
                )}
                <span>
                  <strong>{item.name}</strong>
                  {item.role && <small>{item.role}</small>}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- PARCEIROS ---------------- */
export function AcademyPartners() {
  const t = useT();
  return (
    <section className="section ac-partners">
      <div className="container">
        <div className="eyebrow">{t.partners.eyebrow}</div>
        <h2 className="section-title">{t.partners.title}</h2>
        <div className="ac-partner-row">
          <span>Lagoinha</span>
          <span>Lumny</span>
          <span>Seeds</span>
          <span>Social do Imigrante</span>
          <span>Maison Rebuli</span>
          <span>Bárbara Oliveira</span>
        </div>
      </div>
    </section>
  );
}

/* ---------------- FAQ ---------------- */
export function AcademyFaq() {
  const t = useT();
  const diag = useDiagLink();
  const f = t.home.faq;
  return (
    <section className="section ac-faq" id="faq">
      <div className="container ac-faq-grid">
        <div className="ac-faq-side">
          <div className="eyebrow">{f.eyebrow}</div>
          <h2 className="section-title">{f.title}</h2>
          <a className="cta" href={diag} target="_blank" rel="noreferrer">
            {t.common.diagnostico}
            <IconArrow className="cta-icon" />
          </a>
        </div>
        <div className="ac-faq-list">
          {f.items.map((item) => (
            <details className="ac-faq-item" key={item.q}>
              <summary>
                <span>{item.q}</span>
                <span className="ac-faq-icon" aria-hidden="true" />
              </summary>
              <p>{item.a}</p>
            </details>
          ))}
          <details className="ac-faq-item">
            <summary>
              <span>{f.contactQ}</span>
              <span className="ac-faq-icon" aria-hidden="true" />
            </summary>
            <p>
              {f.contactPre}
              <a href={`https://wa.me/${siteConfig.whatsappRaw}`} target="_blank" rel="noreferrer">
                {siteConfig.whatsappDisplay}
              </a>
              {f.contactMid}
              <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
              {f.contactSuf}
            </p>
          </details>
        </div>
      </div>
    </section>
  );
}

/* ---------------- COMO COMEÇAR / CTA FINAL ---------------- */
export function AcademyStart() {
  const t = useT();
  const diag = useDiagLink();
  return (
    <section className="section ac-dark ac-start" id="comecar">
      <div className="container">
        <div className="ac-head ac-head-center">
          <div className="eyebrow">{t.start.eyebrow}</div>
          <h2 className="section-title">{t.start.title}</h2>
        </div>
        <div className="ac-start-steps">
          {t.start.steps.map((s) => (
            <div className="ac-start-step" key={s.n}>
              <span>{s.n}</span>
              <h4>{s.title}</h4>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
        <div className="ac-start-actions">
          <a className="cta gold" href={diag} target="_blank" rel="noreferrer">
            {t.common.diagnostico}
            <IconArrow className="cta-icon" />
          </a>
        </div>
      </div>
    </section>
  );
}

/* ---------------- FAIXA DE VALORES ---------------- */
export function AcademyValues() {
  const t = useT();
  return (
    <section className="ac-values" aria-label="Dépayser">
      <div className="container ac-values-row">
        {t.home.values.map((v, i) => {
          const Icon = VALUE_ICONS[i];
          return (
            <div className="ac-value" key={v}>
              <Icon className="ac-value-icon" />
              <span>{v}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
