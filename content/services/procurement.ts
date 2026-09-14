import type { Service } from "@/types/service";

export const procurement: Service = {
  ref: "04",
  slug: "procurement",
  name: "Strategic Procurement",
  h1: "Aviation procurement in Nigeria, quoted landed",
  summary:
    "Specification-driven technical sourcing with landed freight and customs built into quotes.",
  image: {
    src: "/images/services/procurement.jpg",
    alt: "Industrial procurement warehouse quality inspection of precision aircraft parts",
  },
  intro:
    "Procurement fails in this market at the border, not at the purchase order. Aeronex sources against your specification and quotes landed, so the price you approve is the price that arrives — supplier cost, freight, duty and clearance in one figure. Because we move the cargo ourselves, the delivery date on the quote is a date we control rather than one we pass on.",
  scope: [
    "Sourcing to a written specification or part number",
    "Supplier identification, qualification and price comparison",
    "Landed-cost quotation covering freight, duty and clearance",
    "Purchase order administration and supplier expediting",
    "Pre-shipment inspection, certificate of conformity, and quality verification",
    "Documentation for regulated, industrial, and controlled goods",
    "Consolidated delivery into Lagos with the freight leg handled in-house",
    "Vetted international OEM and distributor supplier network",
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
    title: "Aviation Procurement Nigeria | Aeronex",
    description:
      "Aviation procurement Nigeria: sourced to specification and quoted landed into Lagos, with freight, duty and clearance in one figure. Send a specification.",
    primary: "aviation procurement Nigeria",
    supporting: ["strategic sourcing Lagos", "spare parts procurement Nigeria"],
  },
};
