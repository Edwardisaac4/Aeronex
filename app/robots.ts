import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Undrafted legal text should not be indexed.
      disallow: ["/privacy", "/terms"],
    },
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
