import type { Metadata } from "next";
import { Phone, MessageSquare, Mail } from "lucide-react";
import { Container } from "@/components/system/container";
import { SectionHeader } from "@/components/system/section-header";
import { Card } from "@/components/system/card";
import { DataList } from "@/components/system/data-list";
import { JsonLd } from "@/components/system/json-ld";
import { TkText } from "@/components/system/tk";
import { PageHero } from "@/components/system/page-hero";
import { COMPANY, CONTACT } from "@/lib/constants";
import { services } from "@/content/services";
import { localBusinessJsonLd } from "@/lib/jsonld";
import { absoluteUrl } from "@/lib/site";
import { QuoteForm } from "./_components/quote-form";

export const metadata: Metadata = {
  title: "Contact a Freight Forwarder near MMIA",
  description:
    "Request a quote from Aeronex, a freight forwarder near MMIA in Ikeja, Lagos. Send the lane and the commodity, or call and speak to a coordinator.",
  alternates: { canonical: absoluteUrl("/contact") },
};

export default function ContactPage() {
  return (
    <>
      <JsonLd data={localBusinessJsonLd("headquarters")} />
      <JsonLd data={localBusinessJsonLd("branch")} />

      <PageHero
        overline="Operations Desk · 24/7 Logistics Coordination"
        accentWord="Direct Access."
        title="Speak with a flight dispatcher or logistics coordinator."
        standfirst="Whether pricing an air cargo lane, expediting critical aircraft components, or scoping a technical procurement requirement, our operations desk at Lagos MMIA is standing by."
        imageSrc="/images/hero-aog-dispatch.jpg"
        imageAlt="Aeronex flight operations and logistics coordination desk at Lagos MMIA"
        telemetryItems={[
          { label: "Primary Base", value: "EAN Jet Hangar, MMIA" },
          { label: "Response Target", value: "Under 60 Minutes" },
          { label: "Direct Telephone", value: "+234 808 452 7523" },
          { label: "Desk Availability", value: "24/7 Support Coverage" },
        ]}
      />

      <section className="py-16 md:py-24">
        <Container>
          <SectionHeader
            overline="Formal Quotation"
            title="Submit your requirement for immediate quotation"
          >
            Weight, dimensions, origin, destination, and commodity specifications. That is all we need to quote
            against real carrier capacity.
          </SectionHeader>

          <div className="mt-12 grid grid-cols-12 gap-6">
            <div className="col-span-12 lg:col-span-7">
              <QuoteForm
                services={services.map(({ slug, ref, name }) => ({ slug, ref, name }))}
                phone={COMPANY.phone}
                telHref={CONTACT.telHref}
                whatsappHref={CONTACT.whatsappHref}
              />
            </div>

            <aside className="col-span-12 lg:col-span-4 lg:col-start-9">
              <Card>
                <p className="font-display text-label-caps uppercase text-ink-muted">
                  Headquarters
                </p>
                <address className="mt-4 text-body-md not-italic text-ink">
                  {COMPANY.offices.headquarters}
                </address>
              </Card>

              <Card className="mt-6">
                <p className="font-display text-label-caps uppercase text-ink-muted">
                  Branch
                </p>
                <address className="mt-4 text-body-md not-italic text-ink">
                  {COMPANY.offices.branch}
                </address>
              </Card>

              <Card className="mt-6">
                <p className="font-display text-label-caps uppercase text-ink-muted">
                  Direct
                </p>
                <DataList
                  className="mt-4"
                  rows={[
                    {
                      label: "Telephone",
                      value: (
                        <a
                          href={CONTACT.telHref}
                          className="inline-flex items-center gap-2 underline decoration-accent-deep decoration-[1.5px] underline-offset-4"
                        >
                          <Phone className="h-3.5 w-3.5 text-accent-deep shrink-0" />
                          {COMPANY.phone}
                        </a>
                      ),
                    },
                    {
                      label: "WhatsApp",
                      value: (
                        <a
                          href={CONTACT.whatsappHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 underline decoration-accent-deep decoration-[1.5px] underline-offset-4"
                        >
                          <MessageSquare className="h-3.5 w-3.5 text-accent-deep shrink-0" />
                          Message us
                        </a>
                      ),
                    },
                    {
                      label: "Email",
                      value: (
                        <a
                          href={`mailto:${CONTACT.email}`}
                          className="inline-flex items-center gap-2 underline decoration-accent-deep decoration-[1.5px] underline-offset-4"
                        >
                          <Mail className="h-3.5 w-3.5 text-accent-deep shrink-0" />
                          <TkText value={CONTACT.email} />
                        </a>
                      ),
                    },
                    { label: "Registration", value: COMPANY.rc },
                  ]}
                />
              </Card>
            </aside>
          </div>
        </Container>
      </section>
    </>
  );
}
