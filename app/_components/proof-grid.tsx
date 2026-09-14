import { Section } from "@/components/system/section";
import { SectionHeader } from "@/components/system/section-header";
import { Reveal } from "@/components/motion/reveal";
import { PROOF_POINTS } from "@/content/home";

/**
 * The feature-card grid. Four white panels on a tinted band.
 * Clean, typography-driven layout without decorative icons or numbering.
 */
export function ProofGrid() {
  return (
    <Section tone="white">
      <SectionHeader
        overline="Why the hangar matters"
        title="Four things that decide whether a shipment moves"
        align="center"
        className="mx-auto"
      >
        Distance to the aircraft, one person accountable, paperwork lodged once, and a
        regulatory position you can read rather than infer.
      </SectionHeader>

      <Reveal>
        <ul className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PROOF_POINTS.map((point) => (
            <li key={point.title} data-reveal className="flex opacity-0">
              <article className="group relative flex w-full flex-col overflow-hidden rounded-lg border border-surface-10 bg-card p-7 shadow-card transition-colors hover:border-surface-20">
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-accent transition-transform duration-300 group-hover:scale-x-100"
                />

                <h3 className="font-display text-headline-sm text-navy">
                  {point.title}
                </h3>
                <p className="mt-3 text-body-md text-ink-muted">{point.detail}</p>
              </article>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}
