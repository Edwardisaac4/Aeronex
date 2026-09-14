import type { Metadata } from "next";
import { Container } from "@/components/system/container";
import { SectionHeader } from "@/components/system/section-header";
import { ServiceCard } from "@/components/system/service-card";
import { Reveal } from "@/components/motion/reveal";
import { PageHero } from "@/components/system/page-hero";
import { QuoteBand } from "@/app/_components/quote-band";
import { services } from "@/content/services";
import { absoluteUrl } from "@/lib/site";

// This page owns no keyword cluster — section 13's table assigns none, and chasing "air cargo
// Nigeria" here would put it in competition with the home page, which owns it.
export const metadata: Metadata = {
  title: "Services",
  description:
    "Six service lines from Aeronex in Lagos: cargo logistics, aviation support, foreign airline agency, procurement, contracting and general trading.",
  alternates: { canonical: absoluteUrl("/services") },
};

const STAGES = [
  {
    code: "01",
    title: "You send the brief",
    detail: "Commodity, weight, dimensions, origin and destination. That is enough to price it.",
  },
  {
    code: "02",
    title: "We quote against real capacity",
    detail:
      "The rate is checked against what is actually flying out of Lagos, with the routing named.",
  },
  {
    code: "03",
    title: "One coordinator takes it",
    detail:
      "The same person owns documentation, acceptance and lodgement until the cargo is uplifted.",
  },
  {
    code: "04",
    title: "Release and close",
    detail:
      "Cleared, released and handed over, with the release documents returned to you.",
  },
];

export default function ServicesIndex() {
  return (
    <>
      <PageHero
        overline="Integrated Capabilities · Single-Point Coordination"
        accentWord="Six Disciplines."
        title="One unified standard of execution across borders."
        standfirst="Connecting international air freight, critical AOG expediting, foreign airline agency, strategic procurement, industrial contracting, and merchandise trading under single-point coordination."
        imageSrc="/images/hero-cargo-freighter.jpg"
        imageAlt="International Boeing cargo freighter loading containerized pallets at Lagos MMIA"
        primaryCta={{
          label: "Contact Us",
          href: "/contact",
        }}
        telemetryItems={[
          { label: "Service Lines", value: "6 Core Disciplines" },
          { label: "Coordination", value: "Single Named Contact" },
          { label: "Base Operations", value: "EAN Jet Hangar MMIA" },
          { label: "Documentation", value: "Unified File Lodgement" },
        ]}
      />

      <section className="py-16 md:py-24">
        <Container>
          <SectionHeader
            overline="Capabilities Grid"
            title="Specialized disciplines designed to work as one"
          >
            Each service carries a dedicated reference code that follows the consignment through quotation,
            documentation, handling, and verified release.
          </SectionHeader>

          <Reveal>
            <ul className="mt-12 grid grid-cols-12 gap-6">
              {services.map((service) => (
                <li
                  key={service.slug}
                  data-reveal
                  className="col-span-12 flex opacity-0 md:col-span-6 lg:col-span-4"
                >
                  <ServiceCard service={service} className="w-full" />
                </li>
              ))}
            </ul>
          </Reveal>
        </Container>
      </section>

      <section className="bg-card py-16 md:py-24">
        <Container>
          <SectionHeader
            overline="How it runs"
            title="The same four stages, whichever line you use"
          />
          <Reveal>
            <ol className="mt-12 divide-y divide-accent border-t border-accent">
              {STAGES.map((stage) => (
                <li
                  key={stage.title}
                  data-reveal
                  className="grid grid-cols-12 gap-6 py-6 opacity-0"
                >
                  <h3 className="col-span-12 font-display text-headline-md text-navy md:col-span-5">
                    {stage.title}
                  </h3>
                  <p className="col-span-12 text-body-md text-ink-muted md:col-span-7">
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
