import Link from "next/link";

import { Section } from "@/components/system/section";
import { SectionHeader } from "@/components/system/section-header";
import { Reveal } from "@/components/motion/reveal";
import { COMPANY, CONTACT } from "@/lib/constants";

/**
 * The dark statement band. The reference system puts a customer case study here; this client
 * has none to publish, so the slot carries the one service with a genuine urgency story —
 * a grounded aircraft — and the protocol figures beside it.
 */
const PROTOCOL = [
  { label: "Clearance target", value: "Under 60 minutes" },
  { label: "Customs route", value: "Airside direct" },
  { label: "Delivery point", value: "Maintenance team hangar" },
  { label: "Desk availability", value: "24/7/365 on call" },
];

export function AogBand() {
  return (
    <Section tone="navy" size="lg" className="overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-aero-grid-dark opacity-40"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-signal/10 blur-3xl"
      />

      <Reveal className="relative">
        <div className="grid grid-cols-12 gap-y-12 lg:items-center lg:gap-x-16">
          <div data-reveal className="col-span-12 opacity-0 lg:col-span-7">
            <span className="inline-flex items-center gap-2.5 rounded-full border border-signal/40 bg-signal/15 px-3.5 py-1 backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-signal" />
              </span>
              <span className="font-sans text-[11px] sm:text-xs font-semibold uppercase tracking-[0.16em] text-white">
                Urgent dispatch · MMIA airside perimeter
              </span>
            </span>

            <SectionHeader
              className="mt-6"
              tone="dark"
              overline="Urgent Flight Ops · Aircraft On Ground"
              title="A part, an aircraft, and a clock"
            >
              When an aircraft is grounded the constraint is hours, not freight rates. Working
              from a hangar inside the airport perimeter means the part clears to the
              maintenance team rather than to a warehouse on the other side of Lagos.
            </SectionHeader>

            <div className="mt-9 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:gap-4">
              <a
                href={CONTACT.telHref}
                className="inline-flex h-12 items-center justify-center bg-accent px-7 font-display text-label-caps uppercase tabular-nums text-navy transition-colors hover:bg-white"
              >
                {COMPANY.phone}
              </a>
              <a
                href={CONTACT.whatsappHref}
                className="inline-flex h-12 items-center justify-center border border-white/30 px-7 font-display text-label-caps uppercase text-white transition-colors hover:border-accent hover:text-accent"
              >
                WhatsApp desk
              </a>
            </div>

            <Link
              href="/services/aviation-support"
              className="mt-7 inline-flex items-center font-display text-label-caps uppercase text-accent underline decoration-accent/40 decoration-2 underline-offset-4 transition-colors hover:decoration-accent"
            >
              See AOG support in full
            </Link>
          </div>

          <div data-reveal className="col-span-12 opacity-0 lg:col-span-5">
            <div className="rounded-lg border border-white/15 bg-navy-90 p-7">
              <div className="flex items-center justify-between border-b border-white/15 pb-4">
                <h3 className="font-display text-label-caps uppercase text-accent">
                  AOG response protocol
                </h3>
                <span className="bg-signal/20 px-2 py-1 font-display text-label-caps uppercase text-signal">
                  Critical
                </span>
              </div>

              <dl className="mt-5 divide-y divide-white/10">
                {PROTOCOL.map((row) => (
                  <div
                    key={row.label}
                    className="flex items-baseline justify-between gap-4 py-3.5"
                  >
                    <dt className="text-body-md text-white/60">{row.label}</dt>
                    <dd className="text-right text-body-md font-semibold text-white">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <p className="mt-5 border-l-2 border-accent bg-navy-80 p-4 text-body-md text-white/70">
                Call the desk directly for a grounded-aircraft consignment. The form is for
                everything that can wait.
              </p>
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
