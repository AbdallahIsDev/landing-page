# ASSET MANIFEST — Keystone Landing Page

Every non-code asset the page needs. Slots are marked in the code with
`ASSET-xx` comments and rendered as designed placeholders (grid + hatch +
label) until real assets land. Sourcing guidance is written so a stock
search or an image-gen brief can be produced directly from it.

## Photos / imagery

| ID | Type | Where it goes | Dimensions / ratio | Style description | Sourcing guidance |
|----|------|---------------|--------------------|--------------------|-------------------|
| ASSET-01 | Photo | HowItWorks — right column, "Field-first, always" chip overlay | 4:5, portrait (~900×1125) | A superintendent walking a jobsite at golden hour, seen from behind/three-quarter; warm amber light, dust in the air, tower crane silhouette; grading warm + desaturated, film-like contrast; candid, documentary, no posing | Unsplash/Pexels: "construction superintendent site walk golden hour", "foreman hard hat evening site"; or commission |
| ASSET-02 | 3D scene (code) | Hero — right panel | Full panel (≈560×620 desktop) | Not a photo: the live "site twin" point cloud (22k points, ink/bone/clay palette) IS the asset, rendered in code. Poster fallback = labeled grid placeholder | Code-built; no sourcing needed. Poster: keep as-is or replace with a static hero render from the same scene |
| ASSET-03 | Illustration / live map | Showcase — "site map" tile inside dashboard mock | 16:9 tile (~380×130) | Top-down construction site plan: parcel outline, tower footprint, crane swing radius, colored trade zones; line-art on bone, clay/brass accents, blueprint feel | Commission a flat line-art site plan, or drop a real site photo with a clay map-pin |
| ASSET-04 | Logos ×8 | LogoBar marquee | Square mark + wordmark, each ≤ 160×40 | Currently drawn as Hugeicons mark + typographic wordmark lockups (Hartwell Builders, Vancouver Infra, Grupo Andino, Sitwell & Co, Northstar GC, Apex Civil, Baumgarten AG, Meridian JV) | Replace with real client logo SVGs (monochrome, ink-300 at rest) |
| ASSET-05 | Headshots ×4 | Testimonials — avatar initials (ME, DF, PR, TO) | 48px circles (featured 48px, grid 36px) | Currently initials-in-circle in brand tones. Real photos: warm natural light portraits, hard hats/field or office-casual, consistent warm grade | Unsplash: "construction manager portrait"; or commission 4 headshots |
| ASSET-06 | Icons | Whole page | 24×24 grid, stroke 1.75 | Hugeicons **Stroke Rounded** — installed via `@hugeicons/react` + `@hugeicons/core-free-icons`; registry in `src/components/ui/Icon.tsx` | Official package; no sourcing needed. NOTE: no stroke-rounded icons exist for "offline/wifi-off" (assembled from `smartphone` + `signal` + `wifi` instead) and "quote glyph" (typographic `"` used) — flagged per brief |
| ASSET-07 | Video | Hero — "Watch the 3-min field demo" CTA target | 16:9, ≤60s, 1080p | Field demo: superintendent logs progress on a phone, PM reviews the board, AI risk flag appears; shot like a documentary, warm grade, real jobsite audio + VO | Commission or screen-record a product walkthrough; currently the CTA scrolls to #method |
| ASSET-08 | Photo (optional) | Final CTA band background texture | Full-bleed | Deliberately NOT used — the CTA is pure typography on ink with grain; keeping it asset-free is a design decision | None |
| ASSET-09 | OG image | `public/og-placeholder.svg` (meta tag) | 1200×630 | Ink background, grid lines, keystone arch mark, "KEYSTONE / PROJECT INTELLIGENCE" wordmark — placeholder SVG already in brand style | Generate 1200×630 brand OG image; keep arch mark + palette |

## Placeholder convention

Every slot renders `Placeholder` (`src/components/ui/Placeholder.tsx`):
brand grid pattern + hatch, corner drafting ticks, and a visible label
(`ASSET-xx · description`) with a matching code comment, e.g.
`{/* ASSET-03: live site map view — drop a real site plan/photo here */}`.
Search the codebase for `ASSET-` to find every slot in seconds.
