"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Phone } from "lucide-react";
import { COMPANY, CONTACT } from "@/lib/constants";
import { Container } from "@/components/system/container";
import { cn } from "@/lib/cn";
import { NAV_LINKS } from "./nav";
import { NavLink } from "./nav-link";
import { MobileNav } from "./mobile-nav";

/**
 * The header floats over the hero and solidifies on scroll, which is the reference system's
 * arrangement: the page begins at the top of the viewport and the photograph runs under the bar.
 *
 * Two consequences every page has to honour:
 * - a page whose first section is not a dark hero has to pad itself clear of the bar;
 * - the logo is the white lockup at all times, because the bar is either over a darkened
 *   photograph or filled navy — it is never over white.
 */
export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    // Read once on mount too: a browser restoring scroll position on a back navigation lands
    // mid-page without ever firing a scroll event, which would leave the bar transparent.
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [pathname]);

  return (
    <header
      className={cn(
        "on-navy fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        scrolled ? "bg-navy shadow-nav" : "bg-transparent",
      )}
    >
      {/* Flight ops strip. It collapses on scroll so the solid bar stays slim. */}
      <div
        aria-hidden={scrolled}
        className={cn(
          "hidden overflow-hidden border-b border-white/10 bg-navy-90/80 backdrop-blur-md transition-all duration-300 md:block",
          scrolled
            ? "h-0 border-transparent opacity-0 pointer-events-none"
            : "h-8.5 opacity-100",
        )}
      >
        <Container className="flex h-8.5 items-center justify-between text-[11px]">
          {/* Left: Live Ops + Airport Info */}
          <div className="flex items-center gap-3 whitespace-nowrap">
            <div className="inline-flex items-center gap-1.5 rounded border border-white/15 bg-white/[0.06] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-accent">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
              </span>
              <span>{COMPANY.rc}</span>
            </div>

            <span className="text-white/20">|</span>

            <span className="font-medium text-white/80">
              DNMM / LOS · Murtala Muhammed Intl
            </span>

            <span className="hidden xl:inline text-white/20">|</span>

            <span className="hidden font-medium text-white/60 xl:inline">
              MMIA Airside Perimeter Hangar
            </span>
          </div>

          {/* Right: 24/7 Ops Desk */}
          <div className="flex items-center gap-3 whitespace-nowrap">
            <a
              href={CONTACT.telHref}
              className="group flex items-center gap-2 rounded px-2 py-0.5 transition-colors hover:bg-white/5"
            >
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-accent/20 text-accent transition-colors group-hover:bg-accent group-hover:text-navy">
                <Phone className="h-2.5 w-2.5" strokeWidth={2.2} />
              </span>
              <span className="text-[10px] font-bold uppercase tracking-wider text-white/60">
                24/7 Ops:
              </span>
              <span className="font-semibold tabular-nums text-accent transition-colors group-hover:text-white">
                {COMPANY.phone}
              </span>
            </a>
          </div>
        </Container>
      </div>

      <div className="relative">
        <Container
          className={cn(
            "flex items-center justify-between transition-all duration-300",
            scrolled ? "h-16" : "h-20",
          )}
        >
          <Link
            href="/"
            className="group flex shrink-0 items-center py-1"
            aria-label="Aeronex Integrated Service Ltd - Home"
          >
            <Image
              src="/images/logo-horizontal-white.png"
              alt="Aeronex Integrated Service Ltd"
              width={220}
              height={44}
              priority
              className="h-8 w-auto object-contain transition-opacity duration-200 group-hover:opacity-90 sm:h-9 md:h-10"
            />
          </Link>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-7">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <NavLink item={link} />
                </li>
              ))}
            </ul>
          </nav>

          <div className="hidden items-center gap-5 lg:flex">
            <a
              href={CONTACT.telHref}
              className="flex items-center gap-2 font-display text-label-caps uppercase tabular-nums text-white/80 transition-colors hover:text-accent"
            >
              <Phone className="h-3.5 w-3.5" strokeWidth={1.75} />
              <span className="sr-only">Call the operations desk on </span>
              {COMPANY.phone}
            </a>
          </div>

          <MobileNav />
        </Container>
      </div>
    </header>
  );
}
