import type { Service } from "@/types/service";

export const procurement: Service = {
  ref: "02",
  slug: "procurement",
  name: "Strategic Procurement",
  category: "core",
  h1: "Strategic procurement & technical equipment sourcing in Nigeria",
  summary:
    "Sourcing, purchasing and supply of industrial, commercial and technical equipment, goods, materials and related requirements.",
  image: {
    src: "/images/services/procurement.jpg",
    alt: "Industrial procurement warehouse quality inspection of precision machinery and technical goods",
  },
  intro:
    "Procurement in complex markets fails at the border or through unverified supplier claims, not at the purchase order. Aeronex sources directly against technical specifications and quotes on a true landed-cost basis — covering supplier cost, international freight, duty, and customs clearance in a single transparent figure. Because we control the end-to-end logistics chain in-house, the delivery timeline on our quote is a commitment we control rather than an estimate we pass along.",
  scope: [
    "Sourcing, purchasing, and supply of industrial, commercial, and technical equipment",
    "Direct procurement of OEM machinery, replacement components, and raw materials",
    "Comprehensive supplier qualification, vetting, and global price benchmarking",
    "Transparent landed-cost quotation including international shipping, customs duty, and clearance",
    "Purchase order administration, milestone tracking, and active supplier expediting",
    "Pre-shipment technical inspection, conformity verification, and quality documentation",
    "Statutory import compliance and customs clearance documentation",
    "Consolidated delivery directly to client project sites and manufacturing facilities",
  ],
  sequence: [
    {
      code: "01",
      title: "Specification",
      detail:
        "You give the part number, standard or scope of supply. We confirm what is required to buy it correctly and flag anything the specification leaves open.",
    },
    {
      code: "02",
      title: "Source and quote",
      detail:
        "We identify suppliers, compare price and lead time, and return a landed-cost quotation with the freight and clearance already in it.",
    },
    {
      code: "03",
      title: "Order and expedite",
      detail:
        "On approval the order is placed and the supplier is held to the agreed ship date, with the position reported to you rather than on request.",
    },
    {
      code: "04",
      title: "Deliver",
      detail:
        "Goods are shipped, cleared and delivered against the documentation the order was raised on, and the file is closed with the certificates attached.",
    },
  ],
  seo: {
    title: "Strategic Procurement Nigeria | Industrial Sourcing | Aeronex",
    description:
      "Strategic procurement in Nigeria: industrial, commercial, and technical equipment sourced and quoted landed with freight, duty, and clearance included.",
    primary: "strategic procurement Nigeria",
    supporting: ["industrial equipment sourcing Lagos", "technical procurement Nigeria"],
  },
};
