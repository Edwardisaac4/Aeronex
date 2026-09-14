import type { LegalSection } from "@/content/legal";
import { TkText } from "./tk";

/**
 * The typographic column the legal pages are set in. A measured `max-w-2xl` line length, numbered
 * sections separated by accent hairlines, and every clause body routed through `TkText` so an
 * undrafted clause is unmistakably undrafted.
 */
export function Prose({ sections }: { sections: LegalSection[] }) {
  return (
    <div className="max-w-2xl divide-y divide-surface-10 border-t border-surface-20">
      {sections.map((section, index) => (
        <section key={section.heading} className="py-8">
          <p className="font-display text-label-caps uppercase text-ink-muted">
            {String(index + 1).padStart(2, "0")}
          </p>
          <h2 className="mt-3 font-display text-headline-md text-navy">
            {section.heading}
          </h2>
          <p className="mt-4 text-body-lg">
            <TkText value={section.body} />
          </p>
        </section>
      ))}
    </div>
  );
}
