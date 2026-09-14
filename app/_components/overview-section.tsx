import Image from "next/image";
import { Section } from "@/components/system/section";
import { SectionHeader } from "@/components/system/section-header";
import { Button } from "@/components/system/button";
import { Reveal } from "@/components/motion/reveal";
import { OVERVIEW } from "@/content/home";
import { COMPANY } from "@/lib/constants";

/**
 * The large image block — the reference system's second section, and the one that answers
 * "who is this". Copy left, a single wide photograph right, and the positioning line carried
 * on a panel that overlaps the image so the two read as one object.
 */
export function OverviewSection() {
  return (
    <Section tone="tint">
      <Reveal>
        <div className="grid grid-cols-12 items-center gap-y-12 lg:gap-x-16">
          <div data-reveal className="col-span-12 opacity-0 lg:col-span-5">
            <SectionHeader overline={OVERVIEW.overline} title={OVERVIEW.title} />

            <p className="mt-6 text-body-lg text-ink">{OVERVIEW.standfirst}</p>

            <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
              <Button href="/about" variant="secondary">
                Company profile
              </Button>
            </div>
          </div>

          <div data-reveal className="relative col-span-12 opacity-0 lg:col-span-7">
            <div className="relative aspect-4/3 w-full overflow-hidden rounded-lg sm:aspect-[16/10]">
              <Image
                src="/images/hero-hangar-interior.jpg"
                alt="The Aeronex operations base inside the EAN Jet Hangar at Murtala Muhammed International Airport, Lagos"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
            </div>

            {/* The positioning line, overlapping the photograph on desktop. It sits in normal
                flow below it on mobile, where an overlap would eat the image. */}
            <div className="mt-6 max-w-md rounded-lg border border-surface-10 bg-card p-7 shadow-lift lg:absolute lg:-bottom-10 lg:-left-10 lg:mt-0">
              <p className="font-display text-label-caps uppercase text-accent-deep">
                Corporate positioning
              </p>
              <p className="mt-3 font-display text-headline-sm text-navy">
                {OVERVIEW.positioning}
              </p>
              <div className="mt-5 flex items-center justify-between border-t border-surface-10 pt-4">
                <span className="font-display text-label-caps uppercase text-ink-muted">
                  {COMPANY.legalName}
                </span>
                <span className="font-display text-label-caps uppercase tabular-nums text-navy">
                  {COMPANY.rc}
                </span>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
