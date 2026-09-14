# 04 — Home Page UI Overhaul

## Goal

Execute a complete, high-end visual overhaul of the **Aeronex** homepage (`app/page.tsx`), elevating it from a sparse wireframe layout to an authoritative, ultra-premium aviation logistics experience, while keeping 100% of the existing textual content, service definitions, facts, and regulatory constraints intact.

## What I Read

- `AGENTS.md`: Sections 1, 3, 5, 7, 8, 9, 10, 11, 12, 13, 14, and Appendix A and B.
- `design/DESIGN (1).md`: Aeronex Strategic Identity tokens and architectural principles.
- `content/home.ts`, `content/services/index.ts`, `lib/constants.ts`.
- `app/page.tsx`, `app/globals.css`, and all files in `app/_components/`.

## Code Inspected

| Path | Status |
|---|---|
| `app/_components/` | `hero.tsx`, `hero-slider.tsx`, `credential-strip.tsx`, `services-grid.tsx`, `proof-grid.tsx`, `aog-band.tsx`, `quote-band.tsx`. |
| `components/system/` | `service-card.tsx`, `card.tsx`, `button.tsx`, `section-header.tsx`, `status-dot.tsx`, `icons.tsx`. |
| `components/layout/` | `header.tsx`, `footer.tsx`, `mobile-nav.tsx`. |
| `public/` | Empty directory — no images currently exist. |
| `package.json` | GSAP is installed; `lucide-react` and `framer-motion` to be added. |

## Decisions and Assumptions

1. **Strictly Zero Copy Changes:** All headlines, overlines, descriptions, service slugs, reference codes (`AER-01` to `AER-06`), RC numbers, and compliance notices are preserved verbatim.
2. **Library Additions:** Install `lucide-react` (for precision 1px/1.25px line stroke aeronautical icons) and `framer-motion` (for smooth tab transitions, micro-hover states, and HUD widgets).
3. **High-Definition Photography:** Replace empty wireframe CSS boxes in the hero with photorealistic, high-resolution WebP images of MMIA cargo operations, aircraft hangars, and AOG dispatch.
4. **Contrast & Accessibility (WCAG AA):** Maintain 100% WCAG AA compliance by using dark gradient overlays behind text on photography and maintaining navy on gold / white on navy text rules.

## Files to Touch

- `package.json`: Install `lucide-react` and `framer-motion`.
- `public/images/`: Add hero photography assets (`hero-cargo-freighter.webp`, `hero-hangar-interior.webp`, `hero-aog-dispatch.webp`).
- `content/home.ts`: Link hero slides to real generated photography assets.
- `app/globals.css`: Add subtle luxury gradients, radar keyframes, and hairline utilities.
- `components/layout/header.tsx`: Airport telemetry bar and frosted glassmorphism navigation.
- `app/_components/hero.tsx`: Enhanced coordinates HUD, live operations badge, and action cluster.
- `app/_components/hero-slider.tsx`: Progress bar tab indicators, smooth crossfades, and glassmorphic caption panels.
- `app/_components/credential-strip.tsx`: Telemetry flight console styling with status pulse and icons.
- `components/system/service-card.tsx`: High-contrast engineering specification cards with custom icons and scope tags.
- `app/_components/proof-grid.tsx`: Watermark numbering and architectural proof cards.
- `app/_components/aog-band.tsx`: High-urgency AOG emergency rapid response terminal.
- `app/_components/quote-band.tsx`: Expedited rate request console.

## Requirements

1. Zero TypeScript errors on `npm run typecheck`.
2. Zero ESLint warnings on `npm run lint`.
3. Flawless responsive behavior across desktop (1440px), tablet (768px), and mobile (375px).
4. No text changes to any existing company facts or regulatory statements.

## Acceptance Criteria

- [ ] Real cinematic aviation photography loads smoothly in the hero slider.
- [ ] Numbered tabs feature animated progress indicators.
- [ ] Telemetry header displays crisp coordinates and airport indicators.
- [ ] All 6 service cards render dedicated precision icons and distinct engineering spec layouts.
- [ ] AOG band conveys 24/7 urgent emergency readiness with live pulse and instant dispatch options.
- [ ] Full keyboard navigation and reduced-motion support remain intact.

## Checks to Run

```bash
npm run typecheck
npm run lint
npm run build
```

## Manual Test Steps

1. Start dev server and load `http://localhost:3000`.
2. Verify hero photography rotates cleanly every 7 seconds, pauses on hover, and responds to keyboard arrow keys.
3. Test service cards hover effects and verify navigation to `/services/[slug]`.
4. Inspect AOG emergency callouts and verify direct WhatsApp and Tel links.
5. Verify mobile drawer navigation and responsive layout down to 375px.
