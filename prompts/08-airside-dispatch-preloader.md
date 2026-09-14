# 08 — Airside Flight Dispatch & Shutter Reveal Preloader

## Goal

Design and implement a high-performance, aviation-themed preloader for the Aeronex website that:
1. Establishes the company's airport-adjacent authority and flight operations discipline (*"Safety & Precision"*, MMIA Hangar, LOS).
2. Runs briskly (total sequence ~1.2s) on the first visit of a session, and gracefully slides up like an aircraft hangar shutter to reveal the live hero.
3. Automatically avoids repeat plays across page navigation using `sessionStorage`.
4. Respects `prefers-reduced-motion` and unmounts cleanly from the DOM upon completion.

---

## What I Read

- `AGENTS.md`:
  - Section 0.4: Animation systems and motion rules.
  - Section 3 & Appendix A: Visual language (Deep Navy `#0a1b3d`, Metallic Gold/Mint accent, Manrope/Inter typography, 1px hairlines, tabular numerals).
  - Section 9: Motion restraint, 1.2s threshold, no blocking delays.
  - Section 14: Verification checks (`npm run typecheck`, `npm run lint`, `npm run build`).
- Existing components:
  - `app/layout.tsx`: Root layout structure.
  - `components/motion/hero-reveal.tsx`: Existing GSAP hero reveal wrapper.
  - `components/motion/scroll-refresh.tsx`: Global client motion helper.
  - `lib/constants.ts`: Normative company facts (`COMPANY.rc`, `COMPANY.airport`, `COMPANY.tagline`).

---

## Code Inspected

| Path | Current State | Target State |
|---|---|---|
| `components/motion/preloader.tsx` | Does not exist. | New high-fidelity client component featuring live telemetry header, Aeronex logo, animated 1px hairline progress, tabular counter, and vertical shutter slide-up exit. |
| `app/layout.tsx` | Renders `Header`, `main`, `Footer`, `StickyContactBar`, `ScrollRefresh`. | Embeds `<Preloader />` inside the root body. |

---

## Decisions and Assumptions

1. **Aesthetic Tone & Theme:**
   - Dark Navy ground (`#0a1b3d`) matching the header and hero palette.
   - Airside telemetry data: `DNMM / LOS · AIRSIDE DISPATCH · MMIA PERIMETER HANGAR`.
   - Subtle 1px accent hairline rule expanding from center `0% → 100%`.
   - Tabular monospace progress counter (`00%` to `100%`) with rapid status updates.
2. **Timing & Motion:**
   - Fast initialization: Count completes in ~700ms.
   - Brief 200ms hold at `100% / STANDING BY`.
   - Shutter upward reveal: `transform: translateY(-100%)` with a sleek cubic bezier curve (`duration: 0.6s`, `ease: [0.76, 0, 0.24, 1]`).
   - Total duration: ~1.2 seconds.
3. **Session Memory & Usability:**
   - Uses `sessionStorage.getItem("aeronex_preloader_seen")`.
   - Subsequent navigations or refreshes within the same browser session render the page immediately without re-triggering the preloader.
   - For developer and design testing, supports a query parameter `?preloader=1` or dev force-trigger to inspect the animation repeatedly without manually clearing session storage.
4. **Zero Layout Shift & Accessibility:**
   - Fixed overlay (`fixed inset-0 z-[100]`) that completely unmounts after exit.
   - Bypasses immediately if `(prefers-reduced-motion: reduce)` is detected.

---

## Files to Touch

- `components/motion/preloader.tsx`: [NEW] The preloader client component.
- `app/layout.tsx`: [MODIFY] Import and mount `<Preloader />`.

---

## Requirements

1. Zero TypeScript errors on `npm run typecheck`.
2. Zero ESLint warnings on `npm run lint`.
3. Clean build verification with `npm run build`.
4. Fully responsive on mobile, tablet, and desktop screens.
5. DOM unmounts completely after shutter animation finishes.

---

## Acceptance Criteria

- [ ] When loading the site in a fresh session, the Deep Navy preloader overlay appears with authentic flight operations telemetry.
- [ ] The 1px hairline draws smoothly while numbers count up to 100%.
- [ ] At 100%, the entire veil smoothly slides up like a hangar door to expose the live site underneath.
- [ ] The preloader unmounts completely from the DOM after the exit transition.
- [ ] Navigating to other pages (e.g. `/services`, `/about`) does not re-trigger the preloader.
- [ ] When `(prefers-reduced-motion: reduce)` is active, the preloader is skipped immediately.

---

## Checks to Run

```bash
npm run typecheck
npm run lint
npm run build
```

---

## Manual Test Steps

1. Run `npm run dev` and navigate to `http://localhost:3000`.
2. Observe the initial flight dispatch sequence, hairline progress, and vertical shutter slide-up.
3. Navigate to `/about` or `/services` — verify no preloader interrupts page navigation.
4. Open an Incognito window or append `?preloader=1` to verify repeated playback.
