"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import Script from "next/script";
import { FieldInput } from "@/components/system/field-input";
import { Button } from "@/components/system/button";
import { Card } from "@/components/system/card";
import { submitQuote, type QuoteState } from "@/lib/actions";
import {
  EMPTY_QUOTE,
  hasErrors,
  validateQuote,
  type QuoteErrors,
  type QuoteValues,
} from "@/lib/schema";
import { cn } from "@/lib/cn";

const INITIAL: QuoteState = { status: "idle" };

const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

export function QuoteForm({
  services,
  phone,
  telHref,
  whatsappHref,
}: {
  services: { slug: string; ref: string; name: string }[];
  phone: string;
  telHref: string;
  whatsappHref: string;
}) {
  const [state, formAction, pending] = useActionState(submitQuote, INITIAL);
  const [clientErrors, setClientErrors] = useState<QuoteErrors>({});
  const formRef = useRef<HTMLFormElement>(null);

  // The server is the control; these are whichever errors are currently the freshest.
  const errors: QuoteErrors =
    state.status === "invalid" && !hasErrors(clientErrors) ? state.errors : clientErrors;

  const values: QuoteValues =
    state.status === "invalid" || state.status === "failed" ? state.values : EMPTY_QUOTE;

  // Move focus to the first field that failed, so the message is not just announced but reached.
  useEffect(() => {
    const first = Object.keys(errors)[0];
    if (!first) return;
    formRef.current
      ?.querySelector<HTMLElement>(`[name="${first}"]`)
      ?.focus();
  }, [errors]);

  if (state.status === "sent") {
    return (
      <Card>
        <p className="font-display text-label-caps uppercase text-ink-muted">
          Request sent
        </p>
        <h2 className="mt-4 font-display text-headline-lg-mobile text-navy md:text-headline-lg">
          Request sent
        </h2>
        <p className="mt-4 text-body-lg text-ink">
          Quote reference{" "}
          <span className="tabular-nums text-navy">{state.reference}</span>. We reply with a
          routing and a rate, usually the same working day.
        </p>
      </Card>
    );
  }

  return (
    <>
      {TURNSTILE_SITE_KEY ? (
        <Script
          src="https://challenges.cloudflare.com/turnstile/v0/api.js"
          strategy="lazyOnload"
        />
      ) : null}

      {state.status === "failed" ? (
        <div
          role="alert"
          className="mb-8 border-l-2 border-error bg-card p-8"
        >
          <p className="font-display text-label-caps uppercase text-error">
            Not sent
          </p>
          <p className="mt-4 text-body-lg text-ink">{state.reason}</p>
          <p className="mt-4 text-body-md text-ink-muted">
            Reference{" "}
            <span className="tabular-nums text-navy">{state.reference}</span>
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-6">
            <a
              href={telHref}
              className="font-display text-label-caps uppercase tabular-nums text-navy underline decoration-accent-deep decoration-[1.5px] underline-offset-4"
            >
              {phone}
            </a>
            <a
              href={whatsappHref}
              className="font-display text-label-caps uppercase text-navy underline decoration-accent-deep decoration-[1.5px] underline-offset-4"
            >
              WhatsApp
            </a>
          </div>
        </div>
      ) : null}

      <form
        ref={formRef}
        action={formAction}
        aria-busy={pending}
        noValidate
        onSubmit={(event) => {
          const data = new FormData(event.currentTarget);
          const next: QuoteValues = { ...EMPTY_QUOTE };
          for (const key of Object.keys(next) as (keyof QuoteValues)[]) {
            const raw = data.get(key);
            next[key] = typeof raw === "string" ? raw.trim() : "";
          }
          const found = validateQuote(next);
          setClientErrors(found);
          if (hasErrors(found)) event.preventDefault();
        }}
      >
        <div className="grid grid-cols-12 gap-6">
          <FieldInput
            className="col-span-12 md:col-span-6"
            label="Company"
            name="company"
            required
            defaultValue={values.company}
            error={errors.company}
          />
          <FieldInput
            className="col-span-12 md:col-span-6"
            label="Contact name"
            name="contactName"
            required
            defaultValue={values.contactName}
            error={errors.contactName}
          />
          <FieldInput
            className="col-span-12 md:col-span-6"
            label="Email"
            name="email"
            type="email"
            required
            defaultValue={values.email}
            error={errors.email}
          />
          <FieldInput
            className="col-span-12 md:col-span-6"
            label="Phone"
            name="phone"
            type="tel"
            required
            hint="Include the country code."
            defaultValue={values.phone}
            error={errors.phone}
          />

          <div className="col-span-12">
            <label
              htmlFor="service"
              className="block font-display text-label-caps uppercase text-ink"
            >
              Service required
              <span className="text-error" aria-hidden="true">
                {" *"}
              </span>
            </label>
            {/* Native select: correct on every device and screen reader, no primitive needed. */}
            <select
              id="service"
              name="service"
              required
              defaultValue={values.service}
              aria-invalid={errors.service ? true : undefined}
              aria-describedby={errors.service ? "service-error" : undefined}
              className={cn(
                "mt-2 h-12 w-full rounded border border-rule-field bg-card px-4 text-body-md text-ink transition-colors focus:border-accent",
              )}
            >
              <option value="">Choose a service line</option>
              {services.map((service) => (
                <option key={service.slug} value={service.slug}>
                  {service.name}
                </option>
              ))}
            </select>
            {errors.service ? (
              <p id="service-error" className="mt-2 text-body-md text-error">
                {errors.service}
              </p>
            ) : null}
          </div>

          <FieldInput
            className="col-span-12 md:col-span-6"
            label="Origin"
            name="origin"
            required
            defaultValue={values.origin}
            error={errors.origin}
          />
          <FieldInput
            className="col-span-12 md:col-span-6"
            label="Destination"
            name="destination"
            required
            defaultValue={values.destination}
            error={errors.destination}
          />
          <FieldInput
            as="textarea"
            className="col-span-12"
            label="Cargo description"
            name="cargo"
            required
            hint="Commodity, weight and dimensions let us quote properly."
            defaultValue={values.cargo}
            error={errors.cargo}
          />
          <FieldInput
            as="textarea"
            className="col-span-12"
            label="Message"
            name="message"
            hint="Optional. Deadlines, special handling, anything else we should know."
            defaultValue={values.message}
            error={errors.message}
          />
        </div>

        {TURNSTILE_SITE_KEY ? (
          <div
            className="cf-turnstile mt-8"
            data-sitekey={TURNSTILE_SITE_KEY}
            data-theme="light"
          />
        ) : null}

        <div className="mt-10 flex flex-wrap items-center gap-6">
          <Button type="submit" disabled={pending}>
            {pending ? "Sending…" : "Send request"}
          </Button>
          <p className="text-body-md text-ink-muted">
            Or call{" "}
            <a
              href={telHref}
              className="tabular-nums text-navy underline decoration-accent-deep decoration-[1.5px] underline-offset-4"
            >
              {phone}
            </a>
          </p>
        </div>
      </form>
    </>
  );
}
