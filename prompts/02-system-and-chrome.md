# 02 — Design system and page chrome

## Goal

Build the A7 composites in `components/system/` and the page chrome in `components/layout/`,
and wire the chrome into the root layout. After this prompt, every page in prompts 03–07 is
assembled from existing parts: no page invents a card, a rule, a heading block, or a button.

Still no route from the twelve ships. `app/page.tsx` remains a specimen — it changes from a
token specimen into a composite specimen so that every component and every state is reviewable
on one screen before it is used in anger.

## What I read

- `AGENTS.md` sections 3 (UI work), 5 (structure), 9 (motion), 12 (things that trip you up),
  and Appendix A — A4 (shape and rules), A5 (icons), A6 (controls), A7 (composites).
- `node_modules/next/dist/docs/01-app/01-getting-started/05-server-and-client-components.md` —
  where the `"use client"` boundary belongs and how a server component passes children through a
  client shell.
- `node_modules/next/dist/docs/01-app/01-getting-started/04-linking-and-navigating.md` —
  `next/link` and `usePathname` for the active-link state.
- `node_modules/next/dist/docs/01-app/01-getting-started/12-images.md` — deferred; no photograph
  ships in this prompt.

## Code I inspected

The tree as prompt 01 left it.

| File | State |
| --- | --- |
| `app/globals.css` | The `@theme` block and base layer. Verified in the generated CSS: `.rounded` → `var(--radius)` = 4px, all five named steps correct, `.max-w-page` → `var(--container-page)` = 80rem, no `.shadow-*` or `.font-mono` utility emitted. |
| `app/layout.tsx` | Manrope + Inter, metadata shell, `LayoutProps<"/">`. No header, footer, or skip link yet. |
| `app/page.tsx` | The token specimen from prompt 01. This prompt replaces it. |
| `lib/constants.ts` | `COMPANY`, `SERVICES`, and derived `CONTACT.telHref` / `whatsappHref` / `email`, plus `OFFICE_GEO` as TKs. |
| `content/services/index.ts` | `services` (six, in Appendix B order) and `getService(slug)`. |
| `content/compliance.ts` | Six rows, five of them substantially TK. |
| `types/` | `service.ts`, `compliance.ts`. |
| `components/` | Does not exist. |
| `package.json` | `typecheck` added. Dependencies unchanged from create-next-app. |

## Decisions and assumptions

1. **No icon library is installed.** A5 wants a 24×24 grid, 1px stroke matching the gold
   hairline, square line caps, outline only, unenclosed — and says to use icons sparingly. Every
   library ships a different default (lucide is 24×24 but 2px stroke with round caps). Rather
   than add a dependency (section 6 requires asking) and then fight its defaults on every
   instance, this prompt hand-rolls the four icons the whole site needs into
   `components/system/icons.tsx`. Each is a 24×24 `<svg>` with `stroke-width: 1`,
   `stroke-linecap: square`, `fill: none`, `currentColor`, and `aria-hidden`. **Built as six,
   not four:** `ArrowRight`, `ChevronDown`, `Phone`, `WhatsApp`, plus `Menu` and `Close`, which
   the mobile disclosure trigger needs and which this prompt had missed. The WhatsApp glyph is a
   generic speech bubble with a handset, not the trademarked filled mark — A5 is outline-only —
   and every WhatsApp affordance carries the word beside it, so recognition does not rest on the
   glyph. **Raised in `Needs your attention`** — if the user prefers a library, the
   four call sites are trivial to swap.

2. **shadcn is not installed in this prompt either.** The only primitives this prompt needs are a
   button and an input, both of which A6 specifies down to the pixel and neither of which
   benefits from a vendored base. shadcn arrives in prompt 04 (accordion, for the service FAQ)
   and prompt 06 (select), where the behaviour — keyboard interaction, ARIA wiring, focus
   management — is worth vendoring. Each will be restyled to Appendix A on the way in per
   section 12.

3. **`Button` is a `<button>` or a `<Link>`, decided by the presence of `href`.** A single
   component with three variants (A6) and one size (48px, A6's added value). It never renders an
   `<a>` for an in-app route and never renders a `<Link>` for a submit. This keeps the three
   variants' styling in one place while keeping semantics honest.

4. **Hover is a tonal shift, implemented in CSS, not GSAP.** Section 9 is explicit. Primary
   navy lightens on hover; the step is taken from the A1 ramp rather than invented.
   **Chosen: `on-primary-fixed-variant` (`#37466a`)** — the ramp's lighter navy, and the only
   candidate that keeps white text safe: white on `#37466a` measures 9.3:1. Secondary and
   tertiary pick up `surface-container-low`. No `translate`, no `shadow` — the shadow utilities
   do not exist after prompt 01.

5. **Gold hairlines between list rows use `divide-y`, never a border per child.** Section 12
   names this exact failure. `DataList` puts `divide-y divide-gold` on the container. The same
   rule applies to the compliance table in prompt 05.

6. **`SectionHeader` owns the gold hairline beneath it.** A7 defines it as overline + title +
   hairline. Making the rule part of the component is what produces the "strong horizontal
   rhythm" consistently instead of each page remembering to add a `Divider`. `Divider` stays as a
   separate component for breaks that are not section openings.

7. **The Header is two stacked bars and is a server component.** A7: a 24px utility strip
   carrying the RC number, the airport, and the phone number, above a 64px navy bar with the logo
   left and `label-caps` links right. Both are static markup. Only two leaves are client
   components:
   - `MobileNav` — the disclosure button and panel.
   - `NavLink` — needs `usePathname` for the gold active underline.

   The header itself never gets `"use client"`; section 5 forbids promoting a layout to satisfy
   an interactive child.

8. **The active link is matched by prefix for `/services`, exactly otherwise.** A visitor on
   `/services/aviation-support` must see SERVICES underlined. `/` matched by prefix would
   underline Home everywhere, so it is matched exactly.

9. **`MobileNav` is a plain disclosure, not a dialog.** It renders `aria-expanded` and
   `aria-controls` on the trigger, traps nothing, closes on route change and on Escape, and
   locks body scroll while open. A full focus-trapped dialog is more machinery than a six-link
   menu needs, and the site has no other modal.

10. **`StickyContactBar` is mobile-only and rendered in the root layout, not per page.** A7 and
    section 10 both put call and WhatsApp within one thumb on every page. It is
    `fixed bottom-0 md:hidden`, navy, split by a 1px gold rule, each half at least 44px tall
    (A3/section 3). The `<body>` gets bottom padding on mobile so the bar never covers the
    footer's last row.

11. **No brand mark exists, so the logo is a wordmark.** `AERONEX` set in `font-display` at
    `text-headline-md` on navy, with the tagline suppressed in the header. A real logotype is
    `{{ TK: logo asset }}` and goes in `Needs your attention`. `app/favicon.ico` stays stock.

12. **The footer carries the legal name and RC number verbatim from `lib/constants.ts`.**
    Section 11 requires `RC 9789810` and the corporate name to appear exactly as in Appendix B,
    including in the footer. Nothing is retyped; every string is read from the constant.

13. **The headquarters leads and the branch follows, always.** Section 12: the MMIA hangar is the
    credibility anchor and Baruwa Ipaja is a branch. The footer renders them in that order with
    the HQ labelled and never the other way round.

14. **No motion in this prompt.** GSAP is not installed and `components/motion/` is not created.
    Section 9's reveals attach to page sections, which do not exist yet; prompt 07 owns the
    motion pass across the finished pages. Building wrappers now would mean writing them against
    imaginary markup.

15. **The composite specimen is not a route and not shipped.** It lives in `app/page.tsx` and is
    deleted by prompt 03. It is not added to the sitemap and is not linked from the chrome.

## Files I expect to touch

```
lib/cn.ts                            new   — class-name join; not clsx + tailwind-merge, which
                                             is two dependencies to concatenate strings
components/system/icons.tsx          new   — ArrowRight, ChevronDown, Phone, WhatsApp, Menu, Close
components/system/button.tsx         new   — A6 three variants
components/system/card.tsx           new   — A7 atom
components/system/section-header.tsx new   — overline + title + gold hairline
components/system/divider.tsx        new   — standalone gold hairline
components/system/data-list.tsx      new   — divide-y label/value rows
components/system/service-card.tsx   new   — ref overline, name, two lines, arrow
components/system/field-input.tsx    new   — A6 input + real <label>
components/system/status-dot.tsx     new   — 8px dot + label-caps, inline
components/system/container.tsx      new   — max-w-page + page margins, the one layout primitive
components/layout/header.tsx         new   — utility strip + navy bar (server)
components/layout/nav-link.tsx       new   — client, usePathname active underline
components/layout/mobile-nav.tsx     new   — client disclosure
components/layout/footer.tsx         new   — server
components/layout/sticky-contact-bar.tsx new — client, mobile only
app/layout.tsx                       edit  — mount Header, Footer, StickyContactBar, skip link
app/page.tsx                         rewrite — composite specimen (deleted by prompt 03)
```

## Design plan

### `Container`

The one layout primitive. `mx-auto w-full max-w-page px-5 md:px-16`. Everything that needs
A3's 1280px maximum and 20/64px page margins uses it, so those numbers appear once.

### `Card` — A7 atom

`bg-card rounded border border-rule-card p-8`. Accepts `className` for a column span and
`as` for the element. No shadow (the utilities do not exist). Nothing else.

### `SectionHeader`

```
[ OVERLINE ]                      label-caps, uppercase, font-display, ink-muted
Section title                     headline-lg-mobile md:headline-lg, font-display, navy
──────────────────────────────    1px gold hairline, full container width, mt-6
```

Props: `overline`, `title`, optional `as` for the heading level (default `h2` — section 13
requires one `h1` per page and no skipped levels, so the level is the caller's decision).

On a navy ground the overline may be gold; on the light surface it is `ink-muted`. The component
takes a `tone` of `"light" | "dark"` rather than letting callers pick colours — this is where
section 12's gold-contrast rule is enforced structurally.

### `Divider`

`<hr className="border-0 border-t border-gold" />` at full container width. Semantic break only.

### `DataList`

```
<dl class="divide-y divide-gold">
  <div class="grid grid-cols-3 gap-6 py-4">
    <dt class="label-caps uppercase ink-muted col-span-1">REGISTRATION</dt>
    <dd class="body-md ink tabular-nums col-span-2">RC 9789810</dd>
  </div>
  …
</dl>
```

`divide-y` on the container per decision 5. `tabular-nums` on the value column per A2. Rows are
`py-4` (16px) by default with a `spacious` option for `py-6` (24px), covering A4's 16–24px range.

### `ServiceCard`

A `Card` that is a whole-card link.

```
AER-01                              label-caps, uppercase, ink-muted
Cargo Logistics & Freight           headline-md, font-display, navy
Two lines of body-md summary,       body-md, ink-muted, line-clamp-2
clamped.
                              →     ArrowRight, bottom-right, navy
```

Hover: background shifts `bg-card` → `bg-surface-container-low`, the arrow translates nothing.
Focus-visible: the base navy ring from prompt 01, on the whole card. Grid span comes from the
caller.

### `FieldInput` — A6

```
LABEL                               label-caps, uppercase, ink, real <label for>
┌────────────────────────────────┐  h-12 (48px), bg-card, rounded, border border-rule-field
│                                │  focus: border-gold + the base navy ring
└────────────────────────────────┘
Helper or error text                body-md, ink-muted / error
```

Props: `label`, `name`, `type`, `required`, `error`, `hint`, plus native input props. Renders
`aria-invalid` and `aria-describedby` wired to the error and hint ids. Supports
`as="textarea"` for the message field. No placeholder substitutes for the label. Disabled state
drops to `bg-surface-container` with `ink-muted` text.

### `StatusDot`

`<span class="inline-flex items-center gap-2">` — an 8px `rounded-full` dot (`signal` when live,
`outline-variant` when inactive) and a `label-caps uppercase` word on the same line. The status
word is also exposed to assistive tech as text, so the colour is never the only signal.

### `Button` — A6

48px tall, `px-6`, `rounded`, `font-display uppercase text-label-caps`, no shadow.

| Variant | Default | Hover | Disabled |
| --- | --- | --- | --- |
| primary | `bg-navy text-on-primary` | navy lightens (tonal step from the A1 ramp) | `bg-surface-container text-ink-muted`, `cursor-not-allowed` |
| secondary | `border border-gold text-navy bg-transparent` | `bg-surface-container-low` | border → `outline-variant`, text → `ink-muted` |
| tertiary | `text-navy` + 1.5px gold underline at 4px offset | `bg-surface-container-low` | text → `ink-muted`, underline → `outline-variant` |

Focus-visible is the global navy ring; the component never suppresses it. Secondary and tertiary
take **navy** text, not gold — A6 records that substitution and section 12 gives the ratio.

### `Header` — A7

```
┌──────────────────────────────────────────────────────────────────────┐  24px, navy, gold
│  RC 9789810     LOS · MURTALA MUHAMMED INTL     +234 808 452 7523     │  label-caps on navy
├──────────────────────────────────────────────────────────────────────┤  1px gold hairline
│  AERONEX                    HOME  ABOUT  SERVICES  COMPLIANCE  ...    │  64px, navy
└──────────────────────────────────────────────────────────────────────┘
```

- Utility strip: `h-6`, navy, `label-caps` in **gold** — 7.01:1 on navy, the one place gold text
  belongs. Phone is a `tel:` link. Hidden below `md`; the sticky bar carries it on mobile.
- Main bar: `h-16` navy, wordmark left, nav right in `label-caps` white. Active link carries a
  1px gold underline with 4px offset. Below `md` the links collapse into `MobileNav`.
- The header is `sticky top-0 z-40` so the phone number and nav stay reachable on a long service
  page. It does not shrink, fade, or hide on scroll — that is motion the system does not want.
- Breadcrumbs (`SERVICES / AER-01`) are specified in A7 but belong to the service page that has a
  crumb to render; `Header` accepts an optional `breadcrumb` slot which prompt 04 fills.

### `MobileNav`

Trigger: a 44px square button in the main bar, `aria-expanded`, `aria-controls`, `aria-label`.
Panel: full-width navy sheet below the bar, links stacked at `py-4` each, separated by gold
hairlines via `divide-y`, plus a primary `Button` to `/contact` at the foot. Closes on link
click, on Escape, and on pathname change. Body scroll locks while open.

### `Footer`

Navy ground, `py-16 md:py-24`.

```
AERONEX                                  [ CONTACT ]
Endless Possibilities | Safety & Precision   Aeronex Integrated Service Ltd
                                             RC 9789810
──────────────────────────────────────────────────────  gold hairline
[ HEADQUARTERS ]        [ BRANCH ]        [ SERVICES ]      [ SITE ]
EAN Jet Hangar, …       3, Emmanuel …     Cargo Logistics   About
MMIA, Ikeja, Lagos      Baruwa Ipaja      Aviation Support  Compliance
                                          … six links       Contact
                                                            Privacy · Terms
──────────────────────────────────────────────────────  gold hairline
© {year} Aeronex Integrated Service Ltd · RC 9789810     {{ TK: corporate email }}
```

Four columns at `md`, one at mobile. Every string comes from `lib/constants.ts` or
`content/services/index.ts`. Overlines are gold on navy; body text is `on-primary` at full
opacity for the addresses and `primary-fixed-dim` for supporting lines — both checked against AA
on navy at build time and reported.

### Root layout

`<body>` becomes `min-h-full flex flex-col`, with a visually-hidden skip link to `#main` first,
then `Header`, then `<main id="main" className="flex-1">{children}</main>`, then `Footer`, then
`StickyContactBar`. Bottom padding on mobile clears the sticky bar.

### Composite specimen (`app/page.tsx`, temporary)

One `Container`, sections separated by `Divider`, each opened by a `SectionHeader`: Buttons (all
three variants × default, hover-annotated, disabled), Card, DataList (both densities),
ServiceCard (a real service from `content/services/index.ts`), FieldInput (default, with hint,
with error, disabled, textarea), StatusDot (live and inactive), and the four icons at 24px.
Header, Footer and the sticky bar are visible because they are mounted in the layout.

### Responsive behaviour

| Breakpoint | Header | Footer | ServiceCard grid | Sticky bar |
| --- | --- | --- | --- | --- |
| `< md` | utility strip hidden, wordmark + menu trigger | one column | one column | visible |
| `≥ md` | strip + full nav | four columns | two columns | hidden |
| `≥ lg` | unchanged | unchanged | three columns | hidden |

Container margins 20px → 64px at `md`. Section rhythm `py-16` → `py-24` at `md`. No horizontal
scroll at 320px. Every tap target ≥ 44px.

## Requirements

1. Every component in `components/system/` and `components/layout/` is built from `@theme`
   tokens. No hex, no arbitrary pixel value, no one-off font size anywhere in `components/`.
2. `"use client"` appears on exactly two files: `nav-link.tsx` and `mobile-nav.tsx`.
   **Revised during the build:** `sticky-contact-bar.tsx` was specified as a client component
   and does not need to be — it is two anchors with `tel:` and `wa.me` hrefs, holds no state and
   binds no handler, so it ships as a server component and works with JavaScript disabled.
   `app/layout.tsx`, `header.tsx` and `footer.tsx` stay server components.
3. Gold is never text on `surface` or `card`, never a link colour, never button text on a light
   ground. Gold text appears only on navy. Gold as a 1px rule or border is unrestricted.
4. `DataList`, `MobileNav`, and the footer link lists use `divide-y`; no bordered child produces
   a doubled rule.
5. `Button` renders `<button>` without `href` and `<Link>` with it. All three variants implement
   default, hover, focus-visible, active, and disabled.
6. `FieldInput` renders a real `<label for>`, wires `aria-invalid` and `aria-describedby`, and
   has no placeholder standing in for a label.
7. `StatusDot` conveys status as text, not by colour alone.
8. Header, Footer and StickyContactBar read every company fact from `lib/constants.ts` and every
   service from `content/services/index.ts`. No address, phone number, RC number, or service name
   is typed into a component.
9. The legal name and `RC 9789810` appear in the footer exactly as in Appendix B.
10. The MMIA headquarters is rendered before the Baruwa Ipaja branch and is labelled as the
    headquarters.
11. A skip link to `#main` is the first focusable element on the page.
12. No GSAP, no shadcn, no icon library, no dependency of any kind is installed.
13. No file in `components/` imports from `app/`.

## Acceptance criteria

- `npm run lint` — zero warnings.
- `npm run typecheck` — zero errors.
- `npm run build` — succeeds; `/` prerendered, nothing dynamic.
- `grep -rniE '#[0-9a-f]{3,8}' components app` returns nothing.
- `grep -rn 'shadow-\|dark:\|font-mono' components app` returns nothing.
- `grep -rln 'use client' components` lists exactly two files (see requirement 2).
- `grep -rn 'RC 9789810\|EAN Jet Hangar\|808 452' components app` returns nothing — every
  instance comes through `lib/constants.ts`.
- `git diff --stat package.json` shows no dependency change.
- Axe DevTools on `/` reports zero violations.
- Every text/background pair in the header and footer is measured and recorded in the report;
  none is below 4.5:1 for body text or 3:1 for large text.

## Checks to run

```bash
npm run lint
npm run typecheck
npm run build
npm run dev     # manual verification below
```

## Manual test steps

1. `npm run dev`, open `http://localhost:3000` at 1440px.
2. The utility strip shows `RC 9789810`, the airport, and the phone number in gold `label-caps`
   on navy. Click the phone number — it opens a `tel:` handler.
3. Tab from the address bar. The first stop is the skip link; it becomes visible, and Enter moves
   focus into `<main>`.
4. Keep tabbing. Every nav link, button, input, and the service card shows a 2px navy ring at 2px
   offset. Nothing shows gold as its only focus indicator, and nothing shows a browser default.
5. Hover each button variant. The background shifts tonally. Nothing lifts, nothing casts a
   shadow, nothing moves on the z-axis.
6. In the DataList specimen, confirm a single 1px gold rule between rows — not 2px — and that the
   value column's digits align in a column.
7. Disable JavaScript and reload. Header, footer, and all content render; only the mobile menu
   and the active-link underline are inert.
8. Resize to 375px. The utility strip is gone, the menu trigger appears, the sticky bar sits at
   the bottom split by a gold rule, and the footer's last row is not covered by it.
9. Open the mobile menu. `aria-expanded` flips to `true`. Escape closes it. Body scroll is locked
   while open and restored after. Tapping a link closes it.
10. On the sticky bar, tap Call and WhatsApp. Both open the correct handler with the number from
    `lib/constants.ts`.
11. Resize to 320px. No horizontal scroll on any breakpoint between 320 and 1920.
12. Run Axe DevTools. Zero violations, and heading order on the specimen is unbroken.
