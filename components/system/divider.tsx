import { cn } from "@/lib/cn";

/**
 * A 1px rule at full container width. Structural, not decorative — it means a logical break
 * inside one band; a break between bands is a change of ground colour instead.
 *
 * The rule is grey on light and accent on navy: mint at 1.25:1 on white is not a visible rule.
 */
export function Divider({
  tone = "light",
  className,
}: {
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <hr
      className={cn(
        "border-0 border-t",
        tone === "dark" ? "border-accent/30" : "border-surface-10",
        className,
      )}
    />
  );
}
