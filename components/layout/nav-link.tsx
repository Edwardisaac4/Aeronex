"use client";

import { useId, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown } from "@/components/system/icons";
import { cn } from "@/lib/cn";
import type { NavItem } from "./nav";

/**
 * The active link is underlined in accent.
 *
 * `/services` matches by prefix so a visitor on `/services/aviation-support` still sees
 * SERVICES marked. `/` matches exactly, because a prefix match would mark Home on every route.
 */
function useActive(href: string) {
  const pathname = usePathname();
  return href === "/"
    ? pathname === "/"
    : pathname === href || pathname.startsWith(`${href}/`);
}

const LABEL =
  "flex items-center gap-1.5 font-display text-label-caps uppercase text-white underline-offset-[6px] transition-colors hover:text-accent";

export function NavLink({
  item,
  className,
  onNavigate,
}: {
  item: NavItem;
  className?: string;
  onNavigate?: () => void;
}) {
  const active = useActive(item.href);
  const menuId = useId();
  const [open, setOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const marked = active && "underline decoration-accent decoration-2";

  if (!item.children) {
    return (
      <Link
        href={item.href}
        onClick={onNavigate}
        aria-current={active ? "page" : undefined}
        className={cn(LABEL, marked, className)}
      >
        {item.label}
      </Link>
    );
  }

  // Pointer opens on hover, keyboard opens on focus. The close is deferred by a frame or two so
  // travelling diagonally from the trigger to the first item does not dismiss the panel.
  const cancelClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  };
  const deferClose = () => {
    cancelClose();
    closeTimer.current = setTimeout(() => setOpen(false), 120);
  };

  return (
    <div
      className="relative"
      onMouseEnter={() => {
        cancelClose();
        setOpen(true);
      }}
      onMouseLeave={deferClose}
      onFocus={() => {
        cancelClose();
        setOpen(true);
      }}
      onBlur={deferClose}
      onKeyDown={(event) => {
        if (event.key === "Escape") setOpen(false);
      }}
    >
      <Link
        href={item.href}
        onClick={onNavigate}
        aria-current={active ? "page" : undefined}
        aria-expanded={open}
        aria-controls={menuId}
        className={cn(LABEL, marked, className)}
      >
        {item.label}
        <ChevronDown
          className={cn(
            "h-3.5 w-3.5 transition-transform duration-200",
            open && "rotate-180",
          )}
        />
      </Link>

      <div
        id={menuId}
        hidden={!open}
        className="absolute left-1/2 top-full z-50 w-80 -translate-x-1/2 pt-4"
      >
        <ul className="overflow-hidden rounded-lg border border-white/10 bg-navy-90 py-2 shadow-lift">
          {item.children.map((child) => (
            <li key={child.href}>
              <Link
                href={child.href}
                onClick={() => {
                  setOpen(false);
                  onNavigate?.();
                }}
                className="flex items-baseline justify-between gap-4 px-5 py-3 transition-colors hover:bg-navy-80"
              >
                <span className="text-body-md font-semibold text-white">
                  {child.label}
                </span>
                {child.hint ? (
                  <span className="shrink-0 font-display text-label-caps uppercase tabular-nums text-accent">
                    {child.hint}
                  </span>
                ) : null}
              </Link>
            </li>
          ))}
          <li className="mt-1 border-t border-white/10 pt-1">
            <Link
              href={item.href}
              onClick={() => {
                setOpen(false);
                onNavigate?.();
              }}
              className="block px-5 py-3 font-display text-label-caps uppercase text-accent transition-colors hover:bg-navy-80"
            >
              All services
            </Link>
          </li>
        </ul>
      </div>
    </div>
  );
}
