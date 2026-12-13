# CLAUDE.md — Dépayser Academy (site)

Contexto para o Claude Code. Responda ao Ricardo em **português**. Ele é Diretor de Marketing da Dépayser, não é desenvolvedor: explique de forma simples e curta.

> Contexto completo de marca/negócio (fora do repo): `~/Downloads/depayser-conference-paris-2026/_brief/HANDOFF-DEPAYSER.md`

## O que é

Site institucional da **Dépayser Academy** (www.depayseracademy.com): escola/mentorias de desenvolvimento humano e comunicação para lusófonos na Europa (Paris).
O evento **Dépayser Conference Paris 2026 (18/10/2026) já aconteceu**. A página `/conference` agora redireciona (308) para a home. O CTA principal do site é **"Agendar diagnóstico"** via WhatsApp.

## Stack e comandos

- Next.js 15.5 (App Router) · React 19 · TypeScript · CSS puro (sem Tailwind)
- `npm install` · `npm run dev` · `npm run build`
- Deploy: **Vercel**, automático a cada push no GitHub `Depayser1/depayser-site` (branch main).
- O Ricardo faz commit/push **pelo GitHub Desktop**. Não faça push por conta própria; diga a ele quando é hora de commitar e sugira a mensagem.
- Antes de pedir commit: rode `npm run build` e confirme que passa.

## Estrutura

```
app/
  layout.tsx          fontes (next/font/local), metadata, JSON-LD EducationalOrganization, MetaPixel, LanguageProvider, CookieConsent
  page.tsx            home: NavAcademy → seções do Academy.tsx → BrandSignature → AcademyValues → Footer → StickyCta
  conference/page.tsx permanentRedirect("/")
  api/checkout/       rota Stripe antiga — INATIVA (mantida a pedido do Ricardo)
  fonts/              Poppins 500–800 + Inter 400/400i/500/600 (woff2 self-hosted)
  globals.css         tokens de cor/tipografia, .cta etc.
components/
  Academy.tsx         TODAS as seções da home (Hero, Concept, Who, Method, Programs, Leadership, Depy, Testimonials, Partners, Faq, Start, Values)
  NavAcademy.tsx, Footer.tsx, BrandSignature.tsx, StickyCta.tsx
  Logo.tsx            <Wordmark/> "dépayser." + "academy", <Monogram/> "dp."
  Icons.tsx           ícones SVG de traço
  useDiagLink.ts      link wa.me/33758127257 com mensagem traduzida (t.common.waMsg)
  LanguageProvider / LangSwitcher   i18n client-side (pt/fr/en), localStorage "dp_lang"
  MetaPixel.tsx       Pixel 1786509182494959, só carrega após consentimento
  CookieConsent.tsx   banner; localStorage "dp_consent", evento "dp-consent-granted"
  (Nav, Hero, Speakers, Schedule, Cart, Tickets, Countdown, Sponsor, KidsSpace, Venue, Faq, Journey... = legado do evento, sem uso)
data/
  i18n.ts             dicionário: const pt = {...}; type Dict = typeof pt; fr: Dict; en: Dict
  home.ts             testimonials[] (vazio) e DEPY_IMAGE (null)
styles/               navigation, sections, sticky, brand, academy, responsive
public/images/        fotos lider-watson/tiago/ricardo.png, og-academy.png, logos de parceiros
```

## Regras de i18n

Todo texto visível vai em `data/i18n.ts`, **nas 3 línguas** (pt, fr, en). Como `fr` e `en` são tipados como `typeof pt`, uma chave que falte quebra o build. Isso é proposital.

## Identidade visual (NOVA: preto + dourado)

- Cores (`app/globals.css`): `--ink #111111`, `--grafite #333333`, `--champagne #c49a44` (dourado), `--champagne-light #d6b264`, `--champagne-dark #8a6a2e` (dourado para texto em fundo claro, por contraste), `--ivory #f7f7f7`, `--paper #fff`, `--cream #f2eee7`, `--line #e6e6e6`.
- Tipografia: **Poppins** nos títulos (`--font-serif` aponta para Poppins, nome legado), **Inter** no texto (`--font-sans`).
- Logo em texto: "dépayser" + ponto dourado + "academy". **Não altere os arquivos de logo do Ricardo.**
- Tom: elegante, acolhedor, sem urgência falsa, sem promessas milagrosas, sem usar medo para vender.
- A identidade antiga (azul-noite #0B1122, Cormorant/Montserrat) foi **substituída**. Não volte a ela.

## Regras importantes

- **Depoimentos só reais.** Nunca invente depoimentos, números ou resultados. A seção some sozinha enquanto `testimonials` estiver vazio.
- Segredos (ex.: `STRIPE_SECRET_KEY`) só em env vars da Vercel, nunca no código.
- Pixel/analytics só depois do consentimento de cookies.
- Use `next/font/local` (o Google Fonts via next/font já falhou no build).
- Mentoria high-ticket não é vendida no site.

## Pendências

1. **Dépy (mascote):** quando chegar um PNG sem fundo, salvar em `public/images/depy.png` e definir `DEPY_IMAGE = "/images/depy.png"` em `data/home.ts`.
2. **Depoimentos reais:** adicionar em `data/home.ts` (`testimonials`).
3. **Confirmar com o Ricardo as respostas do FAQ** que foram deduzidas: preço "sob medida após diagnóstico", idioma português, os 5 programas tirados da apresentação.
4. Limpeza opcional: remover componentes do evento e `/api/checkout` (só com o OK dele).
5. As chaves antigas `conf.*` do i18n estão sem uso.

## Contatos usados no site

WhatsApp +33 7 58 12 72 57 (wa.me/33758127257) · suporte@depayseracademy.com · Instagram @depayser.academy
