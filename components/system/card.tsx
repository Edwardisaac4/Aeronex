import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/cn";

export type CardTone = "light" | "dark";

/**
 * White panel on a tinted ground, 8px radius, 32px padding.
 *
 * Depth is now a named `shadow-card` rather than a hairline alone — the reference system floats
 * its panels very slightly off the band. The shadow namespace is cleared in `globals.css`, so
 * this is one of only three elevations that exist and a stray `shadow-2xl` stays inert.
 */
export function Card({
  as: Tag = "div",
  tone = "light",
  elevated = true,
  className,
  children,
}: {
  as?: ElementType;
  tone?: CardTone;
  /** Off for a panel sitting inside another panel, where a second shadow reads as clutter. */
  elevated?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Tag
      className={cn(
        "rounded-lg p-8",
        tone === "dark"
          ? "border border-white/10 bg-navy-90 text-white"
          : "border border-surface-10 bg-card",
        elevated && tone === "light" && "shadow-card",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
