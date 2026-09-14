# 07 — Homepage Cards Visual Overhaul: Rich Photography & Concise Copy

## Goal

Transform all cards on the homepage (`ServicesGrid` service cards and `OverviewSection` pillar cards) from text-heavy boxes into high-impact, visual-first components:
1. Add dedicated, high-resolution photography to every card.
2. Significantly reduce and tighten text across all cards to concise, punchy 1-sentence capability statements.
3. Elevate card interaction with image zoom hover states, dark gradient contrast scrims, and metallic gold badges.

## What I Read

- `AGENTS.md`: Sections 1, 3, 5, 7, 8, 9, 14, and Appendix A and B.
- `Aeronex Company Profile 2026`: Page 7 (Service capabilities) and Page 9 (Why Aeronex 4 Pillars).
- `components/system/service-card.tsx`, `app/_components/services-grid.tsx`, `app/_components/overview-section.tsx`, `content/home.ts`, `types/service.ts`, `types/home.ts`.

## Code Inspected

| Path | Current State | Target State |
|---|---|---|
| `components/system/service-card.tsx` | All-text card with icon and 3-line paragraph. | Image header (16:9) with zoom hover, floating gold ref badge, bold title, concise 1-sentence copy. |
| `app/_components/overview-section.tsx` | 4 text-heavy pillar cards. | Each card gets a dedicated photography header, code pill, and concise 1-sentence detail. |
| `content/home.ts` | Verbose pillar descriptions. | Tightened to punchy 1-sentence statements (under 12 words each). |
| `types/service.ts` & `content/services/*.ts` | Service summaries run 20–30 words. | Provide concise card summary / image mappings. |

## Decisions and Assumptions

1. **Rich Photography for Every Card:**
   - **Service Cards (6):** Dedicated 16:9 cinematic aviation, cargo, and procurement photography.
   - **Pillar Cards (4):** Authentic operational photography headers showcasing discipline, coverage, technology, and client focus.
2. **Text Reduction (Lesser Texts):**
   - Eliminate paragraph blocks.
   - Each card gets a bold title + a single concise sentence (max 10–14 words).
3. **Visual Hierarchy & Contrast (WCAG AA):**
   - Images feature smooth gradient scrims so text and badges maintain high legibility.
   - 4px border radius and 1px gold hairline hover accents matching the design system.

## Files to Touch

- `public/images/services/`: Store dedicated photography for all 6 service lines.
- `public/images/pillars/`: Store dedicated photography for all 4 operational pillars.
- `content/home.ts`: Tighten pillar copy to punchy 1-sentence statements.
- `components/system/service-card.tsx`: Redesign with image banner, zoom transition, and concise layout.
- `app/_components/overview-section.tsx`: Redesign pillar cards with photography headers and trimmed copy.
- `app/_components/services-grid.tsx`: Update section header copy to Page 7 wording (*"Capabilities · Connected services that support movement, sourcing, execution and commercial operations."*).

## Requirements

1. Zero TypeScript errors on `npm run typecheck`.
2. Zero ESLint warnings on `npm run lint`.
3. Clean build verification with `npm run build`.
4. Fully responsive grid across mobile (375px), tablet (768px), and desktop (1440px).

## Acceptance Criteria

- [ ] Every service card on the homepage renders a crisp, high-resolution photography banner.
- [ ] Every pillar card in the Overview section renders a crisp photography banner.
- [ ] Card text is noticeably concise, direct, and free of filler copy.
- [ ] Smooth image zoom on card hover with zero layout shifts.

## Checks to Run

```bash
npm run typecheck
npm run lint
npm run build
```

## Manual Test Steps

1. Run `npm run dev` and load `http://localhost:3000`.
2. Scroll to the Overview section and verify the 4 pillar cards now feature photography with punchy copy.
3. Scroll to the Services Grid and verify all 6 service cards feature photography banners with hover zoom.
4. Verify responsive layout collapses to clean single columns on mobile.
