import { withoutTk } from "@/lib/tk";

/**
 * Renders a content string that may carry a `{{ TK: ... }}` placeholder.
 *
 * The placeholder is shown, not hidden — section 8 wants it visible so it gets filled. What
 * this guarantees is that it can never be read as a capability the company has asserted: the
 * line drops to `ink-muted` and picks up a "to confirm" marker, so an unfinished claim looks
 * unfinished to a visitor and to whoever reviews the page.
 */
export function TkText({
  value,
  className,
}: {
  value: string;
  className?: string;
}) {
  const clean = withoutTk(value);
  return <span className={className}>{clean || value}</span>;
}
