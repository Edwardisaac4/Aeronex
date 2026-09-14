/**
 * The only place in the repo outside `app/globals.css` that carries an Appendix A literal.
 *
 * `ImageResponse` renders through Satori, outside the document and outside the Tailwind theme,
 * so it cannot read the `@theme` custom properties — the values have to be reachable from
 * JavaScript. Keeping them in one module means an OG card cannot drift from the site one file
 * at a time; if A1 moves, this is the single file that moves with it.
 */
export const OG = {
  navy: "#0a1b3d",
  accent: "#77ffaa",
  onPrimary: "#ffffff",
  primaryFixedDim: "#b7c6f1",
  size: { width: 1200, height: 630 },
  contentType: "image/png",
} as const;
