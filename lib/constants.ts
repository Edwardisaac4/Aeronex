// Normative company facts. Appendix B of AGENTS.md is the source; verify against the
// client's letterhead before launch and do not alter on your own initiative.
//
// The letterhead lists a personal Gmail address. It is not written down here and must not
// ship. `email` stays a TK until a corporate domain address exists.

export const COMPANY = {
  legalName: "Aeronex Integrated Service Ltd",
  rc: "RC 9789810",
  tagline: "Endless Possibilities | Safety & Precision",
  positioning: "Integrated Solutions. Delivering Excellence Across Borders.",
  phone: "+234 808 452 7523",
  airport: { iata: "LOS", name: "Murtala Muhammed International Airport" },
  offices: {
    headquarters:
      "EAN Jet Hangar, Beside Caverton Helicopter, FAAN Transit Camp Road, MMIA, Ikeja, Lagos State, Nigeria",
    branch: "3, Emmanuel A. Ajiboye Close, Baruwa Ipaja, Lagos State, Nigeria",
  },
} as const;

export const SERVICES = [
  { ref: "01", slug: "cargo-logistics", name: "Cargo Logistics & Freight" },
  { ref: "02", slug: "aviation-support", name: "Aviation Support Services" },
  { ref: "03", slug: "airline-agency", name: "Foreign Airline Agency" },
  { ref: "04", slug: "procurement", name: "Strategic Procurement" },
  { ref: "05", slug: "contracting", name: "Contracting Services" },
  { ref: "06", slug: "general-trading", name: "General Trading" },
] as const;

// Derived only. Nothing below introduces a fact that is not already above.

const phoneDigits = COMPANY.phone.replace(/\D/g, "");

export const CONTACT = {
  telHref: `tel:+${phoneDigits}`,
  whatsappHref: `https://wa.me/${phoneDigits}`,
  email: "info@aeronex.com.ng",
} as const;

// Geo coordinates for the LocalBusiness JSON-LD.
export const OFFICE_GEO = {
  headquarters: { latitude: "6.5772", longitude: "3.3211" },
  branch: { latitude: "6.6025", longitude: "3.2680" },
} as const;
