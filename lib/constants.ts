// Normative company facts. Appendix B of AGENTS.md is the source; verify against the
// client's letterhead before launch and do not alter on your own initiative.
//
// The letterhead lists a personal Gmail address. It is not written down here and must not
// ship. `email` is the corporate address on aeronex.org, the domain verified for sending.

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
  {
    ref: "01",
    slug: "cargo-logistics",
    name: "Logistics & Supply Chain",
    category: "core",
    short:
      "End-to-end coordination covering cargo management, warehousing, general haulage, last-mile delivery and transportation logistics.",
  },
  {
    ref: "02",
    slug: "procurement",
    name: "Strategic Procurement",
    category: "core",
    short:
      "Sourcing, purchasing and supply of industrial, commercial and technical equipment, goods, materials and related requirements.",
  },
  {
    ref: "03",
    slug: "contracting",
    name: "Contracting & Projects",
    category: "core",
    short:
      "General contracting, project management, technical service support and operational consulting across commercial and corporate assignments.",
  },
  {
    ref: "04",
    slug: "general-trading",
    name: "General Trading",
    category: "core",
    short:
      "Marketing, sales, import, export, wholesale, retail and distribution of permitted goods, merchandise and commodities.",
  },
  {
    ref: "05",
    slug: "aviation-support",
    name: "Aviation & Travel Support",
    category: "specialized",
    short:
      "Flight reservation, routing and ticketing for domestic and international travel, including booking, rebooking, travel scheduling, group and corporate travel coordination, travel advisory and related air transportation logistics.",
  },
  {
    ref: "06",
    slug: "energy-support",
    name: "Oil, Gas & Energy Support",
    category: "specialized",
    short:
      "Non-regulated support services including procurement, logistics, equipment supply, maintenance support, manpower support and project support for energy and allied-sector requirements.",
  },
  {
    ref: "07",
    slug: "agriculture",
    name: "Agriculture & Agro-Allied",
    category: "specialized",
    short:
      "Farming, cultivation, production, processing, packaging, storage, distribution and marketing of agricultural produce and materials, including value-added processing activities.",
  },
] as const;

// Derived only. Nothing below introduces a fact that is not already above.

const phoneDigits = COMPANY.phone.replace(/\D/g, "");

export const CONTACT = {
  telHref: `tel:+${phoneDigits}`,
  whatsappHref: `https://wa.me/${phoneDigits}`,
  email: "admin@aeronex.org",
} as const;

// Geo coordinates for the LocalBusiness JSON-LD.
export const OFFICE_GEO = {
  headquarters: { latitude: "6.5772", longitude: "3.3211" },
  branch: { latitude: "6.6025", longitude: "3.2680" },
} as const;
