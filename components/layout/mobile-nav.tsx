"use client";

import { useEffect, useId, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { NAV_LINKS } from "./nav";
import { Menu, Close, Phone, ChevronDown, WhatsApp } from "@/components/system/icons";
import { COMPANY, CONTACT, SERVICES } from "@/lib/constants";
import { cn } from "@/lib/cn";

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const [servicesExpanded, setServicesExpanded] = useState(false);
  const panelId = useId();
  const pathname = usePathname();

  // Close when pathname changes
  const [lastPathname, setLastPathname] = useState(pathname);
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setOpen(false);
    setServicesExpanded(false);
  }

  // Handle Escape key and lock body scroll while drawer is open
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
      {/* Trigger Button */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-expanded={open}
        aria-controls={panelId}
        aria-label="Open navigation menu"
        className="flex size-11 items-center justify-center text-white transition-colors hover:text-accent"
      >
        <Menu />
      </button>

      {/* Slide-in Sheet / Drawer */}
      <AnimatePresence>
        {open && (
          <>
            {/* Backdrop */}
            <motion.div
              key="mobile-nav-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-50 bg-navy-90/80 backdrop-blur-sm lg:hidden"
              aria-hidden="true"
            />

            {/* Slide-over Drawer Panel */}
            <motion.div
              key="mobile-nav-drawer"
              id={panelId}
              role="dialog"
              aria-modal="true"
              aria-label="Navigation menu"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.35, ease: [0.32, 0.72, 0, 1] }}
              className="fixed inset-y-0 right-0 z-50 flex h-dvh w-[85vw] max-w-sm flex-col justify-between border-l border-white/10 bg-navy px-6 py-6 shadow-2xl lg:hidden"
            >
              {/* Drawer Top Header */}
              <div>
                <div className="flex items-center justify-between border-b border-white/10 pb-5">
                  <Link
                    href="/"
                    onClick={() => setOpen(false)}
                    aria-label="Aeronex Home"
                    className="flex items-center"
                  >
                    <Image
                      src="/images/logo-horizontal-white.png"
                      alt="Aeronex"
                      width={140}
                      height={28}
                      className="h-7 w-auto object-contain"
                    />
                  </Link>

                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    aria-label="Close navigation menu"
                    className="flex size-10 items-center justify-center rounded text-white/70 transition-colors hover:bg-white/10 hover:text-white"
                  >
                    <Close />
                  </button>
                </div>

                {/* Sub-header station telemetry */}
                <div className="mt-3 flex items-center justify-between font-mono text-[10px] font-semibold uppercase tracking-wider text-accent">
                  <span>DNMM / LOS AIRSIDE</span>
                  <span className="text-white/40">{COMPANY.rc}</span>
                </div>
              </div>

              {/* Navigation Links (Scrollable) */}
              <div className="my-auto overflow-y-auto py-6">
                <ul className="space-y-1">
                  {NAV_LINKS.map((link) => {
                    const active = isActive(link.href);
                    const isServices = link.href === "/services";

                    return (
                      <li key={link.href} className="border-b border-white/5 pb-1">
                        <div className="flex items-center justify-between">
                          <Link
                            href={link.href}
                            onClick={() => setOpen(false)}
                            aria-current={active ? "page" : undefined}
                            className={cn(
                              "flex flex-1 items-center py-3 font-display text-base font-bold uppercase tracking-wider text-white transition-colors hover:text-accent",
                              active && "text-accent",
                            )}
                          >
                            {link.label}
                          </Link>

                          {isServices ? (
                            <button
                              type="button"
                              onClick={() => setServicesExpanded((prev) => !prev)}
                              aria-expanded={servicesExpanded}
                              aria-label={servicesExpanded ? "Collapse services" : "Expand services"}
                              className="flex size-10 items-center justify-center text-accent/80 hover:text-accent"
                            >
                              <ChevronDown
                                className={cn(
                                  "h-4 w-4 transition-transform duration-200",
                                  servicesExpanded && "rotate-180",
                                )}
                              />
                            </button>
                          ) : null}
                        </div>

                        {/* Sub-services accordion */}
                        {isServices && servicesExpanded ? (
                          <motion.ul
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="mt-1 mb-3 space-y-2 border-l border-accent/30 pl-4"
                          >
                            {SERVICES.map((s) => (
                              <li key={s.slug}>
                                <Link
                                  href={`/services/${s.slug}`}
                                  onClick={() => setOpen(false)}
                                  className="flex items-center justify-between py-1 text-sm text-white/70 transition-colors hover:text-accent"
                                >
                                  <span>{s.name}</span>
                                  <span className="font-mono text-[10px] text-accent">
                                    {s.ref}
                                  </span>
                                </Link>
                              </li>
                            ))}
                          </motion.ul>
                        ) : null}
                      </li>
                    );
                  })}

                  {/* Direct Compliance Link */}
                  <li className="border-b border-white/5 pb-1">
                    <Link
                      href="/compliance"
                      onClick={() => setOpen(false)}
                      aria-current={isActive("/compliance") ? "page" : undefined}
                      className={cn(
                        "flex items-center py-3 font-display text-base font-bold uppercase tracking-wider text-white transition-colors hover:text-accent",
                        isActive("/compliance") && "text-accent",
                      )}
                    >
                      Compliance
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Drawer Bottom Actions */}
              <div className="border-t border-white/10 pt-5">
                <div className="flex flex-col gap-3">
                  <Link
                    href="/contact"
                    onClick={() => setOpen(false)}
                    className="flex h-12 w-full items-center justify-center bg-accent font-display text-label-caps uppercase text-navy transition-colors hover:bg-white"
                  >
                    Request a quote
                  </Link>

                  <div className="grid grid-cols-2 gap-2">
                    <a
                      href={CONTACT.telHref}
                      className="flex h-11 items-center justify-center gap-2 border border-white/20 bg-white/5 font-display text-[11px] font-semibold uppercase text-white transition-colors hover:border-accent hover:text-accent"
                    >
                      <Phone className="h-3.5 w-3.5" />
                      <span>Call Ops</span>
                    </a>

                    <a
                      href={CONTACT.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-11 items-center justify-center gap-2 border border-white/20 bg-white/5 font-display text-[11px] font-semibold uppercase text-accent transition-colors hover:bg-accent/10"
                    >
                      <WhatsApp className="h-3.5 w-3.5" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>

                <div className="mt-4 text-center font-mono text-[10px] text-white/40">
                  {COMPANY.airport.name} · {COMPANY.airport.iata}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
