export interface HeroImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface HeroSlideCta {
  label: string;
  href: string;
}

export interface HeroSlideTelemetry {
  badge: string;
  subtitle: string;
  items: Array<{ label: string; value: string }>;
  routesOrHighlight?: string[];
}

export interface HeroSlide {
  id: string;
  overline: string;
  accentWord?: string;
  restOfTitle?: string;
  title: string;
  standfirst: string;
  tag: string;
  image: HeroImage;
  primaryCta: HeroSlideCta;
  secondaryCta: HeroSlideCta;
  telemetry?: HeroSlideTelemetry;
  caption?: string;
}

export interface ProofPoint {
  /** Two-digit code, rendered as a label-caps overline. */
  code: string;
  title: string;
  detail: string;
}

export interface PillarItem {
  code: string;
  title: string;
  detail: string;
  image?: {
    src: string;
    alt: string;
  };
}

export interface OverviewContent {
  overline: string;
  title: string;
  standfirst: string;
  positioning: string;
  pillars: PillarItem[];
}
