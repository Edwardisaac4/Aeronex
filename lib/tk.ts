/**
 * `{{ TK: ... }}` marks a fact the client has not supplied (AGENTS.md section 8).
 *
 * These strings reach the rendered page on purpose. Hiding them would let the site look
 * finished while a claim is still missing, and would make it easy to ship an unfilled one.
 * What matters is that a visitor can never read a placeholder as a capability the company has
 * asserted — so anything detected here is rendered behind a "to confirm" marker, never as plain
 * body copy.
 */

const TK_PATTERN = /\{\{\s*TK:\s*([\s\S]*?)\s*\}\}/;

export function isTk(value: string): boolean {
  return TK_PATTERN.test(value);
}

/** The description inside the braces, for the marker's tooltip and the closing report. */
export function tkDescription(value: string): string {
  return TK_PATTERN.exec(value)?.[1] ?? "";
}

/** The text with the placeholder removed, so a partly-written line still reads. */
export function withoutTk(value: string): string {
  return value.replace(new RegExp(TK_PATTERN, "g"), "").replace(/\s{2,}/g, " ").trim();
}
