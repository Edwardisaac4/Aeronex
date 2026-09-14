import { Container } from "@/components/system/container";
import { COMPANY } from "@/lib/constants";

/**
 * The trust band directly under the hero.
 * Clean, typography-driven registry and location facts.
 */
const CELLS = [
  {
    label: "Company registration",
    value: COMPANY.rc,
    detail: "CAC registered",
    tabular: true,
  },
  {
    label: "Operational base",
    value: "EAN Jet Hangar",
    detail: `FAAN Transit Camp Rd · ${COMPANY.airport.iata} / DNMM`,
  },
  {
    label: "Execution standard",
    value: "Safety & Precision",
    detail: "ISBAH-aligned handling protocol",
  },
  {
    label: "Operations desk",
    value: "24/7 coverage",
    detail: "Flight ops and AOG dispatch",
  },
];

export function CredentialStrip() {
  return (
    <section
      aria-label="Registration and operating base"
      className="border-b border-surface-10 bg-card"
    >
      <Container>
        <dl className="grid grid-cols-1 divide-y divide-surface-10 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
          {CELLS.map(({ label, value, detail, tabular }) => (
            <div
              key={label}
              className="py-7 transition-colors sm:py-8 lg:px-8 lg:first:pl-0 lg:last:pr-0"
            >
              <dt className="font-display text-label-caps uppercase text-ink-muted">
                {label}
              </dt>
              <dd
                className={`mt-3 font-display text-headline-sm text-navy${
                  tabular ? " tabular-nums" : ""
                }`}
              >
                {value}
              </dd>
              <p className="mt-1.5 text-body-md text-ink-muted">{detail}</p>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
