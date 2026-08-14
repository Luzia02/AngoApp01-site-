# AngoAPPS — Soluções Digitais (Website)

## Original Problem Statement
Build the official sales-oriented landing page for AngoAPPS, an Angolan digital solutions
agency (websites, mobile apps, digital platforms). Goal: convert visitors into WhatsApp leads.
Frontend-only (no backend, no DB, no auth, no payments). Bilingual PT/EN. Premium, modern,
technological, Angola-focused. Contacts: WhatsApp https://wa.me/244959384015,
Instagram https://www.instagram.com/angoapps, email angoapps0@gmail.com.

## Architecture
- Frontend-only React (CRA + craco), TailwindCSS, shadcn/ui.
- Animation: framer-motion (scroll reveals, kinetic hero line reveal), lenis (smooth scroll),
  react-fast-marquee (value strip).
- i18n via React context (`/src/i18n.js`) — PT default + EN toggle.
- Data/constants in `/src/data/site.js` (WhatsApp helper `wa()`, contacts, 8 fictional demos).
- Single-page composition in `App.js`; sections under `/src/components/site/`.
- No backend/database used (per requirements).

## Design
Dark premium theme: ink `#060A11`, surface `#0C121E`, line `#1A2438`, cyan accent `#00E5FF`.
Fonts: Outfit (display) + Plus Jakarta Sans (body). AI-generated hero visuals + curated stock
imagery for demos. Guidelines at `/app/design_guidelines.json`.

## Implemented (2026-06)
- Sticky glass navbar + mobile menu, PT/EN toggle, WhatsApp CTA.
- Kinetic hero (masked line reveal, parallax visual, glow orb) with primary/secondary CTAs.
- Editorial marquee value strip.
- Value section (4 pillars, bento).
- Serviços (4 services, per-service WhatsApp CTAs).
- Demonstrações: 8 fictional Angolan business demo cards → rich interactive in-modal previews
  (mock browser, hero, features, CTA). Clearly labeled as fictional demos.
- Como Funciona (4 steps) with WhatsApp CTA.
- Por que a AngoAPPS (numbered manifesto list).
- Sobre Nós (Luanda imagery + Angola badge).
- Orçamento form → composes prefilled WhatsApp message and opens wa.me link (no backend).
- FAQ accordion (7 questions).
- Final CTA band + footer (giant wordmark, nav, contacts, © 2026) + floating WhatsApp button.
- SEO metadata + semantic headings; responsive (verified 390px & 1440px).

## Verified
curl-free frontend build passes; Playwright (Chromium) checks: all sections render, demo
dialog opens (desktop + mobile), mobile menu works, quote form composes correct WhatsApp URL,
hero/floating WhatsApp/Instagram/email links all point to correct destinations.

## Notes
- **Official logo pending**: client said the logo would be sent. A clean, on-brand typographic
  logo placeholder (`Logo.jsx`) is used and is trivially swappable for the official asset.

## Backlog / Next
- P1: Replace placeholder logo with official AngoAPPS logo (image) once provided.
- P2: Add favicon/OG image with brand logo.
- P2: Optional per-demo unique feature imagery.
- P2: Add subtle section anchor active-state in navbar.
