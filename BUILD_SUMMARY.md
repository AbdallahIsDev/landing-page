# BUILD SUMMARY — Keystone Landing Page

*Handover document. Read this before touching the codebase.*

---

## 0. Inputs received — IMPORTANT

The brief described attached screenshots of premium UI sections. **No
screenshots were present in the workspace** (the repository contained only a
git skeleton). Per the brief's own Phase 3 fallback ("if a given section has
no matching screenshot, design it yourself from scratch"), every section was
designed cold at the same quality bar, against one explicit brand assumption
(§3). Nothing was "left missing a limb" — the full 11-section skeleton is
built. If screenshots arrive later, map them onto the section slots below;
the design system is tokenized precisely so a swap is a local change, not a
redesign.

---

## 1. Sections — final order, and their wiring

| # | Section | Component | Built from source image | Notes |
|---|---------|-----------|------------------------|-------|
| 1 | Scroll progress bar | `layout/ScrollProgress` | — | 3px clay reading bar, spring-smoothed |
| 2 | Navbar | `layout/Navbar` | — | Sticky, shrinks + gains backdrop on scroll; full-screen ink mobile menu with staggered links, scroll-lock, Escape to close |
| 3 | Hero | `sections/Hero` + `sections/hero/HeroCanvas` | — | Asymmetric 7/5 split; editorial headline; **3D site-twin point cloud** (lazy R3F); micro-proof row; scroll-out parallax |
| 4 | Social proof | `sections/LogoBar` | — | Client-wordmark marquee (CSS, pauses on hover, degrades gracefully) |
| 5 | Features (bento) | `sections/Features` | — | 6 cells with real hierarchy: flagship Schedule Guard AI (with live "Daily board" mock), one dark rhythm cell, 3 standard cells, full-width offline strip |
| 6 | Product showcase | `sections/Showcase` | — | Hand-built dashboard mock in a browser frame (no stock "laptop render"), two parallax floating cards, GSAP depth layers |
| 7 | How it works | `sections/HowItWorks` | — | 3 numbered steps on a ruled connector + ASSET-01 photo slot + "4 days to first live report" chip |
| 8 | Stats band | `sections/Stats` | — | Dark ink band; GSAP counters (38%, 12h, 4.2M, 99.98%) |
| 9 | Testimonials | `sections/Testimonials` | — | Editorial featured quote + 3-card grid (one dark card) + metric strip |
| 10 | Pricing | `sections/Pricing` | — | 3 tiers, animated monthly/annual toggle (layoutId pill + price swap), hard-offset shadow on the featured tier |
| 11 | FAQ | `sections/Faq` + `ui/AccordionItem` | — | Single-open accordion, keyboard arrows/Home/End, animated height |
| 12 | Final CTA | `sections/FinalCta` | — | Ink band, giant outlined watermark, RHF+Zod validated lead form with animated success state |
| 13 | Footer | `layout/Footer` | — | Brand + Field Notes newsletter, 4 link columns, socials, legal bar, back-to-top |

## 2. Sections cut or merged

Nothing to cut — with no source screenshots there was no duplication to
resolve. The one deliberate merge: **social proof** exists once (LogoBar),
not again as a hero strip; the hero carries only a compact micro-proof row
(avatars + G2 rating) so the two trust moments don't repeat.

## 3. Assumptions (brand / product / audience)

- **Product:** *Keystone* — B2B SaaS "project intelligence" for commercial
  construction (GCs, owners, specialty contractors). Assumed because the
  full default skeleton (bento features, dashboard showcase, tiered pricing,
  FAQ about integrations/security) maps cleanly onto a B2B platform, and
  construction is a domain where premium, non-generic design stands out.
- **Audience:** VPs of operations, project managers, superintendents.
  Tone: confident, concrete, field-tested — no startup fluff ("Measured,
  not marketed"; "Live in a week. Not a quarter.").
- **Brand name:** placeholder; swap in `src/data/content.ts` (`brand`).
- **All copy is original and specific** (no Lorem Ipsum anywhere): features
  reference RFIs, float, change orders, punch lists; testimonials read like
  real field voices; FAQ answers are technically concrete.

## 4. Design system reference

Defined once in `src/styles/theme.css` (Tailwind v4 `@theme`).

**Palette** (warm "ink + clay + brass on bone" — deliberately not an
indigo/violet AI palette):

| Token | Hex | Role |
|---|---|---|
| `--color-bone` | `#F4EFE5` | Page background |
| `--color-paper` | `#FDFBF6` | Raised card surface |
| `--color-ash` / `--color-line` | `#E3DBC8` | Hairlines on light |
| `--color-smoke` | `#6E675A` | Muted body text on light |
| `--color-ink-950…50` | `#12100D → #EFEAE0` | Warm charcoal scale (text, dark surfaces) |
| `--color-clay-500` | `#C94E1D` | Primary accent (burnt clay/terracotta) |
| `--color-brass-500` | `#A87B3D` | Secondary accent (star ratings, eyebrows) |
| `--color-muted-dark` | `#A99F8D` | Muted text on dark |

**Type:** `--font-head: 'Space Grotesk'` (display; 500–700, tight tracking
`-0.035em` at display size) + `--font-body: 'Inter'` (body/UI). Self-hosted
via `@fontsource/*` with `font-display: swap` — no FOUC. Scale: caption
12px/uppercase/+0.16em → base 16/1.7 → lead 18/1.65 → h3 24 → h2 fluid
28–40 → display fluid 41–74px (≈1.25 modular ratio).

**Spacing:** 4px base; sections `py-24 lg:py-32`; containers `max-w-7xl` +
`px-5 sm:px-8`; card padding 28–36px.

**Radius:** 6/10/14/20/28 (xs→xl); buttons 10px, cards 14–20px, pills full.

**Shadows:** ambient `--shadow-card` / `--shadow-lift`, plus the signature
**hard-offset shadow** (`5px 5px 0` ink, clay or bone variants) on buttons,
the featured pricing tier, nav-active sidebar item and the CTA card —
this is the recurring motif that makes the page feel bespoke.

**Signature motifs carried through the page:** hard-offset shadows; brass
eyebrow rules; paper grain overlay (3.5% noise, fixed); construction-grid
patterns in mock UIs and placeholders; uppercase caption labels; numbered
process steps; outlined watermark type in CTA band and step numerals.

## 5. Animation & tech decisions

| Layer | Owns | Deliberately excluded |
|---|---|---|
| **GSAP + ScrollTrigger + SplitText** | Hero entrance timeline (char-level), section-title word reveals, showcase parallax (3 depth layers), stats counters, scroll-out hero drift | split-type package — GSAP SplitText is included free in gsap 3.15 and is the same engine |
| **Framer Motion** | Navbar shrink + mobile menu, pricing toggle (layoutId) + price swap, accordion height, form success state, magnetic hero CTA, reveal/stagger wrappers, scroll progress bar | — |
| **Lenis** | Smooth scroll, driven by GSAP ticker, synced to ScrollTrigger (`lenis.on('scroll', ScrollTrigger.update)`) | — |
| **React Three Fiber + drei** | Hero "site twin": 22k-point noise terrain + abstract volumes + wireframe ghost tower, drei `Float` + `ContactShadows` | 3D *was* used — justified: the brand is construction/physical-world, so a stylized digital-twin point cloud is on-concept, not decoration |
| **RHF + Zod** | Lead-capture + newsletter forms | — |
| **react-intersection-observer** | — | Framer Motion's `useInView`/`whileInView` covers it with fewer deps |

**3D performance guardrails:** lazy `import()` (separate `three` chunk),
DPR capped at 1.6, render loop pauses when the panel leaves the viewport,
static poster fallback under reduced motion, and an error boundary that
swaps in the poster if WebGL is unavailable.

**Motion philosophy:** nothing animates without a reason; every section has
a *different* entrance (chars vs words vs clip-path vs counters vs parallax)
— no uniform fade-up; hover states throughout (magnetic CTA, card lifts,
animated underlines, marquee pause, accordion chevron rotation). All
animation bails early under `prefers-reduced-motion`; content is never
hidden in CSS waiting for JS.

## 6. Asset manifest

See **ASSET_MANIFEST.md** (delivered alongside this file).

## 7. Known follow-ups before publishing

1. **ASSET-01 → ASSET-09:** drop real photography/OG image into the labeled
   slots (manifest has exact briefs). The page is designed to look complete
   without them, but real site photography adds the last 10%.
2. **Brand name is a placeholder** (`Keystone`) — one-line swap in
   `src/data/content.ts`.
3. **Client logos** in the marquee are icon lockups — replace with real
   logo SVGs (same component).
4. **Wire the CTA form** to the CRM endpoint (`FinalCta.tsx` `onSubmit`) and
   add a honeypot/spam gate before launch; newsletter in the footer is
   currently client-side only.
5. **GA4/Plausible + privacy banner** — not included (out of scope).
6. **Real browser pass:** this build was verified with `tsc`, a production
   build, and a 6-test jsdom suite (render, interactions, motion path).
   A final visual QA in Chrome/Safari/Firefox at 375px/768px/1440px is still
   recommended — particularly the R3F canvas and Lenis feel, which jsdom
   cannot validate.
7. **Accessibility sweep:** semantic structure, focus states, keyboard nav,
   ARIA and reduced-motion are implemented; run axe/lighthouse before ship.
