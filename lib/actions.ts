"use server";

import { SERVICES } from "@/lib/constants";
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

/** Company names arrive with newlines and tabs; a subject line must stay one short line. */
function oneLine(value: string, max: number): string {
  const flat = value.replace(/\s+/g, " ").trim();
  return flat.length > max ? `${flat.slice(0, max - 1)}…` : flat;
}

function quoteEmailText(values: QuoteValues, service: string, reference: string, receivedAt: string): string {
  return [
    `Quote reference: ${reference}`,
    `Received: ${receivedAt}`,
    "",
    `Company: ${values.company}`,
    `Contact name: ${values.contactName}`,
    `Email: ${values.email}`,
    `Phone: ${values.phone}`,
    `Service: ${service} (${values.service})`,
    `Origin: ${values.origin}`,
    `Destination: ${values.destination}`,
    "",
    "Cargo description:",
    values.cargo,
    "",
    "Message:",
    values.message || "None",
    "",
    "Reply to this email to answer the requester directly.",
  ].join("\n");
}

/**
 * Resend's REST endpoint, called with fetch for the same reason Turnstile is: one request does
 * not justify a package. Plain text only, so nothing a requester types is rendered as HTML in
 * the ops inbox. Returns false on any failure so the caller never reports a send that did not
 * happen.
 */
async function deliverQuote(values: QuoteValues, reference: string, receivedAt: string): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.QUOTE_FROM_EMAIL;
  const to = process.env.QUOTE_TO_EMAIL;
  if (!key || !from || !to) {
    console.error("[quote] %s not delivered: Resend is not configured", reference);
    return false;
  }

  const service = SERVICES.find((line) => line.slug === values.service)?.name ?? values.service;

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
        // A retried request carries the same reference, so Resend sends it once.
        "Idempotency-Key": reference,
      },
      body: JSON.stringify({
        from,
        to: to.split(",").map((address) => address.trim()),
        reply_to: values.email,
        subject: `Quote request ${reference} · ${oneLine(values.company, 80)} · ${service}`,
        text: quoteEmailText(values, service, reference, receivedAt),
      }),
      // A hung request would leave the requester watching "Sending…" with no fallback offered.
      signal: AbortSignal.timeout(10_000),
    });

    if (!response.ok) {
      const detail = (await response.text()).slice(0, 300);
      console.error("[quote] %s not delivered: Resend %d %s", reference, response.status, detail);
      return false;
    }
    return true;
  } catch (error) {
    console.error("[quote] %s not delivered:", reference, error);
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

  const receivedAt = new Date().toISOString();

  // Logged before the send, so a request whose delivery fails is still recoverable by reference.
  console.info("[quote] %s", reference, { ...values, receivedAt });

  if (await deliverQuote(values, reference, receivedAt)) {
    return { status: "sent", reference };
  }

  return {
    status: "failed",
    reason:
      "The request did not reach our inbox. Call or message us on WhatsApp quoting the reference below and we will pick it up straight away.",
    reference,
    values,
  };
}
