# 09 — Quote Form Delivery via Resend

## Goal

Make the quote request form actually deliver. Today every valid submission is written to the server log and the requester is shown "We could not send this request from the site." After this change a valid, spam-checked submission is emailed to the operations inbox through Resend, and the requester sees the existing "Request sent" confirmation with their reference. If delivery fails, the requester still gets the reference plus the phone and WhatsApp fallback, and the submission is still in the server log. Nothing is ever reported as sent when it was not.

## What I Read

- AGENTS.md sections 2, 5, 6, 10, 12, 14 (quote flow, server-only secrets, no new dependencies without asking, `.env.example` as the canonical env list, end-to-end verification).
- `node_modules/next/dist/docs/01-app/01-getting-started/10-error-handling.md`: expected errors in Server Functions are modelled as return values through `useActionState`, not thrown. The existing action already follows this.

## Code Inspected

- `lib/actions.ts`: validates, mints `AQR-YYYYMMDD-XXXXXX`, verifies Turnstile, then logs and returns `failed` unconditionally.
- `app/contact/_components/quote-form.tsx`: already renders `sent` (Card, "Request sent", reference) and `failed` (alert, reason, reference, phone, WhatsApp). No UI change is needed.
- `lib/schema.ts`: shared field table and validator; `SERVICES` from `lib/constants.ts` maps slug to name.
- Resend account (read-only API check): one domain, `aeronex.org`, status verified, sending enabled. `aeronex.com.ng` is not on the account.

## Decisions and Assumptions

- **No new dependency.** Call Resend's REST endpoint (`POST https://api.resend.com/emails`) with `fetch`, the same way Turnstile is already verified. Section 6 forbids adding packages without asking, and the SDK would add nothing this one call needs.
- **Sender:** `Aeronex Website <quotes@aeronex.org>`, on the verified domain. No mailbox is needed for the sender.
- **Recipient:** taken from `QUOTE_TO_EMAIL`. The user confirms the address in the approval question.
- **Reply-To is the requester's email**, so the ops team answers by pressing Reply.
- **Plain-text body only.** It lists every field, the service name and slug, the reference and the received time. Plain text means user input is never rendered as HTML in the inbox.
- **Subject:** `Quote request AQR-… · {company} · {service name}`, with CR/LF and repeated whitespace collapsed and the company trimmed to 80 characters.
- **`Idempotency-Key: {reference}`**, so a retried request cannot send the same quote twice.
- **10 second timeout** (`AbortSignal.timeout`), so a slow Resend response never leaves the form stuck on "Sending…".
- **Every submission is still logged** with its reference before the send, as a backstop in the Vercel logs.
- **Missing config fails safe.** If `RESEND_API_KEY`, `QUOTE_FROM_EMAIL` or `QUOTE_TO_EMAIL` is unset, the action behaves as it does today (log and fall back to phone/WhatsApp) instead of throwing.
- **Failure copy:** "The request did not reach our inbox. Call or message us on WhatsApp quoting the reference below and we will pick it up straight away." This says what failed, with no apology (section 7).
- **Public email (conditional):** the site publishes `info@aeronex.com.ng` in `lib/constants.ts` and twice in `content/legal.ts`, but Resend only has `aeronex.org`. If the user says the real domain is `aeronex.org`, update those three strings. Otherwise leave them alone.

## Design Plan

No visual change. The `sent` and `failed` states already exist, are built from `Card` and the error alert, and meet A6/A7. Only the server action's return value and the failure copy change.

## Files to Touch

- `lib/actions.ts`: add `deliverQuote()` and return `sent` on a 2xx response.
- `.env.example` (new, committed): `RESEND_API_KEY`, `QUOTE_FROM_EMAIL`, `QUOTE_TO_EMAIL`, `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY`, with empty values and a one-line comment each.
- `.env.local` (git-ignored, not committed): add `QUOTE_FROM_EMAIL` and `QUOTE_TO_EMAIL`.
- Conditional: `lib/constants.ts` (`CONTACT.email`), `content/legal.ts` (two mentions).

## Requirements

1. Valid submission with Turnstile passing and Resend returning 2xx gives `{ status: "sent", reference }`.
2. Resend non-2xx, network error or timeout gives `failed` with the reference, the requester's values kept in the form, and the status code plus reference logged with `console.error`.
3. Validation and Turnstile behaviour are unchanged and still run before any send.
4. The Resend key is never imported into a client module and never logged.
5. No new packages; `package.json` and `package-lock.json` are unchanged.

## Acceptance Criteria

- A real submission on `/contact` shows "Request sent" with an `AQR-` reference.
- The email arrives in `QUOTE_TO_EMAIL` from `quotes@aeronex.org`, with Reply-To set to the requester and every field present.
- Setting `RESEND_API_KEY` to an invalid value shows the "Not sent" alert with the reference, phone and WhatsApp, and the entered values remain in the form.
- `npm run lint`, `npm run typecheck` and `npm run build` pass with zero warnings and zero errors.

## Checks to Run

```bash
npm run lint
npm run typecheck
npm run build
```

## Manual Test Steps

1. `npm run dev`, open `http://localhost:3000/contact`.
2. Fill every field. Use company `TEST — Aeronex site`, your own email, and cargo `Test submission, please ignore`. Choose any service. Click **Send request**.
3. Confirm "Request sent" with an `AQR-…` reference.
4. Open the quote inbox. Confirm the email arrived with that reference in the subject, Reply-To is your address, and all fields are listed.
5. Stop the server, set `RESEND_API_KEY=bad` in `.env.local`, restart, submit again, and confirm the "Not sent" alert with the reference, phone and WhatsApp. Restore the key afterwards.

I run one test submission (step 2, clearly marked TEST) to verify end-to-end delivery. If the server action can't be driven from the command line, I send that one test email straight through the Resend API with the same payload, and the browser check in steps 1–4 is left to the user.
