import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/system/container";
import { Card } from "@/components/system/card";
import { Button } from "@/components/system/button";
import { Breadcrumb } from "@/components/system/breadcrumb";
import { JsonLd } from "@/components/system/json-ld";
import { PageHero } from "@/components/system/page-hero";
import { Reveal } from "@/components/motion/reveal";
import { QuoteBand } from "@/app/_components/quote-band";
import { services, getService } from "@/content/services";
import { COMPANY, CONTACT } from "@/lib/constants";
import { absoluteUrl } from "@/lib/site";
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from "@/lib/jsonld";
import { Phone, MessageSquare } from "lucide-react";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};

  return {
    title: { absolute: service.seo.title },
    description: service.seo.description,
    alternates: { canonical: absoluteUrl(`/services/${service.slug}`) },
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const crumbs = [
    { label: "Services", href: "/services" },
    { label: service.name },
  ];

  return (
    <>
      <JsonLd data={serviceJsonLd(service)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: service.name, path: `/services/${service.slug}` },
        ])}
      />
      {service.faq ? <JsonLd data={faqJsonLd(service.faq)} /> : null}

      {/* Hero with full-bleed photographic background */}
      <PageHero
        breadcrumbs={<Breadcrumb items={crumbs} />}
        overline="Aeronex Integrated Discipline · Lagos MMIA"
        accentWord="Execution."
        title={service.h1 ?? service.name}
        standfirst={service.summary}
        imageSrc={service.image?.src ?? "/images/hero-cargo-freighter.jpg"}
        imageAlt={service.image?.alt ?? `${service.name} at Lagos MMIA`}
        primaryCta={{
          label: "Request a Quote",
          href: "/contact",
        }}
        secondaryCta={{
          label: "Call Ops Desk",
          href: CONTACT.telHref,
          iconType: "phone",
        }}
        telemetryItems={[
          { label: "Operating Base", value: "MMIA Hangar LOS" },
          { label: "Coordination", value: "Dedicated Lead" },
          { label: "Operating Standard", value: "Safety & Precision" },
          { label: "Execution SLA", value: "24/7 Operations" },
        ]}
      />

      <section className="py-16 md:py-24 bg-surface">
        <Container>
          <div className="grid grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Main Content Column */}
            <div className="col-span-12 lg:col-span-8">
              {/* Introduction Card */}
              <div className="rounded-2xl border border-navy/10 bg-white p-6 sm:p-8 shadow-xs">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-accent-deep">
                  Operating Standard · Safety &amp; Precision
                </span>
                <h2 className="mt-2 font-sans text-2xl sm:text-3xl font-bold tracking-tight text-navy">
                  Single-Point Execution from Lagos MMIA
                </h2>
                <p className="mt-4 text-base sm:text-lg leading-relaxed text-ink font-sans">
                  {service.intro}
                </p>
              </div>

              {/* Scope of Service */}
              <div className="mt-12">
                <h3 className="font-sans text-xl sm:text-2xl font-bold text-navy">
                  Scope of Service &amp; Deliverables
                </h3>

                <Reveal>
                  <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    {service.scope.map((item) => (
                      <div
                        key={item}
                        data-reveal
                        className="group rounded-xl border border-navy/10 bg-white p-4.5 transition-all duration-200 hover:border-accent-deep/50 hover:shadow-xs opacity-0"
                      >
                        <p className="font-sans text-xs sm:text-sm text-ink leading-relaxed font-medium">
                          {item}
                        </p>
                      </div>
                    ))}
                  </div>
                </Reveal>
              </div>

              {/* Handling Sequence */}
              <div className="mt-16">
                <h3 className="font-sans text-xl sm:text-2xl font-bold text-navy">
                  Operational Sequence &amp; Milestones
                </h3>

                <Reveal>
                  <ol className="mt-6 space-y-4">
                    {service.sequence.map((stage) => (
                      <li
                        key={stage.title}
                        data-reveal
                        className="group relative rounded-xl border border-navy/10 bg-white p-6 transition-all duration-200 hover:border-accent-deep/40 hover:shadow-xs opacity-0"
                      >
                        <h4 className="font-sans text-base font-bold text-navy">
                          {stage.title}
                        </h4>
                        <p className="mt-2 text-xs sm:text-sm text-ink-muted leading-relaxed font-sans">
                          {stage.detail}
                        </p>
                      </li>
                    ))}
                  </ol>
                </Reveal>
              </div>

              {/* Common Questions / FAQ */}
              {service.faq && service.faq.length > 0 ? (
                <div className="mt-16">
                  <h3 className="font-sans text-xl sm:text-2xl font-bold text-navy">
                    Frequently Asked Questions
                  </h3>
                  <div className="mt-6 divide-y divide-surface-10 rounded-2xl border border-navy/10 bg-white p-6 sm:p-8">
                    {service.faq.map((entry) => (
                      <div key={entry.question} className="py-5 first:pt-0 last:pb-0">
                        <h4 className="font-sans text-base font-bold text-navy">
                          {entry.question}
                        </h4>
                        <p className="mt-2 text-xs sm:text-sm text-ink-muted leading-relaxed font-sans">
                          {entry.answer}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>

            {/* Sidebar Sticky Quote Card */}
            <aside className="col-span-12 lg:col-span-4">
              <Card className="lg:sticky lg:top-28 rounded-2xl border-navy/10 bg-white p-6 sm:p-8 shadow-card">
                <span className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-accent-deep">
                  Aeronex Protocol · Rate Quotation
                </span>
                <h3 className="mt-2 font-sans text-xl sm:text-2xl font-bold text-navy">
                  Request a Dedicated Rate
                </h3>
                <p className="mt-3 text-xs sm:text-sm text-ink-muted leading-relaxed font-sans">
                  Send your lane, cargo specifications, or procurement scope. We return confirmed routing, capacity checks, and competitive terms.
                </p>

                <div className="mt-6">
                  <Button href="/contact" className="w-full justify-center">
                    <span>Submit Service Inquiry</span>
                  </Button>
                </div>

                <div className="mt-6 border-t border-surface-10 pt-5 space-y-3">
                  <a
                    href={CONTACT.telHref}
                    className="flex items-center justify-between rounded-lg border border-navy/10 bg-surface/60 px-4 py-3 transition-colors hover:border-accent-deep/50 hover:bg-white"
                  >
                    <div className="flex items-center gap-2.5">
                      <Phone className="h-3.5 w-3.5 text-accent-deep" />
                      <span className="text-xs font-bold text-navy">Direct Ops Desk</span>
                    </div>
                    <span className="font-mono text-xs font-semibold text-accent-deep">
                      {COMPANY.phone}
                    </span>
                  </a>

                  <a
                    href={CONTACT.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-lg border border-navy/10 bg-surface/60 px-4 py-3 transition-colors hover:border-accent-deep/50 hover:bg-white"
                  >
                    <div className="flex items-center gap-2.5">
                      <MessageSquare className="h-3.5 w-3.5 text-accent-deep" />
                      <span className="text-xs font-bold text-navy">WhatsApp Dispatch</span>
                    </div>
                    <span className="font-mono text-xs font-semibold text-accent-deep">
                      Live Chat
                    </span>
                  </a>
                </div>

                <div className="mt-6 rounded-lg bg-navy/5 p-3.5 text-center">
                  <p className="font-mono text-[11px] text-ink-muted">
                    Response time: Under 60 mins during operating hours
                  </p>
                </div>
              </Card>
            </aside>
          </div>
        </Container>
      </section>

      <QuoteBand title={`Inquire regarding ${service.name}`}>
        Operating directly from our MMIA airside base to guarantee single-point accountability and reliable execution.
      </QuoteBand>
    </>
  );
}
