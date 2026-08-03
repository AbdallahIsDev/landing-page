# Keystone — Premium Landing Page

A production-ready, single-page marketing site for **Keystone**, a fictional
B2B SaaS "project intelligence" platform for commercial construction teams.
Built as an agency-grade landing page: Vite + React 19 + TypeScript,
Tailwind CSS v4 (CSS-first), GSAP + ScrollTrigger, Framer Motion, Lenis and a
lazy-loaded React Three Fiber hero moment.

## Quick start

```bash
npm install
npm run dev       # http://localhost:5173
```

Production build and preview:

```bash
npm run build     # type-checks (tsc -b) then bundles to dist/
npm run preview
```

Quality gates:

```bash
npm run typecheck
npm test          # jsdom smoke + interaction suite (6 tests)
```

No environment variables are required. Static-export friendly: no server
dependencies; `vite build` output deploys to Vercel/Netlify as-is.

## Project overview

The page follows the full premium skeleton — nav, asymmetric hero with a
scroll-reactive 3D "site twin" point cloud, client-logo marquee, bento
feature grid, browser-framed product showcase, how-it-works, animated
stat counters, testimonials, pricing with billing toggle, FAQ accordion,
validated lead-capture CTA and a sitemap footer. Every interaction layer is
explicit: GSAP owns scroll choreography (SplitText reveals, parallax,
counters), Framer Motion owns component state (nav, accordion, pricing
toggle, form states, magnetic buttons), Lenis smooth-scrolls and stays
synced to ScrollTrigger, and the R3F canvas is lazy-loaded, DPR-capped and
paused off-screen. `prefers-reduced-motion` is respected end-to-end.

## Where to swap in real assets

All photo/illustration/logo slots are **deliberately labeled placeholders**
rendered in the design system's own grid/hatch language — search the code
for `ASSET-` to find every slot. See **[ASSET_MANIFEST.md](./ASSET_MANIFEST.md)**
for the full table: per-slot dimensions, style briefs and sourcing guidance
(Unsplash/Pexels search terms or "commission/generate").

Key slots: `ASSET-01` site photography (HowItWorks), `ASSET-02` hero 3D
poster fallback, `ASSET-03` live site-map view (Showcase), `ASSET-09` OG
image. All client "logos" in the marquee are icon + wordmark lockups drawn
from the Hugeicons stroke-rounded set — replace with real logo SVGs in
`src/components/sections/LogoBar.tsx`.

All copy lives in **`src/data/content.ts`** — edit copy without touching
components. The design system lives in **`src/styles/theme.css`** (Tailwind
v4 `@theme` tokens: colors, type scale, radii, shadows, motion).

## Icons

Hugeicons **Stroke Rounded** via the official packages
(`@hugeicons/react` renderer + `@hugeicons/core-free-icons` data).
Every icon flows through `src/components/ui/Icon.tsx` with a fixed stroke
width so the page reads as one icon family. If an icon is missing from the
set, it's noted in BUILD_SUMMARY.md rather than substituted.

## Environment variables

None. (`.env.example` intentionally omitted — there is nothing to configure.)

## Design decisions & process notes

Read **BUILD_SUMMARY.md** for the full agency-style handover: section
wiring, design system reference, animation ownership map, assumptions,
and known follow-ups before publishing.
