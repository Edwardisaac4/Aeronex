import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Container } from "./container";

export type SectionTone = "white" | "tint" | "tint-strong" | "navy" | "navy-90";

/**
 * The banded section. The reference system has no hairlines between sections — the break is
 * carried by a change of ground colour and a fixed vertical rhythm (40 / 64 / 80px, and a
 * taller 64 / 80 / 128px step for the two statement bands).
 *
 * Owning the rhythm here is what keeps twelve pages in step; a caller that writes its own
 * `py-` has left the system.
 */
const TONES: Record<SectionTone, string> = {
  white: "bg-card text-ink",
  tint: "bg-surface-3 text-ink",
  "tint-strong": "bg-surface-5 text-ink",
  navy: "bg-navy text-white on-navy",
  "navy-90": "bg-navy-90 text-white on-navy",
};

export function Section({
  tone = "white",
  size = "default",
  id,
  className,
  containerClassName,
  bleed = false,
  children,
}: {
  tone?: SectionTone;
  /** `lg` is the taller rhythm, for a statistics or accreditation band. */
  size?: "default" | "lg";
  id?: string;
  className?: string;
  containerClassName?: string;
  /** Skip the Container, for a section that runs edge to edge (a marquee, a split panel). */
  bleed?: boolean;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className={cn(
        "relative",
        size === "lg" ? "section-y-lg" : "section-y",
        TONES[tone],
        className,
      )}
    >
      {bleed ? children : <Container className={containerClassName}>{children}</Container>}
    </section>
  );
}
