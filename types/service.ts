import type { SERVICES } from "@/lib/constants";

export type ServiceRef = (typeof SERVICES)[number]["ref"];
export type ServiceSlug = (typeof SERVICES)[number]["slug"];
export type ServiceName = (typeof SERVICES)[number]["name"];

/** One stage of a handling sequence. Three to five per service. */
export interface ServiceStage {
  /** Two-digit stage code, "01" upward, rendered as a label-caps overline. */
  code: string;
  title: string;
  detail: string;
}

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceSeo {
  /** Under 60 characters, in the form `Primary Term | Aeronex`. */
  title: string;
  /** 140–155 characters, contains the primary term once, names Lagos or MMIA. */
  description: string;
  /** The one cluster this page owns. Never repeated on another page. */
  primary: string;
  supporting: string[];
}

export interface Service {
  ref: ServiceRef;
  slug: ServiceSlug;
  name: ServiceName;
  category?: "core" | "specialized";
  /**
   * The page heading, when it must differ from the service name. Section 13 requires the
   * primary term in the h1, and "Aviation Support Services" does not contain AOG. Falls back
   * to `name` when unset.
   */
  h1?: string;
  /** One sentence. Used on the services grid and as the card summary. */
  summary: string;
  /** The opening paragraph of the service page. */
  intro: string;
  image?: {
    src: string;
    alt: string;
  };
  scope: string[];
  sequence: ServiceStage[];
  faq?: ServiceFaq[];
  seo: ServiceSeo;
}
