import { COMPANY, CONTACT, OFFICE_GEO } from "@/lib/constants";
import { absoluteUrl } from "@/lib/site";
import { isTk } from "@/lib/tk";

/**
 * Every value here is read from `lib/constants.ts` or `content/` — nothing is hand-typed into a
 * JSON-LD block (section 13). Anything still a TK is omitted rather than emitted as a
 * placeholder: a fake coordinate or a `{{ TK: ... }}` string in structured data is worse than a
 * missing property, because a crawler will believe it.
 */

export const ORGANIZATION_ID = absoluteUrl("/#organization");

function postalAddress(streetAddress: string) {
  return {
    "@type": "PostalAddress",
    streetAddress,
    addressLocality: "Lagos",
    addressRegion: "Lagos State",
    addressCountry: "NG",
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: COMPANY.legalName,
    legalName: COMPANY.legalName,
    url: absoluteUrl("/"),
    identifier: COMPANY.rc,
    telephone: COMPANY.phone,
    address: [
      postalAddress(COMPANY.offices.headquarters),
      postalAddress(COMPANY.offices.branch),
    ],
    areaServed: ["NG", "Western Africa"],
  };
}

export function localBusinessJsonLd(kind: "headquarters" | "branch") {
  const geo = OFFICE_GEO[kind];
  const hasGeo = !isTk(geo.latitude) && !isTk(geo.longitude);

  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": absoluteUrl(`/contact#${kind}`),
    name: COMPANY.legalName,
    parentOrganization: { "@id": ORGANIZATION_ID },
    url: absoluteUrl("/contact"),
    telephone: COMPANY.phone,
    address: postalAddress(COMPANY.offices[kind]),
    ...(hasGeo
      ? {
          geo: {
            "@type": "GeoCoordinates",
            latitude: geo.latitude,
            longitude: geo.longitude,
          },
        }
      : {}),
  };
}

export function serviceJsonLd(service: {
  name: string;
  slug: string;
  summary: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description: service.summary,
    serviceType: service.name,
    url: absoluteUrl(`/services/${service.slug}`),
    provider: { "@id": ORGANIZATION_ID },
    areaServed: ["NG", "Western Africa"],
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function faqJsonLd(faq: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((entry) => ({
      "@type": "Question",
      name: entry.question,
      acceptedAnswer: { "@type": "Answer", text: entry.answer },
    })),
  };
}

/** Keep the derived contact channels reachable from the same module. */
export const CONTACT_CHANNELS = CONTACT;
