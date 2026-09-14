# 06 — Homepage Overview Section & Credential Snapshot Update

## Goal

Align the homepage sections directly following the hero slider with the verified 2026 Company Profile:
1. Update `CredentialStrip` with the authoritative **Company Snapshot** metrics (RC 9789810 Active, EAN Jet Hangar MMIA, ISBAH / Dispatch standard, NCAA filing transparency).
2. Create a new route-local `OverviewSection` (`app/_components/overview-section.tsx`) immediately below the credential strip to present the corporate positioning and the 4 "Why Aeronex" pillars from Pages 2 and 9 of the profile.

## What I Read

- `AGENTS.md`: Sections 1, 3, 5, 7, 8, 9, 14, and Appendix A and B.
- `Aeronex Company Profile 2026`: Page 2 (Company Snapshot, Welcome to Aeronex, Our Positioning) and Page 9 (Who We Are, Why Aeronex 4 Pillars).
- `app/page.tsx`, `app/_components/credential-strip.tsx`, `content/home.ts`, `types/home.ts`.

## Code Inspected

| Path | Status |
|---|---|
| `app/page.tsx` | Homepage route rendering `<Hero />`, `<CredentialStrip />`, `<ServicesGrid />`. |
| `app/_components/credential-strip.tsx` | 4-cell metric strip with loose placeholder descriptions. |
| `content/home.ts` | Data source for home page sections. |
| `types/home.ts` | TypeScript definitions for home page content. |
| `components/system/section-header.tsx` | Design system section header composite. |
| `components/system/card.tsx` | Design system card container. |
| `components/motion/reveal.tsx` | GSAP staggered scroll reveal wrapper. |

## Decisions and Assumptions

1. **Strict Verbatim Profile Copy:** All headlines, body paragraphs, and pillar definitions are derived directly from Pages 2 and 9 of the 2026 Company Profile.
2. **Snapshot Accuracy:**
   - Cell 1: `RC 9789810 · Active` / `CAC Registered 20 Aug 2026`
   - Cell 2: `EAN Jet Hangar · MMIA` / `FAAN Transit Camp Rd, Airside, Lagos`
   - Cell 3: `Safety & Precision` / `ISBAH Standard & Flight Dispatch Desk`
   - Cell 4: `NCAA Airline Agency` / `Application in Progress · Verified Filings`
3. **Overview Layout Architecture:**
   - Section tone: Light background (`bg-surface`) bounded by a subtle gold hairline.
   - Positioning statement card: Highlighting *"A premier integrated services provider specializing in end-to-end logistics, strategic procurement, contracting and general trading solutions."*
   - Core philosophy: Managing logistics, procurement, and aviation as connected operational requirements to eliminate coordination gaps.
   - The 4 "Why Aeronex" pillars in a 4-column (2x2 on tablet, 1-col on mobile) card grid:
     1. **01 Operational Discipline**: Aviation-minded attention to timing, safety, and documentation.
     2. **02 Integrated Coverage**: Multiple service needs coordinated through one relationship.
     3. **03 Technology Support**: Digital tools and IT capability supporting communication and control.
     4. **04 Client Focus**: Solutions shaped around the actual requirement and delivery context.
4. **Placement:** In `app/page.tsx`, placed directly between `<CredentialStrip />` and `<ServicesGrid />`.

## Files to Touch

- `types/home.ts`: Add `PillarItem` and `OverviewContent` types.
- `content/home.ts`: Export `OVERVIEW` constant and `CREDENTIAL_SNAPSHOT`.
- `app/_components/credential-strip.tsx`: Consume updated snapshot metrics.
- `app/_components/overview-section.tsx`: New component implementing the Overview and Pillars.
- `app/page.tsx`: Import and render `<OverviewSection />`.

## Requirements

1. Zero TypeScript errors on `npm run typecheck`.
2. Zero ESLint warnings on `npm run lint`.
3. Clean build verification with `npm run build`.
4. Fully responsive on desktop (1440px), tablet (768px), and mobile (375px).
5. Respect for `prefers-reduced-motion` via the existing GSAP `Reveal` component.

## Acceptance Criteria

- [ ] `CredentialStrip` displays the active CAC date (`20 Aug 2026`), EAN Jet Hangar airside location, and ISBAH/dispatch standard.
- [ ] `OverviewSection` renders the official positioning and core operating philosophy cleanly.
- [ ] The 4 "Why Aeronex" pillars render as structured specification cards with gold overlines.
- [ ] All typography uses Manrope display and Inter body scales from Appendix A.
- [ ] Zero WCAG AA contrast violations.

## Checks to Run

```bash
npm run typecheck
npm run lint
npm run build
```

## Manual Test Steps

1. Start dev server: `npm run dev`.
2. Load `http://localhost:3000`.
3. Verify the credential strip cells show verified CAC and airport data.
4. Inspect the new Overview section directly below the strip.
5. Verify responsive layout collapses gracefully on mobile screens (375px).
6. Verify smooth GSAP staggered entry animation when scrolling down.
