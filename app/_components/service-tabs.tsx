"use client";

import { useId, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

import { TkText } from "@/components/system/tk";
import { cn } from "@/lib/cn";

export interface ServiceTab {
  slug: string;
  ref: string;
  name: string;
  intro: string;
  scope: string[];
  image: { src: string; alt: string };
}

/**
 * The tabbed capability panel — the reference system's industries section.
 *
 * A real tablist, not six buttons that swap a div: roving tabindex, arrow/Home/End keys, and
 * one tabpanel per tab. Only the active panel is mounted, so six full-bleed photographs are
 * never decoded at once.
 */
export function ServiceTabs({ tabs }: { tabs: ServiceTab[] }) {
  const [active, setActive] = useState(0);
  const baseId = useId();
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const select = (index: number) => {
    const next = (index + tabs.length) % tabs.length;
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    switch (event.key) {
      case "ArrowRight":
      case "ArrowDown":
        event.preventDefault();
        select(active + 1);
        break;
      case "ArrowLeft":
      case "ArrowUp":
        event.preventDefault();
        select(active - 1);
        break;
      case "Home":
        event.preventDefault();
        select(0);
        break;
      case "End":
        event.preventDefault();
        select(tabs.length - 1);
        break;
      default:
        break;
    }
  };

  const tab = tabs[active];
  if (!tab) return null;

  return (
    <div className="mt-12">
      {/* The strip scrolls rather than wraps on mobile, which keeps the selected tab and the
          panel below it on the same screen. */}
      <div className="-mx-5 overflow-x-auto px-5 md:mx-0 md:px-0">
        <div
          role="tablist"
          aria-label="Service lines"
          onKeyDown={onKeyDown}
          className="flex min-w-max gap-1 border-b border-surface-10 md:min-w-0"
        >
          {tabs.map((entry, index) => {
            const selected = index === active;
            return (
              <button
                key={entry.slug}
                ref={(node) => {
                  tabRefs.current[index] = node;
                }}
                type="button"
                role="tab"
                id={`${baseId}-tab-${index}`}
                aria-selected={selected}
                aria-controls={`${baseId}-panel-${index}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(index)}
                className={cn(
                  "relative -mb-px flex min-h-12 items-center gap-2.5 whitespace-nowrap border-b-2 px-4 py-3 font-display text-label-caps uppercase transition-colors",
                  selected
                    ? "border-accent-deep text-navy"
                    : "border-transparent text-ink-muted hover:border-surface-20 hover:text-navy",
                )}
              >
                {entry.name}
              </button>
            );
          })}
        </div>
      </div>

      <div
        role="tabpanel"
        id={`${baseId}-panel-${active}`}
        aria-labelledby={`${baseId}-tab-${active}`}
        tabIndex={0}
        className="mt-10 grid grid-cols-12 items-center gap-y-8 lg:gap-x-14"
      >
        <div className="col-span-12 lg:col-span-6">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg">
            <Image
              key={tab.slug}
              src={tab.image.src}
              alt={tab.image.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 48vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="col-span-12 lg:col-span-6">
          <h3 className="font-display text-headline-lg-mobile text-navy md:text-headline-lg">
            {tab.name}
          </h3>
          <p className="mt-5 text-body-lg text-ink-muted">{tab.intro}</p>

          <ul className="mt-7 grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
            {tab.scope.map((line) => (
              <li key={line} className="flex items-start">
                <span className="text-body-md text-ink">
                  <TkText value={line} />
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Link
              href={`/services/${tab.slug}`}
              className="group inline-flex h-12 items-center justify-center bg-navy px-7 font-display text-label-caps uppercase text-white transition-colors hover:bg-navy-80"
            >
              Explore {tab.name}
            </Link>
            <Link
              href="/contact"
              className="font-display text-label-caps uppercase text-navy underline decoration-accent-deep decoration-2 underline-offset-4 transition-colors hover:text-accent-deep"
            >
              Get pricing
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
