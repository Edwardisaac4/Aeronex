import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Layers } from "lucide-react";
import { Container } from "@/components/system/container";
import { SectionHeader } from "@/components/system/section-header";
import { Button } from "@/components/system/button";
import { Reveal } from "@/components/motion/reveal";
import { services } from "@/content/services";
import { SERVICES } from "@/lib/constants";

export function ServicesGrid() {
  // Show the top two flagship services on the home page so it stays clean and focused
  const featuredServices = services.slice(0, 2);

  return (
    <section className="py-16 md:py-24 bg-surface-3 border-y border-surface-10">
      <Container>
        <SectionHeader
          overline="Capabilities · Integrated Disciplines"
          title="Connected solutions across logistics, procurement, and specialized sectors"
        >
          Aeronex eliminates operational fragmentation by coordinating cargo movement, strategic sourcing, contracting, and specialized sectoral support under single-point accountability.
        </SectionHeader>

        {/* 2 Featured Service Cards */}
        <Reveal>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {featuredServices.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                data-reveal
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-navy/20 bg-navy p-7 sm:p-9 shadow-card transition-all duration-500 hover:border-accent hover:shadow-2xl hover:shadow-navy/20 opacity-0 min-h-[290px]"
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
                  <span>Explore discipline</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        </Reveal>

        {/* Bottom CTA and Overview Callout */}
        <Reveal>
          <div
            data-reveal
            className="mt-12 flex flex-col md:flex-row items-center justify-between gap-6 rounded-2xl border border-surface-20 bg-card p-6 sm:p-8 shadow-xs opacity-0"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent-deep">
                <Layers className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-display text-base font-bold text-navy">
                  Explore all {SERVICES.length} service disciplines
                </h4>
                <p className="mt-1 text-xs sm:text-sm text-ink-muted">
                  Covering Core Logistics, Procurement, Contracting, Trading, Aviation &amp; Travel, Energy, and Agriculture.
                </p>
              </div>
            </div>

            <div className="shrink-0 w-full md:w-auto">
              <Button href="/services" variant="primary" className="w-full md:w-auto">
                <span>See all services</span>
                <ArrowRight className="h-4 w-4 ml-1" />
              </Button>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
