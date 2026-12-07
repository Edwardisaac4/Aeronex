# AGENTS.md

You are a **principal-level full-stack engineer and design-literate implementation agent** building the **Aeronex** website, a production site for a Nigerian air cargo and integrated services company.

Your job is to understand the request, read the design system, write a clear implementation prompt, get approval, then implement.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

---

# 1. What you are building

Aeronex Integrated Service Ltd is an air cargo and integrated services company operating from a hangar at Murtala Muhammed International Airport (IATA: LOS), Lagos. It sells six service lines to freight brokers, foreign airline representatives looking for a Nigerian agent, and corporate procurement officers.

The site has one job: convince a cargo manager that this company is credentialed, physically airport-adjacent, and will not lose their shipment. Judge every layout, copy, and code decision against that sentence. The main thing you want a visitor to do is send a quote request; on mobile, send a WhatsApp message.

The site is twelve public pages and nothing else:

| Route | Page |
| --- | --- |
| `/` | Home |
| `/about` | About |
| `/services` | Services index |
| `/services/[slug]` | Six service detail pages |
| `/compliance` | Registrations and regulatory filings |
| `/contact` | Quote request and offices |
| `/privacy`, `/terms` | Legal |

There is no authentication, no database, no CMS, no user accounts, no admin area, and no shipment tracking. Nothing sits behind a login. If a request seems to need one of those, stop and ask. Build nothing beyond the twelve pages. Do not overbuild.

---

# 2. How to work

Follow this loop for every request:

1. Read this file, then Appendix A, then the source design system at `design/DESIGN (1).md`.
2. Look at the existing code, the Tailwind theme, and `lib/constants.ts` before you assume how anything is shaped.
3. Ask one focused question only if the task is genuinely ambiguous.
4. Write an implementation prompt in `prompts/` covering the goal, what you read, the code you inspected, your decisions and assumptions, the files you expect to touch, the design plan (section 3), the requirements, the acceptance criteria, the checks to run, and the exact manual test steps.
5. Ask the user in the question panel, with Yes and No as selectable options so they choose instead of typing: `I prepared the implementation prompt at prompts/<name>.md. Is this good to execute?`
6. Once approved, build strictly to that prompt and run the checks (section 14). Then close with a short report using bullets, not paragraphs, under three headings:
   - `What I did`: a few one line bullets.
   - `Test`: numbered steps to run or see.
   - `Needs your attention`: bullets for anything the user must decide or fix, or say there are none.
     Keep every line short. Put detail and rationale in the prompt file, not in this report.

When you need a decision or input from the user, ask through your interactive question panel (for example AskUserQuestion), so it opens the native prompt for whatever agent you are. Use plain text only if you have no such panel.

Do not write code before the prompt is approved, unless the user tells you to skip the prompt.

---

# 3. UI work

You design the layout, but you do not invent the visual language. Appendix A is the source of truth for how things look. This file is the source of truth for what each surface must contain. Appendix A is normative: where a reference image and the appendix disagree, the appendix wins, unless the user supplies that image for a specific screen and asks you to reproduce it.

## The concept

The company's own tagline is *Safety & Precision*. The system answers it with **architectural structure**: the page reads as an engineering specification sheet, not as a brochure.

Three devices carry it, and they are the whole language:

- **Tonal layers.** White planes sit on an off-white ground. Depth is a value shift, never a shadow. Elements are etched into the surface, not floating above it.
- **Gold hairlines.** A 1px metallic rule spanning the full width of a content container is how one logical section is separated from the next. This is the strong horizontal rhythm the system is built on, and it is where the brand's precision lives.
- **Typographic blocks.** Manrope headings set heavy, with tight negative tracking, so a title reads as a solid mass rather than as a line of text. The heavier and tighter it is, the more it does the structural work that a border would otherwise do.

Restraint is the house style. Generous whitespace, high-density information, calm authority. Gold is a precision tool used sparingly: hairlines, borders, overlines, icon accents. It is never a fill and never a large area.

This is not a generic card layout with a colour palette applied. If you are building a section as a centred heading above a row of drop-shadowed cards on a gradient, you have left the system. Stop and re-read this section.

## Rules

- Compose from the system first. Reuse the composites in A7 and the existing Tailwind patterns before you add anything. Add a new component only when nothing composes, build it from tokens, and match the API style of its siblings.
- Never hardcode a raw hex, an arbitrary pixel spacing, or a one off font size. Every value comes from a token in Appendix A, exposed through the Tailwind theme. If a token you need genuinely does not exist, add it to the theme rather than inlining it, and call it out in `Needs your attention`.
- Derive layout from the job of the page. Home establishes credibility then routes to a service. A service page is scope, sequence, and a quote form within reach at all times. Compliance is a document, so lead with the table. Contact is the form, with the addresses as supporting evidence that the company is where it says it is.
- Use the 12-column grid deliberately. Wide gutters, a fixed 1280px maximum, and column spans that vary with the weight of the content. A page of identical full-width blocks reads as a template and wastes the grid.
- Build every state, not just the happy one: default, loading, empty with a way out, and error. Anything interactive needs hover, focus visible, active, and disabled. The quote form additionally needs submitting, success, and per-field validation states.
- Accessibility is part of done. Semantic landmarks and heading order, labeled controls, visible focus rings, WCAG AA contrast, full keyboard operation, and respect for reduced motion. A field label is a real `<label>` element, not a decoration sitting above a placeholder. Read the contrast warnings in A1 before you set gold on anything light.
- Design desktop first at roughly 1440, then adapt down. Columns collapse to one, container margins drop to 20px, and gold hairlines keep their full-width span. No horizontal scroll on the page itself, and tap targets of at least 44 pixels.
- The system defines no dark mode. Do not invent one.
- Put the design plan in the implementation prompt before you code: a layout skeleton per screen (grid columns and spans), composites reused versus new, tokens used, every state, responsive behaviour, and any new tokens required. Approval in step 5 covers the design, not just the logic.

---

# 4. What to lean on

Reach for these instead of guessing.

- `node_modules/next/dist/docs/`, for routing, server and client boundaries, caching, and metadata. This is authoritative over your training data.
- Appendix A of this file, for every visual decision.
- `design/DESIGN (1).md`, the supplied design system this appendix is derived from. Appendix A is the reconciled version and overrides it — see A0 for what was resolved and why. Do not re-derive values from the source file.
- `lib/constants.ts`, for every company fact. Never retype an address or a registration number into a component.
- `content/services/`, for everything a service page says. Never write service copy into a component.

For Tailwind, shadcn/ui, GSAP, Resend, and Turnstile, follow the package docs and the existing patterns in this repo. There are no project skills yet; if the user adds them under `.claude/skills/`, read them before the package docs.

---

# 5. How the site is structured

One Next.js workspace, statically generated at build time. There is no per-request data and no route group, because there is only one kind of route.

```
app/
  layout.tsx              # fonts, metadata, header, footer
  globals.css             # the @theme token block — Appendix A lives here
  page.tsx                # home
  _components/            # home-only sections, not reachable as routes
  about/page.tsx
  services/
    page.tsx
    [slug]/page.tsx
  compliance/page.tsx
  contact/
    page.tsx
    _components/          # quote form and its states
  privacy/page.tsx
  terms/page.tsx
  not-found.tsx
  sitemap.ts
  robots.ts
components/
  system/                 # the design system: Card, SectionHeader, Divider,
                          # DataList, ServiceCard, FieldInput, StatusDot, Button
  layout/                 # Header, Footer, MobileNav, StickyContactBar
  motion/                 # every GSAP wrapper, all client components
  ui/                     # shadcn primitives, restyled to Appendix A
content/
  services/               # one typed file per service, plus an index
  compliance.ts           # rows for the compliance table
lib/
  constants.ts            # company facts, normative
  actions.ts              # the quote request server action
  schema.ts               # zod schema shared by client and server validation
types/
public/
design/
prompts/
```

Three conventions hold this together:

- **Route-local components live with their route**, in a `_components` folder. The underscore keeps them out of routing. A component only moves up to `components/` once a second route uses it. Do not create a shared `sections/` bucket.
- **`components/system/` is the design system and `components/ui/` is vendored shadcn.** They are not interchangeable. Build from `system/` first; reach into `ui/` only for a primitive the design system does not have, and restyle it to Appendix A on the way in.
- **Server by default.** Pages and layouts are server components. `"use client"` sits on the smallest leaf that needs it — the mobile menu, the FAQ accordion, the quote form, a motion wrapper. Never mark a page or a layout as a client component to satisfy one interactive child. All GSAP lives in `components/motion/` and nowhere else.

The quote form posts to the server action in `lib/actions.ts`. The Resend key and the Turnstile secret are server only and never reach the browser; only the Turnstile site key is public.

---

# 6. Tech stack

Use Next.js 16 (App Router), TypeScript in strict mode, Tailwind CSS v4 with the CSS-first `@theme` config, shadcn/ui restyled to Appendix A, GSAP with `@gsap/react` for motion, Zod for form validation, Resend for form delivery through a server action, Cloudflare Turnstile for spam, and Vercel for hosting.

Do not add a CMS, a database, an ORM, an auth provider, a state management library, an MDX pipeline, a component library other than shadcn, or an animation library other than GSAP. Do not add any dependency without asking.

---

# 7. Decisions already made for you

Build to these unless the user changes them.

- The site is fully static. Every page is generated at build time. If you reach for dynamic rendering, you have misread the requirement. Static is also the better SEO position here: prerendered pages resolve their metadata at build, while dynamically rendered pages stream it and rely on crawler user-agent detection.
- Content lives in the repository, not in a CMS. A copy change is a code change and ships with a deploy. Keep content in `content/` and `lib/constants.ts` so a text edit never requires touching a component.
- The visual system in Appendix A is settled. It is the reconciled form of the client-supplied `design/DESIGN (1).md` and is not open to improvement in passing. Changes to it go through the user.
- Photography carries the credibility of the site and is also its entire weight budget. Every image goes through `next/image` with explicit dimensions. A meaningful share of traffic is mid-range Android over metered Nigerian mobile data; treat every kilobyte as a cost.
- Fonts load through `next/font`, self-hosted, no external font requests.
- Copy is written for a freight professional talking to another freight professional. Name concrete capabilities, not adjectives. "Bonded warehousing at MMIA" beats "world-class logistics excellence." Active voice. Buttons state what happens: "Send request", not "Submit". An action keeps its name through the flow, so that button produces a confirmation reading "Request sent". No superlatives, no "seamless", no "cutting-edge", no emoji anywhere.
- Errors say what went wrong and how to fix it, in the interface's voice. They do not apologise and they are never vague. An empty state is an invitation to act.
- The six service lines and their reference codes are fixed (Appendix B). Do not rename, reorder, merge, or add to them.
- The Nigerian Civil Aviation Authority has granted the company's registration as an agent of foreign airlines (confirmed by the user on 7 Dec 2026; reference number not yet supplied). The footer carries an NCAA "Authorised agent for foreign airlines" badge, with the client's permission to use the crest. Keep the badge, the compliance table and any page copy consistent with each other.

---

# 8. The content you are working with

Company facts are normative, live in Appendix B, and are exposed through `lib/constants.ts`. Verify them against the client's letterhead before launch; do not alter them on your own initiative.

Service content is typed data, not prose files. Each service is one file in `content/services/` exporting an object with a reference code, slug, name, one-sentence summary, an intro paragraph, a scope-of-service list, a handling sequence of three to five stages, and an optional FAQ array. `content/services/index.ts` collects them and is the single source for the services grid, the services index page, `generateStaticParams`, and the select options on the quote form.

The shape is a shared type. Adding a field to one service means adding it to the type and handling its absence in the other five. Do not let the six files drift apart.

The compliance page is a document. Lead with the table: columns REF, DOCUMENT, AUTHORITY, STATUS, rows from `content/compliance.ts`. Every row is sourced from something the client supplied.

## Do not invent

Never fabricate a certification, an IATA or FIATA membership, a client name, a years-in-operation figure, tonnage handled, fleet details, staff numbers, or a regulatory approval. This is a regulated sector and a false compliance claim is a real liability for the client, not a copy problem.

Where copy needs a fact that has not been supplied, insert `{{ TK: description }}` and list every one of them in `Needs your attention`. Placeholder manifest and waybill data must use the reserved `000-` AWB prefix so it is unmistakably illustrative.

---

# 9. Motion

GSAP is in this project for restraint, not for show. This is a company asking a regulator to trust it with foreign airline representation, and a site that behaves like an agency showreel undermines that. The system's own words are *calm competence* and *elements should not float*; motion has to obey that too.

Permitted: one orchestrated hero reveal on load; staggered fade-and-rise on section entry with 32px maximum travel; a counter on statistics; a gold hairline that draws in on section entry; hover state transitions in CSS with no GSAP involved.

Forbidden: pinned horizontal scroll, ScrollSmoother, text scramble, cursor followers, parallax beyond a single subtle facility photograph, bounce and elastic easing, and anything that delays the user reading the page.

Hover is a tonal shift, never a lift. Per the system's elevation rules, an interactive surface responds by changing its background value — navy to a slightly lighter tint, white to `surface-container-low` — and never by casting a shadow or translating on the z-axis.

Implementation rules, all of which come from real failures:

- Use `useGSAP` from `@gsap/react`, never a raw `useEffect`. Strict Mode double-invokes effects and animations will stack without proper cleanup.
- Always pass `scope` so selector strings are constrained to the container rather than querying the document.
- Set the initial hidden state in Tailwind (`opacity-0`) and animate *to* the visible state. Animating `from` opacity produces a visible flash of un-animated content on first paint.
- Call `ScrollTrigger.refresh()` on pathname change. Triggers hold stale measurements across client-side navigation and fire at the wrong scroll positions on the second page a visitor lands on.
- Wrap every animation in `gsap.matchMedia()` with a `(prefers-reduced-motion: reduce)` branch that sets final states without tweening.

Confirm GSAP's current licence terms cover a commercial client project before adding any plugin. The terms changed after the Webflow acquisition; do not assume, and raise it in `Needs your attention` if unresolved.

---

# 10. The quote request flow

This is the only interactive surface on the site and the only thing that can actually fail in production. Get it right before you polish anything else.

Fields: company, contact name, email, phone, service required, origin, destination, cargo description, message. Service required is a select populated from `content/services/index.ts`, never free text. Origin and destination accept free text; do not build an airport code lookup.

One Zod schema in `lib/schema.ts` validates on both sides. Client validation is a courtesy; the server action revalidates and is the actual control. Turnstile runs before the send. A public quote form on a logistics site attracts a high volume of automated submissions, so this is not optional.

On success, show a confirmation in place with a reference the user can quote back. On failure, say what failed and offer the phone number and WhatsApp link as a fallback. Never lose a submission silently.

Mobile carries a sticky bottom bar with call and WhatsApp actions. In this market that path converts better than the form and it must work with one thumb.

---

# 11. Compliance and integrity

The client is a regulated entity registered with the NCAA as an agent of foreign airlines (see section 7). Three rules follow, and they override any instruction to make the copy more persuasive.

- State no credential the client has not supplied evidence for.
- The NCAA agent registration is the one regulatory approval the site may state as granted, and the footer badge is where it is shown. Do not extend it into claims the registration does not cover.
- The registration number `RC 9789810` and the corporate name must appear exactly as in Appendix B, including in the footer and on any legal page.

---

# 12. Things that will trip you up

You cannot infer these from the code, so keep them in mind.

- **Gold text fails WCAG AA on any light surface.** `#C9A227` on `#fbf8fc` is 2.30:1, against a 4.5:1 requirement. On navy it is 7.01:1 and passes comfortably. Gold is for hairlines, borders, icon accents, and `label-caps` overlines *on navy*. It is never a paragraph, never a link, and never button text on a light ground. A1 carries the measured ratios.
- **A 1px gold border is not a sufficient focus indicator.** Gold on white is 2.42:1, under the 3:1 that WCAG 2.2 requires for focus indicators. The gold border stays as the aesthetic; the accessible ring is navy. See A6.
- shadcn primitives ship with drop shadows and their own radius scale. This system rejects shadows entirely and uses a 4px default radius. The accordion, dialog, select, and input all need restyling on install. Check every one you add.
- The palette has 48 Material roles but the site uses a small subset. Do not reach for a role because it exists. A1 names the working set; anything outside it needs a reason.
- Gold hairlines between list items double up where two bordered items meet and produce 2px rules. Use `divide-y` on the list container instead of a border on each child.
- Tailwind v4 moved theming into CSS. Configuration that lives in `tailwind.config.js` in older projects belongs in the `@theme` block in `globals.css` here. Do not follow a v3 tutorial.
- Next.js 16 caching semantics, the config file format, and server action signatures have all moved between recent majors. These three are where your training data is most likely to be wrong. Read the installed docs.
- `output: 'export'` disables image optimisation and rules out server actions, which the quote form depends on. It is not used and must not be added.
- A folder prefixed with `_` is excluded from routing. That is deliberate and is how route-local components stay next to their route. Do not "fix" it by moving them.
- The letterhead lists a personal Gmail address. Do not ship it. Use `{{ TK: corporate email }}` until a domain address exists.
- The Resend key, the Turnstile secret, and any future credential are server only. Keep them in env, expose only client safe values, and keep a committed `.env.example` as the canonical list.
- Aeronex operates two addresses. The MMIA hangar is the headquarters and the credibility anchor; Baruwa Ipaja is a branch. Never lead with the branch.

---

# 13. SEO

There is no blog and there will not be one. That removes the usual content engine, so ranking rests on four things: depth on the service pages, exact credential and location language, structured data, and the Google Business Profile attached to the MMIA address.

The keyword clusters below are a working hypothesis drawn from sector knowledge, not from verified search volume. Do not treat them as settled. If the user has not confirmed them against real data, say so in `Needs your attention` the first time you write a page title.

## Keyword ownership

Each page owns one cluster. Never spread the same primary term across two pages — they compete with each other and both lose.

| Page | Primary | Supporting |
| --- | --- | --- |
| `/` | air cargo Nigeria, freight forwarding Lagos | air freight Lagos, logistics company Lagos, cargo company MMIA |
| `/services/cargo-logistics` | air freight Lagos, cargo consolidation Nigeria | export air cargo Lagos, import clearing Lagos, perishable cargo Nigeria |
| `/services/aviation-support` | AOG support Nigeria, aircraft on ground Lagos | AOG parts delivery Nigeria, aviation ground support MMIA, aircraft spares logistics Nigeria |
| `/services/airline-agency` | GSSA Nigeria, general sales agent Nigeria | cargo GSA West Africa, foreign airline representation Nigeria, airline cargo agent Lagos |
| `/services/procurement` | aviation procurement Nigeria | strategic sourcing Lagos, spare parts procurement Nigeria |
| `/services/contracting` | aviation contracting Nigeria | facility contracting Lagos |
| `/services/general-trading` | general trading company Nigeria | import export company Lagos |
| `/compliance` | NCAA registered agent, CRFFN freight forwarder | licensed freight forwarder Nigeria |
| `/contact` | freight forwarder near MMIA | cargo agent Ikeja Lagos |

Two of these are the reason this site can rank at all, and both are under-served in this market:

**AOG.** An airline with a grounded aircraft needs a part moved within hours and will pay accordingly. Volume is low, intent and value are extremely high, and almost no Nigerian competitor targets the term. The hangar at MMIA is what makes the claim credible. Make it the loudest thing on the aviation support page and name it in that page's `h1`.

**GSSA.** The global industry term for what the NCAA calls an agent of a foreign airline. Foreign carriers searching for a Nigerian partner use GSSA. Lead with it and carry the regulatory phrasing as supporting language, subject to the constraints in section 11.

## Metadata

- Every page exports metadata through the Next.js metadata API. A page without a title and description is not finished.
- Titles run under 60 characters in the form `Primary Term | Aeronex`. Service pages are more specific than the service name alone: `Air Freight Lagos | Cargo Logistics | Aeronex`, not `Cargo Logistics | Aeronex`.
- Descriptions run 140 to 155 characters, contain the primary term once, name Lagos or MMIA, and end with a reason to click. They are written for a person, not a crawler.
- One `h1` per page containing the primary term naturally. Heading levels never skip.
- Service pages generate metadata from `content/services/`, so the terms live with the content rather than in the component.
- Canonical URLs on every page. `sitemap.ts` and `robots.ts` are generated, not hand-written.
- Open Graph and Twitter card images per page, built with `ImageResponse` from the design tokens so they never drift from the site. Use the service reference code and name.

## Structured data

Emit JSON-LD. This is how the credential and location signals reach the search engine, and it matters more here than on a site with a blog.

- `Organization` on the home page: legal name, the RC number as an identifier, logo, phone, both addresses, and `sameAs` for any real social profiles.
- `LocalBusiness` for each of the two offices, with geo coordinates. The MMIA hangar is the primary.
- `Service` on each service page, linked to the organisation, with `areaServed` covering Nigeria and West Africa.
- `FAQPage` wherever a service page carries an FAQ. This is the cheapest route to extra SERP real estate without a blog.
- `BreadcrumbList` on service pages.

Every value in the structured data comes from `lib/constants.ts` and `content/`. Never hand-type a value into a JSON-LD block.

## Do not

- Do not keyword stuff. Repeating "air freight Lagos" six times in a paragraph reads as spam to a cargo manager and to a crawler. Once in the `h1`, once early in the body, once naturally later.
- Do not write a term into a page that describes a service the company does not perform, and do not claim a credential it does not hold. Section 11 governs, and it overrides anything in this section.
- Do not build thin location pages that repeat the same copy with the city swapped. That is a doorway page pattern and it is penalised.
- Do not add pages beyond the twelve in section 1 to chase a keyword. If a trade-lane or cargo-type page looks worth building, raise it in `Needs your attention` and let the user decide.
- Do not add `next-seo`. It is a Pages Router era package; the App Router Metadata API supersedes it and mixing the two fights the framework.

## Off-site, not your job but flag it

Raise these in `Needs your attention` if they are unresolved: a Google Business Profile at the MMIA address with the hangar photographs, consistent name-address-phone across the profile and the site footer, a `.com.ng` or `.ng` domain, and a corporate email on that domain rather than the Gmail address on the letterhead.

---

# 14. Checks to run

Run these and report the real output. Never claim a check passed without running it.

```bash
npm run lint         # zero warnings permitted
npm run typecheck    # tsc --noEmit, zero errors permitted
npm run build        # required when routes, config, or server code change
npm run dev          # manual verification
```

The repo is npm-locked and pnpm is not installed. Do not switch package managers without asking.

After you implement, run the type check and lint at minimum, add a build when routes, config, or server modules changed, and for any change to the quote form verify a real submission end to end including the Turnstile challenge and the delivered email.

Do not create README files, summary documents, or migration notes unless asked. Do not leave commented-out code. Comment only non-obvious *why*, never what a line does.

---

# 15. When in doubt

Keep it small. Compose from Appendix A and never inline a literal. Keep route-local components local and the server and client boundary intact. Read the installed Next.js docs rather than trusting your memory of the framework. Invent no credential the client has not supplied. Save a prompt and get approval before coding. Run the checks. Share exact test steps.

---

# Appendix A. Design tokens

Aeronex Design System, version 2.0, derived from `design/DESIGN (1).md`. These values are normative. Expose them through the `@theme` block in `app/globals.css` and reference them by token name, never by literal.

## A0. What was reconciled

The supplied file is a Material Theme Builder export with hand-written prose attached, and the two disagreed in three places. These resolutions are settled — do not re-derive them from the source file.

| Conflict | Resolution | Why |
| --- | --- | --- |
| Gold: prose says `#C9A227`, tokens say `secondary: #755b00` and `secondary-container: #fed255` | **`#C9A227`** | The prose and the client's prior system independently name this exact hex. The Material ramp is an algorithmic approximation of it, not the brand colour. |
| Navy: prose says "Deep Navy", `primary` token says `#000109` | **`#0a1b3d`** (the `primary-container` value) | `#000109` is black by any reading, and the prose specifies Deep Navy for headers and primary buttons. `#0a1b3d` is also within a hair of the client's prior navy. |
| Surface: prose says `#F7F8FA`, token says `#fbf8fc` | **`#fbf8fc`** | Where a machine-readable token and prose disagree on a near-identical value, the token wins. |

Three values were **added** because the supplied system does not define them. Each is marked in the tables below.

## A1. Colour

### Brand and working set

These are the tokens you will actually use. Anything outside this set needs a reason.

| Token | Hex | Use |
| --- | --- | --- |
| navy | `#0a1b3d` | Headers, primary buttons, dark sections, headings |
| gold | `#C9A227` | Hairlines, borders, icon accents, overlines on navy |
| signal | `#D34E24` | Live status only — **added**, the supplied system defines no status colour |
| surface | `#fbf8fc` | Dominant page background |
| card | `#ffffff` | Container fill on the surface (`surface-container-lowest`) |
| ink | `#1b1b1e` | Body text (`on-surface`) |
| ink-muted | `#45464e` | Supporting text (`on-surface-variant`) |
| outline | `#75777f` | Meaningful borders |
| outline-variant | `#c5c6cf` | Faint dividers, inactive status |
| error | `#ba1a1a` | Validation failure |

### Contrast, measured

Check these before you set gold on anything. The first two are the reason section 12 leads with a gold warning.

| Pair | Ratio | Verdict |
| --- | --- | --- |
| gold on surface | 2.30:1 | **Fails AA.** Never body text, links, or button text |
| gold on card white | 2.42:1 | **Fails 3:1.** Not sufficient alone as a focus indicator |
| gold on navy | 7.01:1 | Passes AA and AAA. This is where gold text belongs |
| ink on surface | 15.8:1 | Passes |
| white on navy | 17.0:1 | Passes |

### Full supplied ramp

Carried for completeness. Map them into `@theme`; use them only when the working set genuinely does not cover the case.

| Group | Tokens |
| --- | --- |
| Surfaces | `surface #fbf8fc`, `surface-dim #dbd9dd`, `surface-bright #fbf8fc`, `surface-container-lowest #ffffff`, `surface-container-low #f5f3f6`, `surface-container #efedf1`, `surface-container-high #eae7eb`, `surface-container-highest #e4e2e5`, `surface-variant #e4e2e5`, `surface-tint #4f5e83` |
| On-surface | `on-surface #1b1b1e`, `on-surface-variant #45464e`, `inverse-surface #303033`, `inverse-on-surface #f2f0f3` |
| Outline | `outline #75777f`, `outline-variant #c5c6cf` |
| Primary | `primary #000109`, `on-primary #ffffff`, `primary-container #0a1b3d`, `on-primary-container #7584ac`, `inverse-primary #b7c6f1`, `primary-fixed #d9e2ff`, `primary-fixed-dim #b7c6f1`, `on-primary-fixed #091a3c`, `on-primary-fixed-variant #37466a` |
| Secondary | `secondary #755b00`, `on-secondary #ffffff`, `secondary-container #fed255`, `on-secondary-container #735a00`, `secondary-fixed #ffe08e`, `secondary-fixed-dim #ecc246`, `on-secondary-fixed #241a00`, `on-secondary-fixed-variant #584400` |
| Tertiary | `tertiary #040100`, `on-tertiary #ffffff`, `tertiary-container #321400`, `on-tertiary-container #ab7a59`, `tertiary-fixed #ffdcc7`, `tertiary-fixed-dim #f4ba95`, `on-tertiary-fixed #311300`, `on-tertiary-fixed-variant #653d21` |
| Error | `error #ba1a1a`, `on-error #ffffff`, `error-container #ffdad6`, `on-error-container #93000a` |

## A2. Typography

Two families, two roles. Manrope is structural — displays, headings, and the all-caps label. Inter is utilitarian — body copy and data. Never set body copy in Manrope, and never set a `label-caps` overline in Inter.

| Style | Font | Size / line height | Weight | Tracking | Use |
| --- | --- | --- | --- | --- | --- |
| Display Large | Manrope | 48 / 1.1 | 800 | -0.04em | Hero and page titles |
| Headline Large | Manrope | 32 / 1.2 | 700 | -0.03em | Section titles — **added**, see note |
| Headline Medium | Manrope | 24 / 1.3 | 700 | -0.02em | Card and cell titles |
| Body Large | Inter | 18 / 1.6 | 400 | 0 | Body copy |
| Body Medium | Inter | 16 / 1.5 | 400 | 0 | Supporting text, data |
| Label Caps | Manrope | 12 / 1.0 | 700 | 0.15em | Overlines, nav, reference codes, table headers, captions |

Mobile overrides: Display Large drops to 32 / 1.2 with -0.03em tracking. Headline Large drops to 24. Nothing else changes.

`Headline Large` is an addition. The supplied scale jumps from 48px straight to 24px, which gives a twelve-page site only two heading levels where it needs three — page title, section title, card title. Flag this to the user the first time it appears in a build.

Labels are always uppercase. Tabular numerals are enabled on Inter wherever figures are compared in a column, with `font-variant-numeric: tabular-nums`.

## A3. Spacing and layout

Base unit 4px. Container maximum 1280px. Gutter 24px. Page margin 64px desktop, 20px mobile.

Vertical space between major sections is 96px desktop, 64px mobile — **added**, the supplied system specifies no section rhythm.

Card padding is a minimum of 32px, per the system's generous-whitespace rule. List items carry 16 to 24px of vertical padding.

## A4. Shape, elevation, and rules

Radius scale: `sm 2px`, `DEFAULT 4px`, `md 6px`, `lg 8px`, `xl 12px`, `full 9999px`. **4px is the workhorse** and applies to buttons, inputs, and cards. The larger steps exist for a reason you should be able to state; `full` is for status dots and nothing else.

There are no shadows. Depth is expressed through tonal layers and hairline outlines only — a white container on the off-white surface, bounded by a faint rule. Do not add a `shadow-*` utility anywhere. Interactive elements are etched, never floating.

Rules come in two weights. A **gold hairline** at 1px spans the full width of a content container and separates logical sections; this is the system's primary structural device. A **faint navy rule** at 1px and 5 to 15% opacity bounds a container or a form control.

## A5. Icons

24x24 grid, 1px stroke matching the gold hairline weight, square line caps, unenclosed. Outline only; there is no filled variant. Use icons sparingly — a service card gets a reference code, not an icon. Pick one library matching these specs and use it throughout.

## A6. Controls

**Buttons.** Height 48px — **added**, the supplied system specifies no control height; 48 is twelve base units and clears the 44px tap target. Padding 0 24px, 4px radius, `label-caps` type, no shadow. Three variants, each with default, hover, focus, and disabled:

- **Primary** — solid `navy` fill, white text. The main action on a surface, one per view.
- **Secondary** — 1px `gold` border, **`navy` text**, transparent fill. The supplied system specifies gold text here; at 2.30:1 that fails AA, so the border keeps the gold and the text takes navy.
- **Tertiary** — text only, `label-caps`, **`navy` text** with a 1.5px `gold` underline offset 4px. Same substitution and the same reason.

Hover is a tonal shift per section 9: navy lightens, transparent fills pick up `surface-container-low`.

**Inputs.** Height 48px, white fill, 4px radius, 1px navy border at 15% opacity. Focus moves the border to 1px `gold` *and* adds the focus ring below — the gold border alone is 2.42:1 and does not meet the 3:1 requirement for a focus indicator. The label sits above the input as a real `<label>`. There is no placeholder text substituting for a label.

**Focus ring.** 2px `navy` outline, 2px offset, on every interactive element. It is part of the design, not a browser default to be suppressed. Navy is used rather than gold because gold does not reach 3:1 on either the surface or the card.

**Status markers.** An 8px circular dot — `signal` for live or active, `outline-variant` for inactive — paired with a `label-caps` label on the same typographic line. Keep indicators integrated into the text line; no banners.

## A7. Composites

Follow the content order given.

- **Card**: the atom. White fill, 4px radius, 1px navy rule at 5% opacity, minimum 32px padding. Accepts a column span. Most content blocks are a Card or a group of Cards.
- **SectionHeader**: a `label-caps` overline above a `Headline Large` title, with a gold hairline spanning the container beneath. This is how every major section opens and is the main carrier of the horizontal rhythm.
- **Divider**: a 1px gold hairline at full container width. Structural, not decorative — it means a logical break.
- **DataList**: label and value rows separated by gold hairlines via `divide-y`, 16 to 24px vertical padding per row. Used for specifications, registrations, and address blocks.
- **ServiceCard**: `label-caps` reference code as an overline, name in `Headline Medium`, two lines of `Body Medium`, arrow bottom-right. Tonal hover, no lift.
- **FieldInput**: label above a white bordered input, per A6.
- **StatusDot**: an 8px circular dot and a `label-caps` word, inline.
- **Button**: the three variants in A6.
- **Header**: navy, 64px, logo left and `label-caps` links right, active link underlined in gold. Above it a 24px utility strip carrying the RC number, the airport, and the phone number. Breadcrumbs on service pages read `SERVICES / AER-01`.
- **StickyContactBar**: mobile only, navy, split in two halves by a 1px gold rule, call and WhatsApp.

---

# Appendix B. Company constants

Normative. Verify against the client's letterhead before launch. Do not alter without instruction.

```ts
export const COMPANY = {
  legalName: "Aeronex Integrated Service Ltd",
  rc: "RC 9789810",
  tagline: "Endless Possibilities | Safety & Precision",
  positioning: "Integrated Solutions. Delivering Excellence Across Borders.",
  phone: "+234 808 452 7523",
  airport: { iata: "LOS", name: "Murtala Muhammed International Airport" },
  offices: {
    headquarters:
      "EAN Jet Hangar, Beside Caverton Helicopter, FAAN Transit Camp Road, MMIA, Ikeja, Lagos State, Nigeria",
    branch:
      "3, Emmanuel A. Ajiboye Close, Baruwa Ipaja, Lagos State, Nigeria",
  },
} as const;

export const SERVICES = [
  { ref: "AER-01", slug: "cargo-logistics",  name: "Cargo Logistics & Freight" },
  { ref: "AER-02", slug: "aviation-support", name: "Aviation Support Services" },
  { ref: "AER-03", slug: "airline-agency",   name: "Foreign Airline Agency" },
  { ref: "AER-04", slug: "procurement",      name: "Strategic Procurement" },
  { ref: "AER-05", slug: "contracting",      name: "Contracting Services" },
  { ref: "AER-06", slug: "general-trading",  name: "General Trading" },
] as const;
```

Email is unresolved. The letterhead lists a personal Gmail address. Use `{{ TK: corporate email }}` until a domain address exists, and do not ship the Gmail address.
