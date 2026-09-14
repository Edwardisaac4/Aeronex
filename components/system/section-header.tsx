import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export type Tone = "light" | "dark";

/**
 * A label-caps overline above a Headline Large title, with optional supporting copy.
 *
 * The accent hairline that used to close every one of these is gone: in the reference system a
 * section break is a change of ground colour, not a rule, and keeping both read as belt and
 * braces. `rule` is still available for the two places that genuinely separate two blocks
 * inside one band.
 *
 * `tone` decides the colours rather than the caller, which is where the accent contrast rule is
 * enforced — mint is 1.25:1 on white, so an overline on a light band takes `accent-deep`.
 */
export function SectionHeader({
  overline,
  title,
  as: Tag = "h2",
  tone = "light",
  align = "left",
  rule = false,
  className,
  children,
}: {
  overline?: string;
  title: ReactNode;
  as?: "h1" | "h2" | "h3";
  tone?: Tone;
  align?: "left" | "center";
  /** Adds the hairline back, for a break inside a single band. */
  rule?: boolean;
  className?: string;
  /** Optional supporting copy under the title. */
  children?: ReactNode;
}) {
  const centered = align === "center";

  return (
    <div className={cn(centered && "flex flex-col items-center text-center", className)}>
      {overline ? (
        <p
          className={cn(
            "flex items-center gap-2.5 font-display text-label-caps uppercase",
            tone === "dark" ? "text-accent" : "text-accent-deep",
          )}
        >
          <span
            aria-hidden="true"
            className={cn(
              "inline-block h-px w-6",
              tone === "dark" ? "bg-accent" : "bg-accent-deep",
            )}
          />
          {overline}
        </p>
      ) : null}

      <Tag
        className={cn(
          "font-display text-headline-lg-mobile md:text-headline-lg",
          overline ? "mt-4" : "",
          centered ? "max-w-3xl" : "max-w-3xl",
          tone === "dark" ? "text-white" : "text-navy",
        )}
      >
        {title}
      </Tag>

      {children ? (
        <div
          className={cn(
            "mt-5 max-w-2xl text-body-lg",
            tone === "dark" ? "text-white/70" : "text-ink-muted",
          )}
        >
          {children}
        </div>
      ) : null}

      {rule ? (
        <hr
          className={cn(
            "mt-8 w-full border-0 border-t",
            tone === "dark" ? "border-white/15" : "border-surface-10",
          )}
        />
      ) : null}
    </div>
  );
}
