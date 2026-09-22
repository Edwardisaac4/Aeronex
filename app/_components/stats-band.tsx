import { Section } from "@/components/system/section";
import { SectionHeader } from "@/components/system/section-header";
import { Reveal } from "@/components/motion/reveal";
import { COMPANY, SERVICES } from "@/lib/constants";

/**
 * The statistics band.
 *
 * The reference system fills this slot with performance claims — fuel saved, collisions cut.
 * None of that exists for this client and the project's content rules forbid inventing it, so
 * every figure here is a count of something already on the site: the service lines, the two
 * registered addresses, the desk hours, the base aerodrome.
 */
const STATS = [
  {
    value: String(SERVICES.length),
    label: "Connected service lines",
    detail: "Logistics, procurement, contracting, trading, aviation, energy, agriculture",
  },
  {
    value: "2",
    label: "Registered Lagos offices",
    detail: "One airside at MMIA, one landside at Baruwa Ipaja",
  },
  {
    value: "24/7",
    label: "Operations desk coverage",
    detail: "Flight ops and AOG dispatch, every day of the year",
  },
  {
    value: COMPANY.airport.iata,
    label: "Base aerodrome",
    detail: `${COMPANY.airport.name} · ICAO DNMM`,
  },
];

export function StatsBand() {
  return (
    <Section tone="tint-strong" size="lg">
      <SectionHeader
        overline="Aeronex at a glance"
        title="What the company is, stated as figures"
        align="center"
        className="mx-auto"
      >
        Counts, not claims. Each of these traces to the registration record or to the two
        addresses on the company letterhead.
      </SectionHeader>

      <Reveal>
        <dl className="mt-14 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map((stat) => (
            // `dt` has to precede its `dd` in the source, so the figure is lifted above the
            // label with `order` rather than by writing them the wrong way round.
            <div
              key={stat.label}
              data-reveal
              className="flex flex-col border-t-2 border-accent pt-6 opacity-0"
            >
              <dt className="order-2 mt-3 font-display text-headline-sm text-navy">
                {stat.label}
              </dt>
              <dd className="order-1 font-display text-display-lg-mobile tabular-nums text-navy md:text-display-lg">
                {stat.value}
              </dd>
              <dd className="order-3 mt-2 text-body-md text-ink-muted">
                {stat.detail}
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </Section>
  );
}
