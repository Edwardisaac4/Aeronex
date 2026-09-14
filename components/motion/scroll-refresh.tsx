"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Section 9: triggers hold stale measurements across client-side navigation and fire at the
 * wrong scroll positions on the second page a visitor lands on. Mounted once in the root layout.
 *
 * The refresh is deferred a frame so it runs after the new route has painted and the document
 * has its final height; refreshing against a half-rendered page measures the wrong thing.
 */
export function ScrollRefresh() {
  const pathname = usePathname();

  useEffect(() => {
    const frame = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(frame);
  }, [pathname]);

  return null;
}
