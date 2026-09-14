/**
 * Join class names. Deliberately not `clsx` + `tailwind-merge`: adding two dependencies to
 * concatenate strings is not worth it here, and no component in this system accepts a
 * `className` that fights its own base classes — callers pass spans and margins only.
 */
export function cn(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}
