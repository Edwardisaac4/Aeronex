import type { Metadata } from "next";
import { JsonLd } from "@/components/system/json-ld";
import { organizationJsonLd } from "@/lib/jsonld";
import { absoluteUrl } from "@/lib/site";
import { Hero } from "./_components/hero";
import { CredentialStrip } from "./_components/credential-strip";
import { OverviewSection } from "./_components/overview-section";
import { ServicesGrid } from "./_components/services-grid";
import { QuoteBand } from "./_components/quote-band";

export const metadata: Metadata = {
  title: "Air Cargo Nigeria | Aeronex",
  description:
    "Air cargo Nigeria and freight forwarding Lagos, handled from a hangar at Murtala Muhammed International Airport. AOG support, clearing and consolidation.",
  alternates: { canonical: absoluteUrl("/") },
};

export default function Home() {
  return (
    <>
      <JsonLd data={organizationJsonLd()} />
      <Hero />
      <CredentialStrip />
      <OverviewSection />
      <ServicesGrid>
        Connected service disciplines supporting movement, sourcing, project execution, and commercial operations across borders.
      </ServicesGrid>
      <QuoteBand />
    </>
  );
}
