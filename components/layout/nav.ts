
export interface NavChild {
  href: string;
  label: string;
  /** One short line under the label in the dropdown. */
  hint?: string;
}

export interface NavItem {
  href: string;
  label: string;
  children?: NavChild[];
}

/**
 * The primary navigation. Privacy and Terms live in the footer only.
 *
 * The Services children are derived from `SERVICES` rather than from `content/services`: the
 * header is a client component, and importing the content module would pull six full service
 * records — scope lists, sequences, FAQs — into the client bundle to render six link labels.
 */
export const NAV_LINKS: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];
