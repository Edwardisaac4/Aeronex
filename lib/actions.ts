"use server";

import {
  hasErrors,
  readQuoteValues,
  validateQuote,
  type QuoteErrors,
  type QuoteValues,
} from "@/lib/schema";

export type QuoteState =
  | { status: "idle" }
  | { status: "invalid"; errors: QuoteErrors; values: QuoteValues }
  | { status: "sent"; reference: string }
  | { status: "failed"; reason: string; reference: string; values: QuoteValues };

/** A reference the requester can quote back on the phone. */
function mintReference(): string {
  const today = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  const suffix = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `AQR-${today}-${suffix}`;
}

/**
 * Cloudflare Turnstile, loaded from Cloudflare's own script tag on the client so that no package
 * is installed. Verification engages only when both keys are present; until the client has a
 * Cloudflare account the form is unprotected, which is flagged rather than faked.
 */
async function verifyTurnstile(token: string): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret || !process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY) return true;
  if (!token) return false;

  try {
    const response = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        body: new URLSearchParams({ secret, response: token }),
      },
    );
    const result: unknown = await response.json();
    return (
      typeof result === "object" &&
      result !== null &&
      (result as { success?: boolean }).success === true
    );
  } catch {
    return false;
  }
}

export async function submitQuote(
  _previous: QuoteState,
  formData: FormData,
): Promise<QuoteState> {
  const values = readQuoteValues(formData);

  // The client validated too, as a courtesy. This pass is the actual control.
  const errors = validateQuote(values);
  if (hasErrors(errors)) {
    return { status: "invalid", errors, values };
  }

  const reference = mintReference();

  const token = formData.get("cf-turnstile-response");
  const passed = await verifyTurnstile(typeof token === "string" ? token : "");
  if (!passed) {
    return {
      status: "failed",
      reason:
        "The spam check did not complete. Reload the page and try again, or call us directly.",
      reference,
      values,
    };
  }

  // No mail transport is installed, so nothing here can claim a send. The request is written to
  // the server log with its reference and the requester is routed to a channel that reaches
  // someone. A submission is never reported as sent when it was not.
  console.info("[quote] %s", reference, {
    ...values,
    receivedAt: new Date().toISOString(),
  });

  return {
    status: "failed",
    reason:
      "We could not send this request from the site. Call us or message us on WhatsApp quoting the reference below and we will pick it up straight away.",
    reference,
    values,
  };
}
