# 03 — The pages

## Goal

Build the twelve public pages. This is the site itself: the home hero and its slider, the
services index and the six service detail pages, About, Compliance, Contact with the quote
form, and the two legal pages — plus `not-found`, `sitemap.ts` and `robots.ts` so nothing in
the footer leads to a 404.

`app/page.tsx` stops being a specimen and becomes Home. After this prompt there is no
scaffolding left in the repo.

This supersedes the `03`–`07` split sketched in `prompts/01-foundation.md`. That series was
written before the design system existed; now that it does, the pages compose fast enough that
splitting them across five approval gates costs more than it buys.

## What I read

- `AGENTS.md` sections 1 (the twelve pages and the one job), 3 (UI work and the grid), 5
  (structure and the `_components` convention), 7 (decisions already made), 8 (content and
  "do not invent"), 9 (motion), 10 (the quote flow), 11 (compliance), 13 (SEO, keyword
  ownership, metadata, structured data), and Appendix A and B.
- `node_modules/next/dist/docs/01-app/02-guides/json-ld.md` — render structured data as a plain
  `<script type="application/ld+json">` in the page, and escape `<` to `<` before it goes
  into `dangerouslySetInnerHTML`.
- `node_modules/next/dist/docs/01-app/01-getting-started/03-layouts-and-pages.md` — `params` is
  a Promise in Next 16 and must be awaited; `generateStaticParams` for the six service slugs;
  the generated `PageProps` helper type.
- `node_modules/next/dist/docs/01-app/02-guides/forms.md` — Server Actions receive `FormData`;
  `useActionState` for the pending and result states.
- `node_modules/next/dist/docs/01-app/01-getting-started/14-metadata-and-og-images.md` —
  `generateMetadata`, `alternates.canonical`, and `ImageResponse`.
- `node_modules/next/dist/docs/01-app/01-getting-started/12-images.md` — `next/image` with
  explicit dimensions, `priority` on the hero, `sizes` for responsive art.

## Code I inspected

| Path | State |
| --- | --- |
| `app/` | `layout.tsx` (fonts, metadata shell, skip link, Header/Footer/StickyContactBar), `globals.css`, `page.tsx` (the composite specimen this prompt deletes), `favicon.ico`. No routes. |
| `components/system/` | `button`, `card`, `container`, `data-list`, `divider`, `field-input`, `icons`, `section-header`, `service-card`, `status-dot`. All token-driven, all server components. |
| `components/layout/` | `header` (with an unused `breadcrumb` slot), `footer`, `nav`, `nav-link`, `mobile-nav`, `sticky-contact-bar`. |
| `lib/constants.ts` | `COMPANY`, `SERVICES`, `CONTACT` (`telHref`, `whatsappHref`, `email` TK), `OFFICE_GEO` (all TK). |
| `content/services/` | Six typed services + `index.ts` exporting `services` and `getService`. `faq` is unset on all six. |
| `content/compliance.ts` | Six `ComplianceRow`s; only the CAC row and the NCAA application row are evidenced. |
| `public/` | **Empty.** Every create-next-app SVG was deleted and no photograph has been supplied. |
| `package.json` | next 16.3.3, react 19.2.8, tailwindcss ^4. No zod, no resend, no GSAP, no shadcn. |

## Decisions and assumptions

1. **The hero slider crossfades a background image plane; the `h1` does not rotate.** Two
   reasons, and they point the same way. Rotating the `h1` means the page's primary term is
   only sometimes in the heading, which section 13 does not tolerate. And a lateral slide reads
   as a showreel, which section 9 explicitly rules out — a crossfade behind fixed structural
   type is the same affordance rendered as *calm competence*. So: the overline, `h1`, standfirst
   and buttons are fixed; the image plane and a short caption block rotate beneath a row of
   numbered `01 02 03` tabs.

2. **GSAP is installed; no other dependency is.** Approved: `gsap` 3.15.0 and `@gsap/react`
   2.1.2, and nothing else. `components/motion/` therefore becomes real and section 9 governs it
   in full. ScrollTrigger, SplitText and DrawSVG all ship inside the free package now; only
   ScrollTrigger is used.

   The crossfade itself stays CSS `transition-opacity` driven by `useState`, not a GSAP timeline.
   A two-state opacity swap does not need a tween engine, and keeping GSAP out of the slider
   means the hero paints without waiting for it. GSAP does the section-entry work instead, where
   it earns its place.

3. **No photography exists, so slides render a token-built plane.** `HeroSlide` carries an
   optional `image`. When it is absent — which is the state this prompt ships in — the slide
   renders a navy plane ruled with gold hairlines and carrying its caption, which is on-system
   rather than a grey box. When photographs arrive, filling `image` turns each slide into a
   `next/image` with explicit dimensions and `priority` on the first. Dropping in the real
   hangar photography is then a content edit, not a rebuild. `{{ TK: hangar and facility
   photography }}` is raised.

4. **The slider stops completely under `prefers-reduced-motion: reduce`.** It renders the first
   slide and the tabs stay operable, so the content is never gated behind an animation. Outside
   that, auto-advance runs at 7s and pauses on hover, on focus within, and when the tab is
   hidden. Tabs are real `<button>`s in a `role="tablist"`, wired with `aria-selected` and
   `aria-controls`, and the live region is `aria-live="off"` while auto-advancing so a screen
   reader is not interrupted every seven seconds.

5. **zod, resend and the Turnstile package were all declined, so the form is hand-rolled.**
   `lib/schema.ts` keeps the single-source shape the zod schema would have had — one field table
   and one `validateQuote()` used by both the client and the server action — so swapping zod in
   later is an edit to one file rather than a rewrite of two.

   Turnstile still gets wired, because a `<script>` tag from Cloudflare is not a dependency: the
   widget renders and the server action verifies only when `NEXT_PUBLIC_TURNSTILE_SITE_KEY` and
   `TURNSTILE_SECRET_KEY` are both set. Until then the form is unprotected, which is flagged.

6. **The quote form degrades to a real destination, never to nothing.** With no mail transport
   installed the server action validates, mints a reference, logs the submission server-side and
   returns the fallback state carrying the phone number and the WhatsApp link. Section 10's
   "never lose a submission silently" is met by never claiming a send that did not happen. The
   success path is built and reachable the moment a transport exists; its confirmation reads
   **"Request sent"**, keeping the button's own words per section 7.

7. **Turnstile is wired but inert until a site key exists.** With
   `NEXT_PUBLIC_TURNSTILE_SITE_KEY` unset the widget does not render and the server action skips
   verification; with it set, both engage and a missing token is a hard server-side failure.
   This is the only way to ship the form before the client has a Cloudflare account, and the
   unprotected window is flagged.

8. **`{{ TK: ... }}` strings render on the page, visibly marked as outstanding.** Section 8 says
   to insert them; hiding them would let an unfinished claim ship unnoticed and would make the
   page look complete when it is not. Scope items and compliance rows that are TK render in
   `ink-muted` behind a `label-caps` "TO CONFIRM" marker, so a visitor could never read one as a
   capability the company has asserted. A helper in `lib/tk.ts` detects and formats them in one
   place.

9. **The compliance table is a real `<table>`, not a DataList.** Section 8 fixes the columns as
   REF, DOCUMENT, AUTHORITY, STATUS, and four columns of tabular data is what a table element is
   for — `DataList` is a two-column label/value composite and forcing it here would cost the
   column headers that make the page scannable. Gold hairlines come from `divide-y` on `<tbody>`,
   per section 12. It scrolls inside its own container below `md` rather than shrinking to
   illegibility.

10. **`/about`, `/services`, `/privacy` and `/terms` own no keyword cluster.** Section 13's table
    assigns none, and inventing one would compete with a page that does own it. Their titles are
    plain — `About | Aeronex` — and `/services` deliberately does not chase "air cargo Nigeria",
    which `/` owns.

11. **The service page `h1` carries the primary term, not the service name.** Section 13 requires
    the primary term in the `h1` and warns that `Cargo Logistics | Aeronex` is too weak a title.
    So `/services/aviation-support` leads with **AOG** in the `h1` — section 13 asks for exactly
    that — and the service name sits above it as the `label-caps` overline with the reference
    code. A new optional `h1` field on `Service` carries this, defaulting to the name.

12. **The quote form is within reach on every service page.** Section 3: "a service page is
    scope, sequence, and a quote form within reach at all times." It is a `sticky top-24` aside
    in the right-hand column at `lg`, holding the reference code, the primary CTA, the phone
    number and WhatsApp — not the nine-field form itself, which belongs on `/contact` and would
    dominate the page. Below `lg` it becomes a band after the sequence.

13. **The legal pages are structural, not drafted.** Privacy and terms for a Nigerian company
    handling enquiry data are a legal deliverable, not a copy exercise. Each page ships with the
    correct headings, the NDPA-shaped sections, the legal name and RC number, and
    `{{ TK: ... }}` in every clause body. Writing plausible-sounding legal text would be the same
    failure mode as inventing a certification.

14. **`app/_components/` holds the home-only sections and `app/contact/_components/` the form.**
    Section 5's convention: route-local until a second route needs it. Nothing is promoted to
    `components/` in this prompt.

15. **No token is added and `app/globals.css` is not touched.** Every measurement these pages
    need already resolves: section rhythm `py-16 md:py-24`, gutter `gap-6`, card padding `p-8`,
    the 12-column grid from `grid-cols-12`. If that turns out to be wrong mid-build it is raised
    rather than inlined.

16. **Motion is three effects and nothing else** (section 9): one orchestrated hero reveal on
    load, a staggered fade-and-rise on section entry capped at 32px of travel, and a gold
    hairline that draws in with its `SectionHeader`. No statistics counter — there is no verified
    figure on this site to count to. Every wrapper lives in `components/motion/`, uses `useGSAP`
    with a `scope`, sets the hidden state in Tailwind (`opacity-0`) and animates *to* visible,
    wraps in `gsap.matchMedia()` with a `(prefers-reduced-motion: reduce)` branch that sets final
    states without tweening, and refreshes ScrollTrigger on pathname change.

17. **Nothing outside the file list below is edited.** `AGENTS.md`, `design/`, prompts 01 and 02,
    `next.config.ts`, `tsconfig.json` and `eslint.config.mjs` are not touched.

## Files I expect to touch

```
app/page.tsx                                rewrite — Home (was the specimen)
components/motion/reveal.tsx                new     — client, staggered fade-and-rise on entry
components/motion/hero-reveal.tsx           new     — client, the one on-load orchestration
components/motion/scroll-refresh.tsx        new     — client, ScrollTrigger refresh on route change
app/_components/hero.tsx                    new     — the slider shell (server)
app/_components/hero-slider.tsx             new     — client, crossfade + tabs
app/_components/credential-strip.tsx        new
app/_components/services-grid.tsx           new
app/_components/proof-grid.tsx              new
app/_components/aog-band.tsx                new
app/_components/quote-band.tsx              new
app/about/page.tsx                          new
app/services/page.tsx                       new
app/services/[slug]/page.tsx                new     — generateStaticParams + generateMetadata
app/compliance/page.tsx                     new
app/contact/page.tsx                        new
app/contact/_components/quote-form.tsx      new     — client, all states
app/privacy/page.tsx                        new
app/terms/page.tsx                          new
app/not-found.tsx                           new
app/sitemap.ts                              new
app/robots.ts                               new
app/opengraph-image.tsx                     new     — ImageResponse from tokens
app/services/[slug]/opengraph-image.tsx     new     — per-service, uses ref + name
components/system/breadcrumb.tsx            new     — SERVICES / AER-01, fills Header's slot
components/system/prose.tsx                 new     — typographic block for the legal pages
content/home.ts                             new     — hero slides, proof points
content/legal.ts                            new     — privacy and terms section skeletons
lib/schema.ts                               new     — the shared zod schema
lib/actions.ts                              new     — the quote server action
lib/tk.ts                                   new     — TK detection and formatting
lib/site.ts                                 new     — siteUrl, read once
types/service.ts                            edit    — optional `h1`
types/home.ts                               new     — HeroSlide, ProofPoint
package.json                                edit    — gsap + @gsap/react (approved; nothing else)
.env.example                                edit    — uncomment what is now used
```

## Design plan

Grid is `grid-cols-12` with `gap-6` inside `Container` throughout. Section rhythm is
`py-16 md:py-24`. Every section opens with `SectionHeader`, which carries its own gold hairline.

### `/` — Home

The page's job is credibility, then routing to a service. Order is deliberate: prove the company
is real and at the airport before asking for anything.

```
┌─ HERO ────────────────────────────────────────────────── navy, full-bleed ─┐
│  [ image plane crossfades — 3 slides, TK photography ]                     │
│                                                                            │
│  AIR CARGO · MMIA · LAGOS                      label-caps, gold            │
│  Air cargo Nigeria, moved                      h1, display-lg-mobile       │
│  from a hangar at MMIA.                        md:display-lg, on-primary   │
│  Freight forwarding, AOG support and …         body-lg, primary-fixed-dim  │
│  [ Request a quote ]  [ See services ]         primary + secondary         │
│                                                                            │
│  ──────────────────────────────────────────    gold hairline               │
│  01 ▸ 02   03      Caption for the live slide  tabs left, caption right    │
└────────────────────────────────────────────────────────────────────────────┘
```

`min-h-[36rem] md:min-h-[42rem]`, content anchored bottom-left, `col-span-12 lg:col-span-7`.
The `h1` contains "air cargo Nigeria" once; "freight forwarding Lagos" lands in the standfirst.

```
┌─ CREDENTIAL STRIP ───────────────────────── surface, 4 cols at md ─┐
│ REGISTRATION   │ BASE          │ SERVICE LINES │ NCAA STATUS       │
│ RC 9789810     │ MMIA, Ikeja   │ Six           │ ● Application in  │
│                │ Lagos         │               │   progress        │
└────────────────────────────────────────────────────────────────────┘
```

Separated by gold hairlines (`divide-x` at `md`, `divide-y` below). This is the section that
answers "credentialed and airport-adjacent" in one screenful. The StatusDot is `live` and says
what it says — section 11 means it must read as an application, never as a grant.

**Services** — `SectionHeader` "What we move" + six `ServiceCard`s,
`col-span-12 md:col-span-6 lg:col-span-4`.

**Proof** — `SectionHeader` "Why the hangar matters" + four `Card`s at
`md:col-span-6 lg:col-span-3`, each a `label-caps` code, a `headline-md` claim and two lines.
Claims are structural facts only (airside address, single coordinator, documentation, regulated
filing) — no tonnage, no years, no client names.

**AOG band** — navy, full-bleed. `SectionHeader tone="dark"`, one paragraph, one primary button
to `/services/aviation-support`. Section 13 calls AOG the highest-intent term on the site; this
is the route to it without duplicating that page's `h1`.

**Quote band** — navy. Heading, the phone number as a `tel:` link at `headline-md`, primary
button to `/contact`, WhatsApp as tertiary.

JSON-LD: `Organization` — `legalName`, `identifier` (the RC number), `telephone`, both
`PostalAddress` entries with the HQ first, `url`. `sameAs` is omitted entirely rather than
guessed at; `logo` is omitted until an asset exists.

### `/services` — index

`SectionHeader` as `h1`, standfirst, then all six `ServiceCard`s in the same 3/2/1 grid. Below,
a "How a shipment runs" band restating the four generic stages, then the quote band. No
`Organization` JSON-LD here — it belongs on one page only.

### `/services/[slug]` — six pages

Breadcrumb `SERVICES / AER-01` fills the `Header` slot.

```
┌─ TITLE ─────────────────────────────────────────────────── surface ─┐
│ AER-02 · AVIATION SUPPORT SERVICES            label-caps, ink-muted │
│ AOG support in Nigeria, from a                h1, display-lg        │
│ hangar at MMIA                                                      │
│ [intro paragraph]                             body-lg, max-w-2xl    │
│ ─────────────────────────────────────────     gold hairline         │
└─────────────────────────────────────────────────────────────────────┘

┌─ col-span-12 lg:col-span-8 ──────────────┐ ┌─ lg:col-span-4 ───────┐
│ SCOPE OF SERVICE                         │ │ sticky top-24         │
│ ── item ─────────────────────────────    │ │ ┌───────────────────┐ │
│ ── item ─────────────────────────────    │ │ │ AER-02            │ │
│ ── TO CONFIRM  item ─────────────────    │ │ │ Request a quote   │ │
│                                          │ │ │ [ Request a quote]│ │
│ HANDLING SEQUENCE                        │ │ │ +234 808 452 7523 │ │
│ 01  Call and scope                       │ │ │ WhatsApp          │ │
│     detail…                              │ │ └───────────────────┘ │
│ 02  Locate and secure                    │ └───────────────────────┘
│ …                                        │
└──────────────────────────────────────────┘
```

Scope is a `divide-y divide-gold` list, not a bulleted `ul` — the hairline rhythm is the system's
own device and a disc bullet is not in it. Sequence stages are a two-column row per stage: the
`code` as a `label-caps` gold-on-surface… **no** — gold fails on surface, so the code is
`ink-muted` `label-caps` and the stage title is `headline-md` navy.

FAQ renders only when `service.faq` is set. All six are currently unset, so no FAQ block and no
`FAQPage` JSON-LD ships; the branch exists and is unreachable until copy lands.

JSON-LD: `Service` (`name`, `description`, `serviceType`, `provider` → the organisation,
`areaServed` Nigeria and West Africa) plus `BreadcrumbList`.

`generateStaticParams` returns the six slugs; an unknown slug calls `notFound()`.

### `/about`

`SectionHeader` as `h1` "About Aeronex", the positioning line from `COMPANY`, then:

- **What we do** — two paragraphs and the six service names as a `DataList`.
- **Where we are** — two `Card`s, HQ first and labelled as headquarters, branch second. Never
  reordered (section 12).
- **Regulatory position** — a `Card` with the `StatusDot` and one paragraph, linking to
  `/compliance`.
- **The company** — a TK block: history, leadership, staff, capacity. Marked, not written.

### `/compliance`

Section 3: it is a document, so it leads with the table.

```
REF              DOCUMENT                       AUTHORITY        STATUS
RC 9789810       Certificate of Incorporation   CAC              ● Registered
{{ TK: ref }}    Registration as an Agent of…   NCAA             ● Application in progress
…
```

Column headers are `label-caps` on a navy `<thead>`; rows `divide-y divide-gold`; `ref` and
status columns `tabular-nums`. Notes render under their row in `ink-muted`. A standing note above
the table states that a status of "to confirm" means the document has not been supplied for
publication — so an incomplete table reads as honest rather than as an omission.

### `/contact`

Section 3: the form is the page, addresses are the supporting evidence.

```
┌─ col-span-12 lg:col-span-7 ──────────┐ ┌─ lg:col-span-5 ───────────┐
│ REQUEST A QUOTE           h1          │ │ HEADQUARTERS              │
│ [ Company    ] [ Contact name ]       │ │ EAN Jet Hangar, …         │
│ [ Email      ] [ Phone        ]       │ │ ── gold hairline ──       │
│ [ Service required ▾ ]                │ │ BRANCH                    │
│ [ Origin     ] [ Destination  ]       │ │ 3, Emmanuel A. Ajiboye…   │
│ [ Cargo description        ]          │ │ ── gold hairline ──       │
│ [ Message                  ]          │ │ Call · WhatsApp · email   │
│ [ Turnstile ]                         │ └───────────────────────────┘
│ [ Send request ]                      │
└───────────────────────────────────────┘
```

Service required is a native `<select>` populated from `content/services/index.ts`, styled to
A6's input spec — a native select is keyboard- and screen-reader-correct on every device and
needs no shadcn primitive.

**States, all built:**

| State | Behaviour |
| --- | --- |
| default | Nine fields, empty, `Send request` enabled |
| per-field invalid | Message under the field, `aria-invalid`, `aria-describedby`; focus moves to the first invalid field on submit |
| submitting | Button reads `Sending…`, disabled, `aria-busy` on the form |
| success | The form is replaced in place by a confirmation reading **Request sent**, with the reference `AQR-<yyyymmdd>-<6 chars>` and a line saying what happens next |
| error | The form is kept with its values, an error block states what failed, and offers the phone number and WhatsApp as the fallback route |
| JS disabled | The form still posts to the server action and the page re-renders with the result |

### `/privacy` and `/terms`

One `Prose` column at `max-w-2xl`, `h1` + numbered `h2` sections, each body `{{ TK: ... }}`.
Legal name and RC number stated in full at the head, per section 11.

### `not-found`

Navy, `display-lg` "Page not found", one line, primary button to `/` and tertiary to `/services`.
An empty state that is an invitation to act, per section 7.

### OG images

`ImageResponse` at 1200×630, built from the token values: navy ground, gold hairline, `AERONEX`
wordmark, and — on service pages — the reference code and name. Fonts fall back to the system
stack inside `ImageResponse` rather than fetching Manrope at build; the mark reads correctly
without it and the alternative is a network fetch during the build.

### Responsive

| Breakpoint | Hero | Service grid | Service page | Contact | Compliance table |
| --- | --- | --- | --- | --- | --- |
| `< md` | 1 col, `min-h-[36rem]`, tabs wrap | 1 col | 1 col, quote band after sequence | 1 col, aside below | scrolls in its container |
| `md` | 1 col, wider type | 2 col | 1 col | 1 col | full width |
| `lg` | text `col-span-7` | 3 col | 8 / 4 with sticky aside | 7 / 5 | full width |

Page margins 20 → 64px at `md` via `Container`. Tap targets ≥ 44px. No horizontal scroll on the
page itself at any width from 320px up.

## Requirements

1. All twelve routes exist and are prerendered. `npm run build` marks nothing dynamic.
2. Every page exports metadata with a title and a description, and
   `alternates.canonical`. Service pages generate both from `content/services/`.
3. Exactly one `h1` per page. Heading levels never skip. `/services/aviation-support` names AOG
   in its `h1`.
4. No primary term appears as the primary on two pages. `/` owns "air cargo Nigeria"; no other
   page uses it in its `h1` or title.
5. JSON-LD: `Organization` on `/` only, `Service` + `BreadcrumbList` on each service page,
   `LocalBusiness` for both offices on `/contact` with the HQ as primary. Every value is read
   from `lib/constants.ts` or `content/`; none is typed into the JSON-LD block. `<` is escaped
   to `<`. Geo is omitted where `OFFICE_GEO` is TK rather than emitting a placeholder
   coordinate.
6. The hero slider: crossfade only, fixed `h1`, `role="tablist"` with `aria-selected` and
   `aria-controls`, pause on hover / focus-within / hidden tab, and a
   `prefers-reduced-motion: reduce` branch that renders slide one and never auto-advances.
7. Every `{{ TK: ... }}` that reaches the page is visibly marked as outstanding and can never be
   read as an asserted capability.
8. No fabricated credential, membership, client, tonnage, fleet, staff count, or approval
   anywhere. Nothing on any page states or implies the NCAA registration is granted.
9. `RC 9789810` and the legal name appear exactly as in Appendix B on `/compliance`, `/privacy`,
   `/terms` and in the footer.
10. The quote form implements every state in the table above, validates through one `lib/schema.ts`
    on both client and server, and never reports success unless the server action returned it.
11. Validation is hand-written against one field table in `lib/schema.ts`, used by both the
    client and the server action. The action logs server-side and returns the fallback state
    carrying the phone number and WhatsApp link. Turnstile loads from Cloudflare's script tag and
    engages only when both env keys are set. `zod`, `resend` and any Turnstile package stay
    uninstalled.
12. No `shadow-*`, no `dark:`, no raw hex, no arbitrary font size in any new file.
13. `"use client"` appears only on `app/_components/hero-slider.tsx`,
    `app/contact/_components/quote-form.tsx` and the three files in `components/motion/`. No page
    and no layout is a client component, and no GSAP import appears outside `components/motion/`.
14. `app/globals.css`, `AGENTS.md`, `design/`, `prompts/01`, `prompts/02`, `next.config.ts`,
    `tsconfig.json` and `eslint.config.mjs` are not modified.
15. The composite specimen is gone.

## Acceptance criteria

- `npm run lint` — zero warnings.
- `npm run typecheck` — zero errors.
- `npm run build` — succeeds; the route table lists all twelve pages plus `/_not-found`,
  `/sitemap.xml` and `/robots.txt`, every one `○ (Static)`.
- `grep -rniE '#[0-9a-f]{3,8}' app components lib content types` returns nothing.
- `grep -rn 'shadow-\|dark:' app components lib content types` returns nothing.
- `grep -rln 'use client' app components` lists exactly seven files: `hero-slider`,
  `quote-form`, the three in `components/motion/`, `nav-link` and `mobile-nav`.
- No file outside `components/motion/` imports from `gsap`.
- `grep -rn 'RC 9789810\|EAN Jet Hangar\|808 452' app components` returns nothing — every
  instance resolves through `lib/constants.ts`.
- Each built page contains exactly one `<h1>`.
- `git status --short` shows no modification to `app/globals.css`, `AGENTS.md`, `design/`, or
  prompts 01 and 02.
- The `Organization`, `Service` and `LocalBusiness` blocks parse as JSON and carry no
  placeholder value.

## Checks to run

```bash
npm run lint
npm run typecheck
npm run build
npm run dev     # manual verification below
```

## Manual test steps

1. `npm run dev` → `http://localhost:3000` at 1440px. The hero fills the fold, the `h1` is
   readable immediately, and the slide plane crossfades after 7 seconds.
2. Click tab `03`. The caption changes, auto-advance restarts from that slide. Tab into the
   tablist and drive it with the arrow keys.
3. Hover the hero. Auto-advance pauses. Move away — it resumes.
4. DevTools → Rendering → emulate `prefers-reduced-motion: reduce`. Reload. Slide one shows, no
   auto-advance, tabs still switch slides, and every section is fully visible with no fade — no
   content is ever gated behind an animation.
5. Scroll `/` slowly. Sections fade and rise by no more than 32px, once each. Navigate to
   `/services` and back — reveals fire at the right scroll positions, not stale ones.
6. Walk every footer link. None 404s. `/privacy` and `/terms` render with visible TK markers.
7. Open `/services/aviation-support`. The breadcrumb reads `SERVICES / AER-02`, the `h1` names
   AOG, the quote aside sticks while the scope and sequence scroll past it.
8. View source on that page. Title, description, canonical, `Service` and `BreadcrumbList`
   JSON-LD are all in the initial HTML.
9. On `/contact`, submit the empty form. Every required field shows its own message and focus
   lands on the first one. Nothing is sent.
10. Fill it correctly and submit. The button reads `Sending…`. With no mail transport installed
    the fallback state returns, carrying the reference, the phone number and the WhatsApp link,
    and it never claims the request was emailed.
11. Disable JavaScript. Reload `/contact` and submit — the server action still runs and the page
    re-renders with the result.
12. `/compliance`: the table leads the page, rules between rows are 1px not 2px, and every
    unsupplied row is marked "to confirm".
13. Resize to 375px. The sticky contact bar is present, the compliance table scrolls inside its
    own container, and the page itself has no horizontal scroll at 320px.
14. Run Axe DevTools on `/`, `/services/aviation-support` and `/contact`. Zero violations.
15. Paste `/` and `/services/airline-agency` into the Rich Results Test.
