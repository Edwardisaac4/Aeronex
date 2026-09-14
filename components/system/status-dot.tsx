import { cn } from "@/lib/cn";
import type { Tone } from "./section-header";

/**
 * A7: an 8px circular dot and a label-caps word on the same typographic line. Keep the
 * indicator in the text line — no banners.
 *
 * The word carries the status, not the colour: colour alone is not an accessible signal, and
 * `signal` is the only place the token is used at all (A1).
 */
export function StatusDot({
  label,
  live = false,
  tone = "light",
  className,
}: {
  label: string;
  live?: boolean;
  tone?: Tone;
  className?: string;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <span
        aria-hidden="true"
        className={cn(
          "size-2 rounded-full",
          live ? "bg-signal" : "bg-outline-variant",
        )}
      />
      <span
        className={cn(
          "font-display text-label-caps uppercase",
          tone === "dark" ? "text-on-primary" : "text-ink",
        )}
      >
        {label}
      </span>
    </span>
  );
}
