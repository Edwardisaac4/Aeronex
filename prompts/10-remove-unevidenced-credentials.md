# 10 — Remove Unevidenced Credentials, Keep Protocols

## Goal

The user's instruction: "remove credentials, leave the protocols". Take down every registration, licence or certification the client has not supplied evidence for (AGENTS.md sections 8 and 11). Leave every statement of an operating protocol in place, including the ISBAH-aligned handling protocol.

## What I Read

- AGENTS.md sections 8 (do not invent), 11 (state no credential without evidence) and 13 (compliance page SEO).
- `types/compliance.ts`: the status union is `registered | application-in-progress | renewal-due | active`. `active` renders as "Active" and `registered` as "Registered / Active" (`app/compliance/page.tsx`).

## Code Inspected

A grep across `app/`, `components/` and `content/` for credential language (registered, licensed, certified, accredited, approved, CRFFN, FIRS, IATA, FIATA, ISBAH, protocol).

## Decisions

**Remove: credentials**

1. `content/compliance.ts`: delete the CRFFN row ("Freight Forwarder Operating Standards", `CRFFN/REG/ACT`, Registered). This is a freight forwarding licence with no evidence.
2. `content/compliance.ts`: delete the FIRS row ("Tax Identification and Corporate Fiscal Status", `FIRS/TIN/ACT`, Registered). This is a tax registration with no document number supplied.
3. `content/compliance.ts`: in the NCAA row, change the ref `NCAA/ATO/2026` to `Pending`. The application is evidenced, but that reference number was invented. The row and its "Application in progress" status stay.
4. `content/services/general-trading.ts`: change "operates as a licensed principal" to "operates as a principal".
5. `app/about/page.tsx`: change "and certified airside safety procedures" to "and airside safety procedures".
6. `app/compliance/page.tsx`: change the hero standfirst "Transparent regulatory filings, airport airside authorizations, and civil aviation authority registrations." to "Corporate registration, regulatory applications, and airside operating protocols." The old text implies a FAAN authorisation and granted NCAA registrations.
7. `app/compliance/page.tsx` footnote: change "All active filings and certifications are verifiable…" to "All filings listed are verifiable…".

**Keep: protocols**

- ISBAH-aligned protocol wording: `content/home.ts` ("ISBAH Protocol Standard"), `app/about/page.tsx` (three mentions), `app/_components/credential-strip.tsx`.
- Every "protocols" mention in the service copy.
- The CAC row (evidenced: RC 9789810).
- The FAAN "Airport Access and Airside Operations Protocol" and NCS "Customs Clearance and Documentation Protocol" rows. User decision at approval: drop the made-up refs (ref shows "—") and set status to `active` ("Active").

**Out of scope (not addressed by the instruction):** the "24/7" desk claims and the aircraft charter copy in `quote-band.tsx`.

## Design Plan

No layout or token change. The compliance table drops from six rows to four and keeps its existing markup.

## Files to Touch

`content/compliance.ts`, `content/services/general-trading.ts`, `app/about/page.tsx`, `app/compliance/page.tsx`.

## Acceptance Criteria

- `/compliance` shows four rows: CAC (Registered / Active), NCAA (Pending, Application in progress), FAAN protocol, NCS protocol.
- No page contains "licensed principal", "certified airside", "CRFFN", "FIRS" or "airside authorizations".
- Every ISBAH protocol mention is unchanged.
- `npm run lint`, `npm run typecheck` and `npm run build` pass with zero warnings and zero errors.

## Manual Test Steps

1. `npm run dev`, open `/compliance`, and confirm the four rows and the new standfirst and footnote.
2. Open `/services/general-trading` and confirm the intro says "operates as a principal".
3. Open `/about` and confirm the Operational Discipline pillar no longer says "certified".
4. Open `/` and confirm "ISBAH Protocol Standard" is still shown.
