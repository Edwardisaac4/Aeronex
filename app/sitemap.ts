import type { MetadataRoute } from "next";
import { services } from "@/content/services";
import { absoluteUrl } from "@/lib/site";

/**
 * Generated, not hand-written (section 13). The service routes come from the same collection
 * that drives the grid and `generateStaticParams`, so the sitemap cannot drift from the site.
 *
 * `/privacy` and `/terms` are excluded while their clause text is undrafted — they carry
 * `robots: { index: false }` for the same reason.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    { url: absoluteUrl("/"), lastModified, priority: 1 },
    { url: absoluteUrl("/services"), lastModified, priority: 0.9 },
    ...services.map((service) => ({
      url: absoluteUrl(`/services/${service.slug}`),
      lastModified,
      priority: 0.8,
    })),
    { url: absoluteUrl("/about"), lastModified, priority: 0.6 },
    { url: absoluteUrl("/compliance"), lastModified, priority: 0.7 },
    { url: absoluteUrl("/contact"), lastModified, priority: 0.9 },
  ];
}
