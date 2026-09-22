import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Container } from "@/components/system/container";
import { SectionHeader } from "@/components/system/section-header";
import { Reveal } from "@/components/motion/reveal";
import { PageHero } from "@/components/system/page-hero";
import { QuoteBand } from "@/app/_components/quote-band";
import { services } from "@/content/services";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Seven integrated service lines from Aeronex in Lagos: logistics & supply chain, strategic procurement, contracting & projects, general trading, aviation support, energy support, and agriculture.",
  alternates: { canonical: absoluteUrl("/services") },
};

const STAGES = [
  {
    code: "01",
    title: "You send the brief",
    detail: "Scope, technical specifications, origin, destination, and project timeline. That is enough to price and schedule it.",
  },
  {
    code: "02",
    title: "We quote against confirmed capacity",
    detail:
      "Pricing is verified against direct supplier costs, verified freight capacity, and statutory compliance with all routing confirmed in writing.",
  },
  {
    code: "03",
    title: "One coordinator takes it",
    detail:
      "A dedicated lead owns procurement, documentation, logistics tracking, and milestone execution through to site delivery.",
  },
  {
    code: "04",
    title: "Verified release and close",
    detail:
      "Inspected, cleared, and handed over to your team, with complete as-built documentation and regulatory certifications returned to you.",
  },
];

export default function ServicesIndex() {
  const coreServices = services.filter(
    (s) => s.ref === "01" || s.ref === "02" || s.ref === "03" || s.ref === "04"
  );
  const specializedServices = services.filter(
    (s) => s.ref === "05" || s.ref === "06" || s.ref === "07"
  );

  return (
    <>
      <PageHero
        overline="Integrated Capabilities · Single-Point Coordination"
        accentWord="Seven Disciplines."
        title="One unified standard of execution across sectors."
        standfirst="Connecting end-to-end logistics & supply chains, strategic procurement, commercial contracting, general merchandise trading, aviation travel desks, energy infrastructure support, and agro-allied distribution under single-point accountability."
        imageSrc="/images/services/cargo-logistics.jpg"
        imageAlt="Aeronex multi-disciplinary integrated logistics and commercial operations hub"
        primaryCta={{
          label: "Contact Operations",
          href: "/contact",
        }}
        telemetryItems={[
          { label: "Service Lines", value: "7 Core Disciplines" },
          { label: "Coordination", value: "Single Named Lead" },
          { label: "Base Operations", value: "EAN Jet Hangar MMIA" },
          { label: "Execution Standard", value: "Safety & Precision" },
        ]}
      />

      {/* Section 1: Core Service Disciplines (01 - 04) */}
      <section className="py-16 md:py-24 bg-surface border-b border-surface-10">
        <Container>
          <SectionHeader
            overline="Core Disciplines · 01 - 04"
            title="Commercial & logistics foundation"
          >
            Structured around connected execution — managing logistics, procurement, contracting, and trading as one seamless delivery pipeline.
          </SectionHeader>

          <Reveal>
            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
              {coreServices.map((service) => (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  data-reveal
                  className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-navy/20 bg-navy p-7 sm:p-9 shadow-card transition-all duration-500 hover:border-accent hover:shadow-2xl hover:shadow-navy/20 opacity-0 min-h-[280px]"
                >
                  {/* Subtle Background Photography */}
                  <div aria-hidden="true" className="absolute inset-0 -z-10 overflow-hidden">
                    <Image
                      src={service.image?.src ?? `/images/services/${service.slug}.jpg`}
                      alt={service.image?.alt ?? service.name}
                      fill
                      sizes="(min-width: 1024px) 50vw, 100vw"
                      className="object-cover object-center opacity-25 transition-all duration-700 ease-out group-hover:scale-108 group-hover:opacity-35"
                    />
                    <div className="absolute inset-0 bg-gradient-to-tr from-navy via-navy/95 to-navy/80" />
                  </div>

                  {/* Top: Gold Number + Title */}
                  <div className="flex items-start gap-5 sm:gap-6">
                    <span className="font-display text-4xl sm:text-5xl font-bold tabular-nums text-accent shrink-0 leading-none group-hover:text-accent-light transition-colors">
                      {service.ref}
                    </span>
                    <div>
                      <h3 className="font-display text-lg sm:text-xl font-bold uppercase tracking-wider text-white group-hover:text-accent transition-colors">
                        {service.name}
                      </h3>
                      <p className="mt-3 text-sm sm:text-base leading-relaxed text-white/80 font-sans">
                        {service.summary}
                      </p>
                    </div>
                  </div>

                  {/* Bottom: Action link */}
                  <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-4 text-xs font-bold uppercase tracking-wider text-accent group-hover:text-white transition-colors">
                    <span>View specifications & scope</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </div>
                </Link>
              ))}
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Section 2: Specialized Service Areas (05 - 07) */}
      <section className="py-16 md:py-24 bg-card border-b border-surface-10">
        <Container>
          <Reveal>
            <div data-reveal className="grid grid-cols-12 items-center gap-8 lg:gap-12 opacity-0">
              <div className="col-span-12 lg:col-span-7">
                <span className="font-display text-xs font-bold uppercase tracking-[0.2em] text-accent-deep">
                  Capabilities
                </span>
                <h2 className="mt-2 font-display text-2xl sm:text-4xl font-bold uppercase tracking-tight text-navy">
                  Specialized Service Areas
                </h2>
                <div className="mt-3 h-1 w-20 bg-accent" />
                <p className="mt-4 text-base sm:text-lg text-ink-muted leading-relaxed">
                  High-value sectoral operations managed with rigorous compliance, specialized equipment staging, and safety protocols across aviation, energy, and agriculture.
                </p>
              </div>

              <div className="col-span-12 lg:col-span-5">
                <div className="relative aspect-[16/9] sm:aspect-[4/3] w-full overflow-hidden rounded-2xl border border-surface-20 bg-surface shadow-card">
                  <Image
                    src="/images/specialized-service-airplane.jpg"
                    alt="Aeronex Specialized Sector Operations"
                    fill
                    sizes="(min-width: 1024px) 40vw, 100vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-accent font-semibold">
                      Sectoral Precision
                    </span>
                    <p className="font-display text-sm font-bold">
                      Aviation · Oil &amp; Gas · Agribusiness
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Specialized Cards */}
          <Reveal>
            <div className="mt-12 space-y-5">
              {specializedServices.map((service) => (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  data-reveal
                  className="group relative flex flex-col md:flex-row md:items-center justify-between gap-6 overflow-hidden rounded-2xl border border-surface-20 bg-surface p-6 sm:p-8 shadow-xs transition-all duration-300 hover:border-accent hover:bg-white hover:shadow-card opacity-0"
                >
                  <div className="flex items-start sm:items-center gap-5 sm:gap-7">
                    <span className="font-display text-3xl sm:text-4xl font-bold tabular-nums text-accent shrink-0 leading-none">
                      {service.ref}
                    </span>
                    <div>
                      <h3 className="font-display text-base sm:text-lg font-bold uppercase tracking-wider text-navy group-hover:text-accent-deep transition-colors">
                        {service.name}
                      </h3>
                      <p className="mt-1.5 text-xs sm:text-sm text-ink-muted leading-relaxed font-sans max-w-3xl">
                        {service.summary}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-navy group-hover:text-accent-deep shrink-0 transition-colors">
                    <span>Explore service</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </div>
                </Link>
              ))}
            </div>
          </Reveal>

          {/* How We Work Callout Banner */}
          <Reveal>
            <div
              data-reveal
              className="mt-12 overflow-hidden rounded-2xl bg-navy p-6 sm:p-8 border border-white/10 shadow-card opacity-0"
            >
              <div className="flex flex-col md:flex-row md:items-center gap-4 sm:gap-6 justify-between">
                <div className="flex items-center gap-3 shrink-0">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent/20 text-accent">
                    <CheckCircle2 className="h-5 w-5" />
                  </div>
                  <span className="font-display text-xs sm:text-sm font-bold uppercase tracking-[0.15em] text-accent">
                    How We Work
                  </span>
                </div>
                <p className="text-sm sm:text-base font-medium text-white/90 leading-relaxed max-w-4xl">
                  Every engagement begins with a clear requirement, defined responsibilities, resource coordination, and a practical delivery plan.
                </p>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Operational Sequence Section */}
      <section className="bg-surface py-16 md:py-24">
        <Container>
          <SectionHeader
            overline="Delivery Lifecycle"
            title="The same disciplined execution stages across all disciplines"
          />
          <Reveal>
            <ol className="mt-12 divide-y divide-accent/30 border-t border-accent/30">
              {STAGES.map((stage) => (
                <li
                  key={stage.title}
                  data-reveal
                  className="grid grid-cols-12 gap-6 py-6 sm:py-8 opacity-0"
                >
                  <div className="col-span-12 md:col-span-4 flex items-baseline gap-4">
                    <span className="font-display text-2xl sm:text-3xl font-bold tabular-nums text-accent">
                      {stage.code}
                    </span>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-navy">
                      {stage.title}
                    </h3>
                  </div>
                  <p className="col-span-12 text-sm sm:text-base leading-relaxed text-ink-muted md:col-span-8">
                    {stage.detail}
                  </p>
                </li>
              ))}
            </ol>
          </Reveal>
        </Container>
      </section>

      <QuoteBand />
    </>
  );
}
