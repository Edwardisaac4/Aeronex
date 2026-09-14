import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import type { Tone } from "./section-header";

export interface DataListRow {
  label: string;
  value: ReactNode;
}

/**
 * A7: label and value rows separated by hairlines, 16–24px vertical padding per row.
 *
 * The rules come from `divide-y` on the container, never a border on each child: two bordered
 * children meeting produce a doubled 2px rule (AGENTS.md section 12).
 *
 * Values carry `tabular-nums` so registration numbers and figures align in a column (A2).
 */
export function DataList({
  rows,
  spacious = false,
  tone = "light",
  className,
}: {
  rows: DataListRow[];
  /** 24px rows instead of 16px, for a short list that has room to breathe. */
  spacious?: boolean;
  tone?: Tone;
  className?: string;
}) {
  return (
    <dl
      className={cn(
        "divide-y border-t",
        tone === "dark"
          ? "divide-white/10 border-accent/30"
          : "divide-surface-10 border-surface-20",
        className,
      )}
    >
      {rows.map((row) => (
        <div
          key={row.label}
          className={cn(
            "grid grid-cols-1 gap-1 sm:grid-cols-3 sm:gap-6",
            spacious ? "py-6" : "py-4",
          )}
        >
          <dt
            className={cn(
              "font-display text-label-caps uppercase",
              tone === "dark" ? "text-accent" : "text-ink-muted",
            )}
          >
            {row.label}
          </dt>
          <dd
            className={cn(
              "text-body-md tabular-nums sm:col-span-2",
              tone === "dark" ? "text-on-primary" : "text-ink",
            )}
          >
            {row.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
