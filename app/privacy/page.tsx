import type { Metadata } from "next";
import { Container } from "@/components/system/container";
import { Card } from "@/components/system/card";
import { Prose } from "@/components/system/prose";
import { PageHero } from "@/components/system/page-hero";
import { PRIVACY_SECTIONS } from "@/content/legal";
import { COMPANY } from "@/lib/constants";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "How Aeronex Integrated Service Ltd handles personal data collected through this website and its quote request form.",
  alternates: { canonical: absoluteUrl("/privacy") },
  robots: { index: false },
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        overline="Legal & Data Governance"
        accentWord="Privacy."
        title="Data protection and privacy notice."
        standfirst={`How ${COMPANY.legalName} (${COMPANY.rc}) collects, uses, and safeguards personal and commercial data in compliance with the NDPA 2023.`}
        imageSrc="/images/hero-hangar-interior.jpg"
        imageAlt="Aeronex corporate office and data governance"
        telemetryItems={[
          { label: "Regulation", value: "NDPA 2023" },
          { label: "Data Controller", value: COMPANY.legalName },
          { label: "Status", value: "Active Policy" },
          { label: "Jurisdiction", value: "Federal Republic of Nigeria" },
        ]}
      />

      <section className="py-16 md:py-24 bg-surface">
        <Container>
          <Card className="max-w-3xl rounded-2xl border-navy/10 bg-white p-6 sm:p-8 shadow-xs">
            <p className="text-body-md text-ink leading-relaxed font-sans">
              This privacy notice sets out how Aeronex Integrated Service Ltd collects, uses, and
              safeguards personal data in compliance with the Nigeria Data Protection Act (NDPA) 2023.
            </p>
          </Card>

          <div className="mt-12 max-w-4xl">
            <Prose sections={PRIVACY_SECTIONS} />
          </div>
        </Container>
      </section>
    </>
  );
}
