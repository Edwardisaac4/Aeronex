# 12 — NCAA Authorised Agent Badge in the Footer

## Goal

Add an NCAA badge to the footer, laid out like the user's reference: the NCAA crest centred on a navy panel with "AUTHORISED AGENT FOR FOREIGN AIRLINES" in white capitals underneath.

The user confirmed on 7 Dec 2026 that:

- NCAA has **granted** Aeronex's registration as an agent of foreign airlines.
- The client is allowed to use the NCAA crest.

Every line that still calls the registration an application in progress is updated in the same change. Otherwise the footer and the compliance page would contradict each other on every page.

## What I Read

- AGENTS.md section 7 (last bullet) and section 11. Both forbid a "granted" badge *while the application is pending*. The user's confirmation removes that premise, and both sections are updated here so a future session doesn't strip the badge.
- The reference image: 346×192 PNG, white circular crest on blue, two lines of white caps.

## Code Inspected

- `components/layout/footer.tsx`: light footer (`bg-surface-3`). The identity column (md:col-span-4) holds the logo, the positioning line and the RC number chip.
- `globals.css`: `navy` and `navy-80` tokens exist, and `navy-80` is already the footer's hover tone.
- Grep results for status wording:
  - `content/compliance.ts`: NCAA row (`Pending`, `application-in-progress`).
  - `app/compliance/page.tsx`: meta description, hero telemetry "NCAA Filing: In Progress", transparency statement.
  - `app/about/page.tsx:589`.
  - `content/home.ts:144` ("including the ones still in application").

## Design Plan

- **Placement:** the identity column, under the RC chip. The chip and the badge sit together as the two registration facts.
- **Panel:** a `Link` to `/compliance`, so the claim is one click from its evidence.
  - Styling: `bg-navy`, 4px radius, `p-6`, `max-w-xs`, content centred, no shadow.
  - Hover: tonal shift to `bg-navy-80` (section 9).
  - Focus: the global navy focus ring sits on the light footer ground, so it stays visible.
- **Crest:** `next/image`, 64×64 (`h-16 w-16`), alt "Nigerian Civil Aviation Authority".
- **Text:** "Authorised agent for foreign airlines" in `font-display text-label-caps uppercase text-white`, `mt-4`, two lines at this width like the reference. White on navy is 17:1.
- **Link name:** `aria-label="NCAA authorised agent for foreign airlines — view compliance record"`.
- **Mobile:** the identity column is already full width, and the panel keeps `max-w-xs`.

## Logo File

`public/images/ncaa-logo.png`, as one of:

- the official file from the client (preferred), or
- if that isn't to hand, a circular crop of the crest from the reference screenshot (about 115px across, with a transparent outside, made with the `sharp` copy bundled with Next). This is sharp enough at 64px, and the official file can replace it at the same path.

## Content Changes

| Where | Now | After |
| --- | --- | --- |
| `content/compliance.ts` NCAA row | ref `Pending`, status `application-in-progress`, note "Formal application lodged…" | ref = registration number (or `—` until supplied), status `registered`, note "Registered by the NCAA as an agent of foreign airlines." The header comment is updated. |
| `app/compliance/page.tsx` meta description | "…the NCAA foreign airline agent application, and every document still outstanding." | "…NCAA registration as an agent of foreign airlines, and airside operating protocols." |
| `app/compliance/page.tsx` telemetry | NCAA Filing: In Progress | NCAA Agent: Registered |
| `app/compliance/page.tsx` statement | "…The application for registration as an agent of a foreign airline is formally lodged with the NCAA and is in progress." | "…Aeronex is registered with the Nigerian Civil Aviation Authority (NCAA) as an agent of foreign airlines." |
| `app/about/page.tsx:589` | "The application to be registered as an agent of a foreign airline is currently with the NCAA." | "Aeronex is registered with the Nigerian Civil Aviation Authority (NCAA) as an agent of foreign airlines." |
| `content/home.ts:144` | "…its status, including the ones still in application." | "…its authority and its status." |
| `AGENTS.md` §7 last bullet and §11 | "mid-application… do not imply granted / no badge" | "Registration granted (confirmed by the user 7 Dec 2026). The footer badge states it; keep it consistent with `content/compliance.ts`." |

## Files to Touch

`components/layout/footer.tsx`, `public/images/ncaa-logo.png` (new), `content/compliance.ts`, `app/compliance/page.tsx`, `app/about/page.tsx`, `content/home.ts`, `AGENTS.md`.

## Acceptance Criteria

- The footer on every page shows the navy NCAA panel with the crest and two-line caption, and clicking it opens `/compliance`.
- `/compliance` shows the NCAA row as Registered / Active, and no page says "application" or "in progress" about NCAA.
- `npm run lint`, `npm run typecheck` and `npm run build` pass with zero warnings and zero errors.

## Manual Test Steps

1. `npm run dev`, scroll to the footer on `/` and `/services/cargo-logistics`, and check the badge against the reference.
2. Tab to the badge, confirm the focus ring is visible, press Enter, and land on `/compliance`.
3. On `/compliance`, confirm the NCAA row reads Registered / Active and the hero telemetry reads "NCAA Agent: Registered".
4. Narrow the window to phone width and confirm the badge stays readable with no horizontal scroll.
