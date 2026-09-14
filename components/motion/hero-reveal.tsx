"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/cn";

gsap.registerPlugin(useGSAP);

/**
 * Section 9 permits exactly one orchestrated hero reveal on load. This is it — there is no
 * second one anywhere on the site.
 *
 * No ScrollTrigger: the hero is above the fold by definition, so waiting for a scroll position
 * would just delay the user reading the page, which section 9 forbids outright. It plays on
 * mount and is done in under a second.
 */
export function HeroReveal({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const targets = gsap.utils.toArray<HTMLElement>("[data-reveal]");
      if (targets.length === 0) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(targets, { opacity: 1, y: 0 });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.set(targets, { y: 24 });
        gsap.to(targets, {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: "power2.out",
          stagger: 0.09,
        });
      });

      return () => mm.revert();
    },
    { scope },
  );

  return (
    <div ref={scope} className={cn(className)}>
      <noscript>
        <style>{`[data-reveal]{opacity:1 !important}`}</style>
      </noscript>
      {children}
    </div>
  );
}
