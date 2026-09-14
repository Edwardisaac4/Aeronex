import type { Metadata } from "next";
import { Container } from "@/components/system/container";
import { Card } from "@/components/system/card";
import { Prose } from "@/components/system/prose";
import { PageHero } from "@/components/system/page-hero";
import { TERMS_SECTIONS } from "@/content/legal";
import { COMPANY } from "@/lib/constants";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms",
  description:
    "The terms on which Aeronex Integrated Service Ltd provides this website and quotes for air cargo and related services.",
  alternates: { canonical: absoluteUrl("/terms") },
  robots: { index: false },
};

export default function TermsPage() {
  return (
    <>
      <PageHero
        overline="Legal & Commercial Terms"
        accentWord="Terms."
        title="Commercial terms of use and service."
        standfirst={`The operational terms and conditions governing access to ${COMPANY.legalName} (${COMPANY.rc}) quotation platforms, air freight logistics, and commercial contracts.`}
        imageSrc="/images/hero-hangar-interior.jpg"
        imageAlt="Aeronex corporate commercial terms and operations"
        telemetryItems={[
          { label: "Company", value: COMPANY.legalName },
          { label: "RC Number", value: COMPANY.rc },
          { label: "Applicable Law", value: "Laws of Nigeria" },
          { label: "Station Base", value: "MMIA Lagos" },
        ]}
      />

      <section className="py-16 md:py-24 bg-surface">
        <Container>
          <Card className="max-w-3xl rounded-2xl border-navy/10 bg-white p-6 sm:p-8 shadow-xs">
            <p className="text-body-md text-ink leading-relaxed font-sans">
              These terms govern access to and use of Aeronex Integrated Service Ltd digital
              platforms, quotation workflows, and commercial service agreements.
            </p>
          </Card>

          <div className="mt-12 max-w-4xl">
            <Prose sections={TERMS_SECTIONS} />
          </div>
        </Container>
      </section>
    </>
  );
}
