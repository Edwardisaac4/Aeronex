"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/cn";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/**
 * Section 9: staggered fade-and-rise on section entry, 32px maximum travel, once.
 *
 * Children opt in with `data-reveal` and carry `opacity-0` in Tailwind — the initial hidden
 * state is set in CSS and we animate *to* the visible state, because animating `from` opacity
 * produces a visible flash of un-animated content on first paint.
 *
 * The travel is applied by GSAP rather than by a Tailwind translate: writing `translate-y-8` and
 * then tweening `y` puts two authors on the same transform. The element is already invisible
 * when the offset is set, so nothing is seen moving into place.
 */
export function Reveal({
  children,
  className,
  stagger = 0.08,
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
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
        gsap.set(targets, { y: 32 });
        gsap.to(targets, {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: "power2.out",
          stagger,
          scrollTrigger: {
            trigger: scope.current,
            start: "top 85%",
            once: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope, dependencies: [stagger] },
  );

  return (
    <div ref={scope} className={cn(className)}>
      {/* Without JavaScript the opacity-0 initial state would hide the section permanently. */}
      <noscript>
        <style>{`[data-reveal]{opacity:1 !important}`}</style>
      </noscript>
      {children}
    </div>
  );
}
