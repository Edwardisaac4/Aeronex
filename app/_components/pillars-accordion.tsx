"use client";

import { useId, useState } from "react";
import Image from "next/image";
import { Plus } from "lucide-react";
import type { PillarItem } from "@/types/home";
import { cn } from "@/lib/cn";

/**
 * Accordion left, photograph right — the reference system's "take control" block.
 *
 * One panel is always open, so the photograph beside it always has a subject. That also makes
 * this a disclosure set rather than a tablist: the headings stay in the document as headings,
 * and each button toggles the region it names.
 */
export function PillarsAccordion({ pillars }: { pillars: PillarItem[] }) {
  const [open, setOpen] = useState(0);
  const baseId = useId();
  const active = pillars[open];

  return (
    <div className="mt-12 grid grid-cols-12 items-start gap-y-10 lg:gap-x-14">
      <div className="col-span-12 lg:col-span-6">
        <div className="divide-y divide-surface-10 border-y border-surface-10">
          {pillars.map((pillar, index) => {
            const expanded = index === open;
            return (
              <div key={pillar.code}>
                <h3>
                  <button
                    type="button"
                    // Re-clicking the open panel leaves it open: closing it would strand the
                    // photograph beside an empty column.
                    onClick={() => setOpen(index)}
                    aria-expanded={expanded}
                    aria-controls={`${baseId}-region-${index}`}
                    id={`${baseId}-trigger-${index}`}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-accent-deep"
                  >
                    <span
                      className={cn(
                        "flex-1 font-display text-headline-sm transition-colors",
                        expanded ? "text-navy" : "text-ink-muted",
                      )}
                    >
                      {pillar.title}
                    </span>
                    <Plus
                      aria-hidden="true"
                      strokeWidth={2}
                      className={cn(
                        "h-5 w-5 shrink-0 transition-transform duration-300",
                        expanded ? "rotate-45 text-accent-deep" : "text-outline",
                      )}
                    />
                  </button>
                </h3>

                {/* Height animates through a 0fr→1fr grid row, which needs no measurement and
                    so has nothing to re-measure on resize. */}
                <div
                  id={`${baseId}-region-${index}`}
                  role="region"
                  aria-labelledby={`${baseId}-trigger-${index}`}
                  className={cn(
                    "grid transition-[grid-template-rows] duration-300 ease-out",
                    expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="pb-6 pr-8 text-body-md text-ink-muted">
                      {pillar.detail}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="col-span-12 lg:col-span-6">
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-surface-5">
          {active?.image ? (
            <Image
              key={active.code}
              src={active.image.src}
              alt={active.image.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 48vw"
              className="object-cover"
            />
          ) : null}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-navy/80 to-transparent"
          />
          <p className="absolute inset-x-0 bottom-0 p-6 font-display text-label-caps uppercase text-accent">
            {active?.title}
          </p>
        </div>
      </div>
    </div>
  );
}
