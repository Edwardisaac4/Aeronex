# 05 — Hero Slider Copy Update from Company Profile 2026

## Goal

Replace all placeholder and mock text in the homepage Hero Slider (`content/home.ts`) with authentic, verified copy drawn directly from the official **Aeronex Integrated Service Ltd 2026 Company Profile**, reflecting the company's registered scope across integrated logistics, aviation support, and strategic procurement.

## What I Read

- `AGENTS.md`: Sections 1, 3, 7, 8, 9, 11, 12, 14, and Appendix A and B.
- `Aeronex Company Profile 2026` (Pages 1, 2, 6, 7, 8, 9, 10).
- `content/home.ts`, `types/home.ts`, `app/_components/hero-slider.tsx`, `app/opengraph-image.tsx`.

## Code Inspected

| Path | Status |
|---|---|
| `content/home.ts` | Contains `HERO` and `HERO_SLIDES` (currently uses mock copy for AOG and GSSA). |
| `types/home.ts` | Defines `HeroSlide`, `HeroSlideCta`, `HeroSlideTelemetry`, `HeroImage`. |
| `app/_components/hero-slider.tsx` | Renders `overline`, `goldWord`, `restOfTitle`, `standfirst`, and CTA buttons. |
| `app/opengraph-image.tsx` | Uses `HERO.title` for OG generation. |

## Decisions and Assumptions

1. **Zero Mock Copy:** Replace all invented/ad-hoc phrasing with verbatim statements from the 2026 Company Profile.
2. **Slide Architecture (3 Core Capabilities):**
   - **Slide 1 (Logistics & Supply Chain):** Anchored on Company Profile Pages 1, 2 & 7. Tagline *"Integrated solutions. Delivering excellence across borders."* and end-to-end supply chain coordination.
   - **Slide 2 (Aviation & Travel Support):** Anchored on Company Profile Pages 2, 8 & 9. Highlights operational discipline, ISBAH standards, 24/7 AOG expediting, and travel logistics from MMIA.
   - **Slide 3 (Strategic Procurement & Contracting):** Anchored on Company Profile Pages 2, 7 & 9. Emphasizes disciplined sourcing, technical equipment supply, and accountable project execution.
3. **Typography & Layout Contract:** Preserve `goldWord` + `restOfTitle` splitting to maintain the high-contrast luxury styling in `app/_components/hero-slider.tsx`.
4. **Photography Assets:** Retain the high-resolution imagery currently in `public/images/`.

## Files to Touch

- `content/home.ts`: Update `HERO` and `HERO_SLIDES` records.

## Requirements

1. Zero TypeScript errors on `npm run typecheck`.
2. Zero ESLint warnings on `npm run lint`.
3. Clean build verification with `npm run build`.
4. All copy must match the verified corporate profile without speculative claims.

## Acceptance Criteria

- [ ] Slide 1 headline and standfirst articulate Aeronex's integrated logistics positioning from Page 2 and 7.
- [ ] Slide 2 headline articulates operational discipline, AOG expediting, and travel support from Page 8 and 9.
- [ ] Slide 3 headline articulates strategic procurement and contracting from Page 7 and 9.
- [ ] `HERO.title` remains concise and compatible with OpenGraph image generation.
- [ ] Keyboard navigation, mobile touch swipe, and auto-advance in `hero-slider.tsx` function seamlessly with the updated content.

## Checks to Run

```bash
npm run typecheck
npm run lint
npm run build
```

## Manual Test Steps

1. Start dev server: `npm run dev`.
2. Open `http://localhost:3000`.
3. Verify each slide renders the new verified copy cleanly on desktop (1440px) and mobile (375px).
4. Verify gold accent text (`goldWord`) renders with proper spacing before `restOfTitle`.
5. Verify slide buttons navigate to `/services`, `/contact`, `/services/aviation-support`, and `/compliance`.
