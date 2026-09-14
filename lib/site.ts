/** Read once. Every canonical URL, sitemap entry and JSON-LD `url` resolves through here. */
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export function absoluteUrl(path: string): string {
  return new URL(path, siteUrl).toString();
}
