import type { Service } from "@/types/service";

export const generalTrading: Service = {
  ref: "06",
  slug: "general-trading",
  name: "General Trading",
  h1: "A general trading company in Nigeria, with the freight in-house",
  summary:
    "Import and export merchandise trading backed by in-house international freight chains.",
  image: {
    src: "/images/services/general-trading.jpg",
    alt: "Multimodal logistics hub with cargo planes, shipping containers, and transport fleet",
  },
  intro:
    "Aeronex trades goods into and out of Nigeria as principal. The commercial side is straightforward — buy, ship, clear, sell — and the difficulty sits in the movement, which is the part of the chain we already run. Buyers deal with one counterparty for the goods and the delivery rather than reconciling a supplier against a forwarder.",
  scope: [
    "Import and export of general merchandise and industrial products as principal",
    "Industrial machinery, commercial commodities, and technical equipment",
    "Supply against a firm purchase order, with the freight leg handled in-house",
    "Letter of credit, documentary collection, and international trade finance documentation",
    "Import and export statutory licensing and clearing paperwork",
    "Specialized documentation and regulatory compliance for controlled commodities",
    "Direct delivery into Lagos and distribution nationwide across Nigeria",
  ],
  sequence: [
    {
      code: "01",
      title: "Enquiry",
      detail:
        "You state the goods, the quantity and the delivery point. We confirm whether we can supply and what the lead time depends on.",
    },
    {
      code: "02",
      title: "Offer",
      detail:
        "We issue a firm offer with the price, the incoterm and the delivery date, and state what the offer is valid against.",
    },
    {
      code: "03",
      title: "Shipment",
      detail:
        "On acceptance the goods are bought, shipped and cleared through our own freight chain, with the shipping documents released as agreed.",
    },
    {
      code: "04",
      title: "Delivery",
      detail:
        "Goods are delivered to the agreed point against the offer, with the commercial and clearance documents handed over complete.",
    },
  ],
  seo: {
    title: "General Trading Company Nigeria | Aeronex",
    description:
      "A general trading company Nigeria buyers can hold to one contract: goods, freight and clearance into Lagos from a single counterparty. Send an enquiry.",
    primary: "general trading company Nigeria",
    supporting: ["import export company Lagos"],
  },
};
