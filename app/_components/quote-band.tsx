import { Phone, MessageSquare } from "lucide-react";
import { Container } from "@/components/system/container";
import { SectionHeader } from "@/components/system/section-header";
import { Button } from "@/components/system/button";
import { Reveal } from "@/components/motion/reveal";
import { COMPANY, CONTACT } from "@/lib/constants";

const DEFAULT_ITEMS = [
  "Aircraft Charter both local and international VIP movement",
  "Aircraft Sales",
  "Airworthiness and Insurance Certifications",
] as const;

export function QuoteBand({
  title = "Send us the lane and the commodity",
  items = DEFAULT_ITEMS,
  children,
}: {
  title?: string;
  items?: readonly string[];
  children?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-t border-accent/40 bg-card py-20 md:py-28">
      {/* Background subtle grid */}
      <div className="pointer-events-none absolute inset-0 bg-aero-grid opacity-30" />

      <Container className="relative">
        <Reveal>
          <div className="grid grid-cols-12 gap-8 lg:items-center">
            <div data-reveal className="col-span-12 opacity-0 lg:col-span-7">
              <SectionHeader overline="Request a quote" title={title}>
                {children ?? (
                  <>
                    Weight, dimensions, origin and destination are enough to price it. We reply
                    with a routing and a rate, not a brochure.
                  </>
                )}
              </SectionHeader>

              {/* Core capability checklist */}
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 max-w-xl">
                {items.map((item) => (
                  <div key={item} className="flex items-start gap-2.5 text-xs text-ink-muted">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-accent shrink-0" />
                    <span className="font-medium leading-relaxed">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div data-reveal className="col-span-12 opacity-0 lg:col-span-5">
              <div className="rounded border border-accent/40 bg-surface p-5 sm:p-6 md:p-8 shadow-lg">
                <div className="flex items-center justify-between border-b border-accent/30 pb-4">
                  <span className="font-display text-label-caps uppercase text-navy font-bold">
                    Air Cargo Quotation Desk
                  </span>
                  <span className="inline-flex items-center rounded bg-accent/15 px-2.5 py-1 font-display text-[10px] font-bold text-navy">
                    &lt; 2hr Turnaround
                  </span>
                </div>

                <p className="mt-4 text-body-md text-ink-muted">
                  Direct dispatch from our MMIA hangar operations team. Fast, binding freight routing and rates.
                </p>

                <div className="mt-6 flex flex-col gap-3">
                  <Button
                    href="/contact"
                    className="w-full justify-center border border-accent bg-navy text-on-primary hover:bg-navy/90 hover:text-accent transition-colors"
                  >
                    <span>Request a quote</span>
                  </Button>

                  <div className="flex items-center gap-3">
                    <a
                      href={CONTACT.whatsappHref}
                      className="flex flex-1 items-center justify-center gap-2 rounded border border-accent/40 bg-card py-3 font-display text-label-caps uppercase text-navy transition-colors hover:border-accent hover:bg-accent/10"
                    >
                      <MessageSquare className="h-4 w-4 text-accent" strokeWidth={1.5} />
                      WhatsApp
                    </a>
                    <a
                      href={CONTACT.telHref}
                      className="flex flex-1 items-center justify-center gap-2 rounded border border-accent/40 bg-card py-3 font-display text-label-caps uppercase tabular-nums text-navy transition-colors hover:border-accent hover:bg-accent/10"
                    >
                      <Phone className="h-4 w-4 text-accent" strokeWidth={1.5} />
                      Call Direct
                    </a>
                  </div>
                </div>

                <div className="mt-4 text-center">
                  <span className="text-[11px] text-ink-muted">
                    MMIA Hangar Office: {COMPANY.phone}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

