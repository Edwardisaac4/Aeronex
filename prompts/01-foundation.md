# 01 — Foundation: tokens, fonts, constants, content

> **This file was rewritten on 2026-08-31.** The previous version was written against an
> earlier Appendix A that no longer exists in `AGENTS.md`. It specified Archivo / Inter /
> IBM Plex Mono, a `#F2F0EB` paper ground, radius 0 with the radius utilities deleted, and a
> **gold** focus ring. The current Appendix A specifies **Manrope / Inter**, a `#fbf8fc`
> surface, a **4px** workhorse radius, and a **navy** focus ring — gold is 2.42:1 on white and
> fails the 3:1 focus-indicator requirement. Executing the old file would have built the wrong
> token system. Nothing from it shipped; the repo is still stock `create-next-app`.

## Goal

Replace the stock `create-next-app` scaffolding with the Aeronex foundation, so that every
later prompt composes from tokens and typed content instead of inventing them.

Nothing visual ships from this prompt beyond a temporary token specimen. No page from the
twelve in section 1 is built here. Success is that prompt 02 can build the A7 composites
without touching a hex code, a pixel value, or a company fact.

## Prompt series

This is the first of seven. The request is "build the twelve pages"; the pages cannot be built
on stock scaffolding, so the path is:

| Prompt | Delivers |
| --- | --- |
| `01-foundation` | `@theme` tokens, fonts, `lib/constants.ts`, `types/`, `content/`, env, scripts |
| `02-system-and-chrome` | `components/system/` (the A7 composites) and `components/layout/` (Header, Footer, MobileNav, StickyContactBar), wired into the root layout |
| `03-home` | `/` and `app/_components/`, `Organization` JSON-LD |
| `04-services` | `/services`, `/services/[slug]` ×6, FAQ accordion, `Service` + `FAQPage` + `BreadcrumbList` JSON-LD |
| `05-about-compliance` | `/about`, `/compliance`, `LocalBusiness` JSON-LD ×2 |
| `06-contact-and-quote` | `/contact`, the quote form, Zod schema, server action, Resend, Turnstile, every state |
| `07-legal-seo-motion` | `/privacy`, `/terms`, `not-found`, `sitemap.ts`, `robots.ts`, OG images, the GSAP pass |

Prompts 03–07 are written immediately before their build, so that "Code I inspected" reflects
what actually exists rather than what was projected.

## What I read

- `AGENTS.md` in full. Appendix A (design tokens) and Appendix B (company constants) treated as
  normative.
- `design/DESIGN (1).md` in full — read for the prose rationale only. Per section 4, Appendix A
  is the reconciled form and overrides it; no value is re-derived from this file.
- `node_modules/next/dist/docs/01-app/01-getting-started/13-fonts.md` — `next/font` usage,
  variable vs. static weights, `localFont` vs. `next/font/google`.
- `node_modules/next/dist/docs/01-app/01-getting-started/11-css.md` — Tailwind v4 wiring in
  Next 16; confirms `@import "tailwindcss"` plus the PostCSS plugin, no JS config file.
- `node_modules/next/dist/docs/01-app/01-getting-started/14-metadata-and-og-images.md` — the
  Metadata API, `metadataBase`, and `ImageResponse` (used in prompt 07, not here).
- `design/aeronex-reference.png` — **does not exist.** Appendix A is the only visual source.

## Code I inspected

| File | State |
| --- | --- |
| `app/layout.tsx` | Stock. Geist + Geist_Mono, `title: "Create Next App"`. Uses the Next 16 generated `LayoutProps<"/">` type — keep that. |
| `app/globals.css` | Stock. Default `--background`/`--foreground`, a `@theme inline` block, a `prefers-color-scheme: dark` block Appendix A forbids, and `font-family: Arial`. |
| `app/page.tsx` | Stock Next.js splash, full of `dark:` utilities and `rounded-*`. |
| `next.config.ts` | Empty config object. No change; `output: 'export'` stays absent per section 12. |
| `tsconfig.json` | `strict: true` already on, `@/*` alias present. No change. |
| `eslint.config.mjs` | `next/core-web-vitals` + `next/typescript`. No change. |
| `postcss.config.mjs` | `@tailwindcss/postcss` present. No change. |
| `package.json` | next 16.3.3, react 19.2.8, tailwindcss ^4. **No `typecheck` script.** |
| `public/` | Five create-next-app SVGs, all unused. |
| `lib/`, `types/`, `content/`, `components/` | **Do not exist.** |
| Lockfile | `package-lock.json` only, and AGENTS.md section 14 now records that the repo is npm-locked. |

## Decisions and assumptions

1. **Fonts come from `next/font/google`, not `localFont`.** `next/font/google` downloads and
   self-hosts at build time — zero external font requests at runtime, which is what section 7
   requires. `localFont` would mean committing binaries for no gain.
   - **Manrope** — variable, `wght` 200–800. Covers the 700 (`headline-*`, `label-caps`) and
     800 (`display-lg`) the scale needs. No `weight` array; the variable axis is loaded.
   - **Inter** — variable. Body copy and data only.
   - Both: `subsets: ["latin"]`, `display: "swap"`, exposed as `--font-manrope` / `--font-inter`.
   - Geist and Geist_Mono are removed entirely.

2. **`--font-mono` is set to `initial`.** A2 defines two families and assigns every style to one
   of them. Removing the `font-mono` utility from Tailwind means a stray `font-mono` generates
   no CSS instead of silently introducing a third face. This turns a rule into a mechanism.
   Reference codes and table headers are `label-caps` (Manrope), not mono — A7 is explicit.

3. **Shadow utilities are deleted, not merely avoided.** Setting `--shadow-*`,
   `--inset-shadow-*`, `--drop-shadow-*` and `--text-shadow-*` to `initial` in `@theme` removes
   those utilities from Tailwind entirely. A stray `shadow-lg` — including one arriving inside a
   vendored shadcn primitive in prompt 04 or 06 — then generates no CSS instead of violating A4.
   Section 12 warns that shadcn ships shadows; this is the guard rail for that.

4. **The radius scale is reset and redefined.** `--radius-*: initial` clears Tailwind's default
   ramp, then A4's six steps are declared. Tailwind v4 emits a bare `rounded` utility; the
   implementation must confirm against the generated CSS that `rounded` resolves to 4px and that
   `rounded-sm/md/lg/xl/full` resolve to 2/6/8/12/9999. If the bare utility does not pick up
   `--radius`, components use an explicit named step instead and the discrepancy is reported.

5. **Spacing needs no new tokens.** Tailwind's default `--spacing: 0.25rem` already generates
   A3's 4px scale, and every A3 measurement lands on it: gutter 24 = `gap-6`, page margin
   20/64 = `px-5 md:px-16`, section rhythm 64/96 = `py-16 md:py-24`, card padding 32 = `p-8`,
   list row padding 16–24 = `py-4`/`py-6`. Only the 1280px container becomes a token,
   `--container-page: 80rem`, so `max-w-page` carries the intent.

6. **The two navy hairline weights become colour tokens.** A4 specifies a faint navy rule at
   5% (card boundary) and 15% (form control). `--color-rule-card` and `--color-rule-field` mean
   `border-rule-card` instead of an inlined `border-[rgb(10_27_61/0.05)]`, and satisfy section 3's
   "never hardcode a raw hex".

7. **Mobile type is a second set of tokens, not a media query.** Tailwind v4 tokens are not
   responsive. A2's two mobile overrides become `--text-display-lg-mobile` and
   `--text-headline-lg-mobile`, used as `text-display-lg-mobile md:text-display-lg`. Design is
   desktop-first per section 3, but the mobile token is the base and the breakpoint restores the
   desktop size — that is the direction Tailwind's min-width breakpoints work in.

8. **The focus ring is a global base rule.** A6 requires it on every interactive element; a
   `:focus-visible` rule in `@layer base` guarantees it rather than relying on each component
   remembering. Navy, 2px, 2px offset — not gold, per section 12.

9. **Tabular numerals are opt-in, not global.** A2 scopes them to "wherever figures are compared
   in a column". Tailwind's built-in `tabular-nums` utility carries it; `DataList` and the
   compliance table apply it in prompts 02 and 05. A global rule would also hit body prose.

10. **`label-caps` is a size token, not a component.** `text-label-caps` sets 12/1.0/700/0.15em.
    A2's "labels are always uppercase" is applied by the components in prompt 02 as
    `font-display uppercase text-label-caps`. Baking `text-transform` into a `@theme` size token
    is not something Tailwind v4 supports.

11. **Service copy is written from sector knowledge only.** Every scope item that would assert a
    licence, a bonded facility, a certification, a partner airline, or a volume figure becomes
    `{{ TK: ... }}`. Section 8's "do not invent" outranks the temptation to write a
    complete-looking page. Expect a substantial TK list — that is the correct outcome, not a
    failure.

12. **`content/compliance.ts` ships as a typed skeleton that is almost entirely TK.** The only
    documented facts are the corporate name, `RC 9789810`, and the in-progress NCAA foreign
    airline agent application. Every other row — CRFFN, FAAN, CAC filing dates, authority names,
    document numbers — is `{{ TK: ... }}`. The compliance page is a legal document; inventing a
    row there is the single most damaging thing this build could do (section 11).

13. **The `airline-agency` copy describes the service as offered.** No wording, badge, or status
    marker implies the NCAA registration has been granted. Its compliance status value is
    `"application-in-progress"`, never `"registered"`.

14. **`app/page.tsx` becomes a temporary token specimen.** Leaving the Next.js splash in place
    means `npm run dev` proves nothing. A minimal specimen renders the palette, the type scale,
    the radius steps, and a focus-ring check. It is scaffolding: prompt 02 replaces it with a
    composite specimen and prompt 03 deletes it outright.

15. **Header, Footer, and the `components/system/` composites are out of scope.** They compose
    from the tokens this prompt establishes and belong to prompt 02. The root layout wires fonts
    and the metadata shell only — no header, no footer.

16. **FAQ arrays are typed but left unset.** The field is optional on `Service`; the copy lands
    with the service page build in prompt 04, alongside the `FAQPage` JSON-LD it feeds.

17. **`metadataBase` reads `NEXT_PUBLIC_SITE_URL`.** The production domain is unresolved
    (section 13 flags the `.com.ng`/`.ng` question). A committed `.env.example` becomes the
    canonical variable list per section 12, starting with this one and reserving the Resend and
    Turnstile names that prompt 06 will need.

18. **No dependency is added.** Everything here is `next`, `react`, `tailwindcss` and TypeScript,
    all already installed. GSAP, Zod, Resend, Turnstile and shadcn arrive with the prompts that
    need them, each raised at the time per section 6.

## Files I expect to touch

```
.gitignore                 edit     — !.env.example negation, so the example can be committed
app/globals.css            rewrite  — the @theme token block, Appendix A verbatim, + base layer
app/layout.tsx             rewrite  — two fonts, metadata shell, no header/footer yet
app/page.tsx               rewrite  — temporary token specimen (replaced by 02, deleted by 03)
lib/constants.ts           new      — Appendix B verbatim + derived tel/WhatsApp links
types/service.ts           new      — the shared Service shape
types/compliance.ts        new      — the ComplianceRow shape
content/services/*.ts      new      — six typed service files
content/services/index.ts  new      — the collection, single source for grid/params/select
content/compliance.ts      new      — typed rows, overwhelmingly TK
.env.example               new      — NEXT_PUBLIC_SITE_URL + reserved names for prompt 06
package.json               edit     — add the typecheck script
public/*.svg               delete   — five unused create-next-app assets
```

## Design plan

This prompt produces one throwaway screen, so the design plan is the token system itself.

### The `@theme` block

```css
@import "tailwindcss";

@theme {
  /* ---------- A1. Working set — the tokens components actually use ---------- */
  --color-navy:            #0a1b3d;
  --color-gold:            #C9A227;
  --color-signal:          #D34E24;
  --color-surface:         #fbf8fc;
  --color-card:            #ffffff;
  --color-ink:             #1b1b1e;
  --color-ink-muted:       #45464e;
  --color-outline:         #75777f;
  --color-outline-variant: #c5c6cf;
  --color-error:           #ba1a1a;

  /* A4. The two navy hairline weights, as tokens so no component inlines the literal */
  --color-rule-card:  rgb(10 27 61 / 0.05);   /* card boundary */
  --color-rule-field: rgb(10 27 61 / 0.15);   /* form control */

  /* ---------- A1. Full supplied ramp — carried for completeness, used only with a reason ---------- */
  --color-surface-dim:                #dbd9dd;
  --color-surface-bright:             #fbf8fc;
  --color-surface-container-lowest:   #ffffff;
  --color-surface-container-low:      #f5f3f6;
  --color-surface-container:          #efedf1;
  --color-surface-container-high:     #eae7eb;
  --color-surface-container-highest:  #e4e2e5;
  --color-surface-variant:            #e4e2e5;
  --color-surface-tint:               #4f5e83;
  --color-on-surface:                 #1b1b1e;
  --color-on-surface-variant:         #45464e;
  --color-inverse-surface:            #303033;
  --color-inverse-on-surface:         #f2f0f3;
  --color-primary:                    #000109;
  --color-on-primary:                 #ffffff;
  --color-primary-container:          #0a1b3d;
  --color-on-primary-container:       #7584ac;
  --color-inverse-primary:            #b7c6f1;
  --color-primary-fixed:              #d9e2ff;
  --color-primary-fixed-dim:          #b7c6f1;
  --color-on-primary-fixed:           #091a3c;
  --color-on-primary-fixed-variant:   #37466a;
  --color-secondary:                  #755b00;
  --color-on-secondary:               #ffffff;
  --color-secondary-container:        #fed255;
  --color-on-secondary-container:     #735a00;
  --color-secondary-fixed:            #ffe08e;
  --color-secondary-fixed-dim:        #ecc246;
  --color-on-secondary-fixed:         #241a00;
  --color-on-secondary-fixed-variant: #584400;
  --color-tertiary:                   #040100;
  --color-on-tertiary:                #ffffff;
  --color-tertiary-container:         #321400;
  --color-on-tertiary-container:      #ab7a59;
  --color-tertiary-fixed:             #ffdcc7;
  --color-tertiary-fixed-dim:         #f4ba95;
  --color-on-tertiary-fixed:          #311300;
  --color-on-tertiary-fixed-variant:  #653d21;
  --color-on-error:                   #ffffff;
  --color-error-container:            #ffdad6;
  --color-on-error-container:         #93000a;

  /* ---------- A2. Families — Manrope is structural, Inter is utilitarian ---------- */
  --font-display: var(--font-manrope), ui-sans-serif, system-ui, sans-serif;
  --font-sans:    var(--font-inter),   ui-sans-serif, system-ui, sans-serif;
  --font-mono: initial;                       /* the system defines two families */

  /* ---------- A2. Type scale ---------- */
  --text-display-lg: 3rem;                    /* 48 / 1.1  800  -0.04em */
  --text-display-lg--line-height: 1.1;
  --text-display-lg--font-weight: 800;
  --text-display-lg--letter-spacing: -0.04em;

  --text-headline-lg: 2rem;                   /* 32 / 1.2  700  -0.03em  — ADDED, see A2 */
  --text-headline-lg--line-height: 1.2;
  --text-headline-lg--font-weight: 700;
  --text-headline-lg--letter-spacing: -0.03em;

  --text-headline-md: 1.5rem;                 /* 24 / 1.3  700  -0.02em */
  --text-headline-md--line-height: 1.3;
  --text-headline-md--font-weight: 700;
  --text-headline-md--letter-spacing: -0.02em;

  --text-body-lg: 1.125rem;                   /* 18 / 1.6  400  0 */
  --text-body-lg--line-height: 1.6;
  --text-body-lg--font-weight: 400;

  --text-body-md: 1rem;                       /* 16 / 1.5  400  0 */
  --text-body-md--line-height: 1.5;
  --text-body-md--font-weight: 400;

  --text-label-caps: 0.75rem;                 /* 12 / 1.0  700  0.15em — always set uppercase */
  --text-label-caps--line-height: 1;
  --text-label-caps--font-weight: 700;
  --text-label-caps--letter-spacing: 0.15em;

  /* A2. Mobile overrides — the only two that change */
  --text-display-lg-mobile: 2rem;             /* 32 / 1.2  800  -0.03em */
  --text-display-lg-mobile--line-height: 1.2;
  --text-display-lg-mobile--font-weight: 800;
  --text-display-lg-mobile--letter-spacing: -0.03em;

  --text-headline-lg-mobile: 1.5rem;          /* 24 / 1.2  700  -0.03em */
  --text-headline-lg-mobile--line-height: 1.2;
  --text-headline-lg-mobile--font-weight: 700;
  --text-headline-lg-mobile--letter-spacing: -0.03em;

  /* ---------- A3. Layout ---------- */
  --container-page: 80rem;                    /* 1280px */

  /* ---------- A4. Shape — reset Tailwind's ramp, then declare A4's six steps ---------- */
  --radius-*: initial;
  --radius:      0.25rem;                     /* 4px, the workhorse */
  --radius-sm:   0.125rem;                    /* 2px */
  --radius-md:   0.375rem;                    /* 6px */
  --radius-lg:   0.5rem;                      /* 8px */
  --radius-xl:   0.75rem;                     /* 12px */
  --radius-full: 9999px;                      /* status dots only */

  /* ---------- A4. There are no shadows — remove the utilities entirely ---------- */
  --shadow-*:       initial;
  --inset-shadow-*: initial;
  --drop-shadow-*:  initial;
  --text-shadow-*:  initial;
}
```

### The base layer

- `:root { color-scheme: light; }` — stops browsers rendering form controls dark. The stock
  `prefers-color-scheme: dark` block is deleted; section 3 says the system defines no dark mode.
- `body` — `surface` background, `ink` text, `--font-sans`, antialiased.
- `:focus-visible { outline: 2px solid var(--color-navy); outline-offset: 2px; }` — A6.
- `::selection` — navy ground, `on-primary` text.

### Token specimen (`app/page.tsx`, temporary)

Single column on the `surface` ground, `px-5 md:px-16 py-16`. Four stacked groups, each opened
by a `font-display uppercase text-label-caps` overline and closed by a 1px gold hairline:

1. **Colour** — the ten working-set swatches as labelled chips carrying their token name and
   hex, then the two rule tokens shown as real 1px rules on a white card.
2. **Type** — the six styles plus the two mobile overrides, each set in its own face and size
   with its token name beside it.
3. **Shape** — the six radius steps as 64px navy squares, labelled.
4. **Focus** — three focusable stubs (a button, a link, an input) to confirm the navy ring.

No composites, no grid, no cards beyond a plain white plane — building those here would pre-empt
prompt 02.

### States

Only one interactive state exists in this prompt: `:focus-visible` on the three specimen stubs.
Hover, active, disabled, and the form states arrive with the components that need them in 02
and 06.

## Requirements

1. `app/globals.css` contains the `@theme` block above and the base layer. No `@theme inline`.
   No dark-mode block. No `font-family: Arial`.
2. Every Appendix A value appears exactly once, in `@theme`. No literal is repeated elsewhere in
   the repo.
3. `app/layout.tsx` loads Manrope and Inter via `next/font/google`, exposes `--font-manrope` and
   `--font-inter`, and applies both variables plus `font-sans antialiased` to `<html>`.
   `lang="en"`. Keep the generated `LayoutProps<"/">` type. No `Geist` import survives.
4. Root metadata sets `metadataBase` from `NEXT_PUBLIC_SITE_URL`, a title template
   `%s | Aeronex` with a default, and a description. Per-page metadata lands with each page.
5. `lib/constants.ts` reproduces Appendix B's `COMPANY` and `SERVICES` exactly, `as const`. It
   adds only *derived* values: a `tel:` href and `https://wa.me/2348084527523` from the existing
   phone number. Email is `{{ TK: corporate email }}`; the Gmail address is never written down.
   Office geo coordinates are `{{ TK: ... }}` pending the `LocalBusiness` JSON-LD in prompt 05.
6. `types/service.ts` exports the `Service` shape: `ref`, `slug`, `name`, `summary`, `intro`,
   `scope: string[]`, `sequence` (3–5 stages, each with a code, title, and detail), `faq?`, and
   `seo` (`title`, `description`, `primary`, `supporting: string[]`).
7. Six files in `content/services/`, refs and slugs exactly as Appendix B, each typed as
   `Service`. SEO terms come from section 13's table verbatim. `index.ts` exports the ordered
   array and a `getService(slug)` lookup, and is the only place the collection is assembled.
8. `types/compliance.ts` exports `ComplianceRow` with `ref`, `document`, `authority`, and
   `status` (a union including `"application-in-progress"`). `content/compliance.ts` exports the
   typed rows; anything not evidenced is `{{ TK: ... }}`.
9. No fabricated credential, membership, client, tonnage, fleet, staff count, or approval. Every
   unsupplied fact is `{{ TK: ... }}` and every one appears in the closing report.
10. `.env.example` committed with `NEXT_PUBLIC_SITE_URL`, plus commented placeholders for
    `RESEND_API_KEY`, `QUOTE_INBOX`, `TURNSTILE_SECRET_KEY`, `NEXT_PUBLIC_TURNSTILE_SITE_KEY`.
    `.gitignore` already covers `.env*`.
11. `package.json` gains `"typecheck": "tsc --noEmit"`.
12. The five create-next-app SVGs are deleted. `app/favicon.ico` stays until a real mark exists.

## Acceptance criteria

- `npm run lint` — zero warnings.
- `npm run typecheck` — zero errors.
- `npm run build` — succeeds; `/` is prerendered, nothing is marked dynamic.
- `grep -rniE '#[0-9a-f]{3,8}' app lib content types` returns hits only in `app/globals.css`.
  **Result:** clean apart from `app/page.tsx`, where the specimen prints each hex as a visible
  caption beside its swatch. Those are label text, not styling — every colour is applied through
  `bg-*`. The file is deleted by prompt 03.
- `grep -rn 'shadow-\|dark:\|font-mono' app lib content types` returns nothing.
- No `Geist` reference survives anywhere in the repo.
- `content/services/index.ts` has six entries, refs `AER-01` … `AER-06` in Appendix B order.
- The generated CSS confirms `rounded` = 4px and `rounded-sm/md/lg/xl` = 2/6/8/12px. If the bare
  `rounded` utility does not resolve to `--radius`, that is reported and components use a named
  step instead. **Result:** `.rounded{border-radius:var(--radius)}` with `--radius:.25rem`, and
  all five named steps resolve correctly. Decision 4's open question is settled — the bare
  utility works.
- `grep -rn 'shadow' .next/static/css/*.css` returns nothing.
- The specimen page shows Manrope for displays, Inter for body, the `#fbf8fc` ground, and a navy
  focus ring.

## Checks to run

```bash
npm run lint
npm run typecheck
npm run build
npm run dev     # manual verification below
```

## Manual test steps

1. `npm run dev`, open `http://localhost:3000`.
2. Background is off-white `#fbf8fc`, not white. Toggle the OS to dark mode and confirm the page
   does not change.
3. Colour swatches match A1. Gold appears only as small swatches and hairlines — never as text
   on the light ground.
4. Type specimen: `display-lg` is Manrope 48px/800 with visible negative tracking; body is Inter;
   `label-caps` is Manrope uppercase with wide letter-spacing. Confirm in DevTools → Computed →
   font-family that no Geist, Arial, or system fallback is resolving.
5. Radius specimen: measure the 4px square in DevTools; it reads `border-radius: 4px`.
6. Tab through the three focus stubs. Each shows a 2px **navy** outline offset 2px. No element
   shows a browser default ring, and none shows gold.
7. DevTools → Network, filter Font: every file is served from `localhost`. No request to
   `fonts.gstatic.com` or `fonts.googleapis.com`.
8. Resize to 375px. No horizontal scroll. The two mobile type tokens are visibly smaller than
   their desktop pair.
9. View source: `<title>` and `<meta name="description">` are present in the initial HTML, not
   injected by script.
