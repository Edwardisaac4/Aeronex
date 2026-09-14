"use client";

import { useEffect, useId, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_LINKS } from "./nav";
import { Menu, Close, Phone, ChevronDown } from "@/components/system/icons";
import { COMPANY, CONTACT } from "@/lib/constants";
import { cn } from "@/lib/cn";

/**
 * A plain disclosure, not a dialog. It closes on link click, on Escape, and on route change,
 * and locks body scroll while open.
 *
 * The panel is filled navy rather than translucent: the header above it may be transparent over
 * a photograph, and a translucent panel over the same photograph is unreadable.
 */
export function MobileNav() {
  const [open, setOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const panelId = useId();
  const pathname = usePathname();

  // Close on route change, including a back/forward navigation that no link click covers.
  // Adjusted during render rather than in an effect: an effect would paint the open panel on
  // the new route first, then close it.
  const [lastPathname, setLastPathname] = useState(pathname);
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setOpen(false);
    setOpenGroup(null);
  }

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? "Close menu" : "Open menu"}
        className="flex size-11 items-center justify-center text-white transition-colors hover:text-accent"
      >
        {open ? <Close /> : <Menu />}
      </button>

      <div
        id={panelId}
        hidden={!open}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-5rem)] overflow-y-auto border-t border-white/10 bg-navy px-5 pt-2 pb-8 shadow-nav"
      >
        <ul className="divide-y divide-white/10">
          {NAV_LINKS.map((link) => {
            const active = isActive(link.href);
            const expanded = openGroup === link.href;

            return (
              <li key={link.href}>
                <div className="flex items-center">
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex min-h-12 flex-1 items-center py-3.5 font-display text-label-caps uppercase text-white transition-colors hover:text-accent",
                      active && "text-accent",
                    )}
                  >
                    {link.label}
                  </Link>

                  {link.children ? (
                    <button
                      type="button"
                      onClick={() => setOpenGroup(expanded ? null : link.href)}
                      aria-expanded={expanded}
                      aria-label={`${expanded ? "Collapse" : "Expand"} ${link.label}`}
                      className="flex size-11 items-center justify-center text-accent"
                    >
                      <ChevronDown
                        className={cn(
                          "h-4 w-4 transition-transform duration-200",
                          expanded && "rotate-180",
                        )}
                      />
                    </button>
                  ) : null}
                </div>

                {link.children && expanded ? (
                  <ul className="pb-3 pl-4">
                    {link.children.map((child) => (
                      <li key={child.href}>
                        <Link
                          href={child.href}
                          onClick={() => setOpen(false)}
                          className="flex min-h-11 items-center justify-between gap-3 py-2.5 text-body-md text-white/75 transition-colors hover:text-accent"
                        >
                          {child.label}
                          {child.hint ? (
                            <span className="font-display text-label-caps uppercase tabular-nums text-white/40">
                              {child.hint}
                            </span>
                          ) : null}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            );
          })}
        </ul>

        <div className="mt-6 flex flex-col gap-3">
          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            className="group flex h-12 items-center justify-center bg-accent px-6 font-display text-label-caps uppercase text-navy transition-colors hover:bg-white"
          >
            <span>Request a quote</span>
          </Link>

          <a
            href={CONTACT.telHref}
            className="flex h-12 items-center justify-center gap-2 border border-white/25 px-5 font-display text-label-caps uppercase tabular-nums text-white transition-colors hover:border-accent hover:text-accent"
          >
            <Phone className="h-4 w-4" />
            <span>24/7 Ops: {COMPANY.phone}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
