import type { Service } from "@/types/service";

export const generalTrading: Service = {
  ref: "04",
  slug: "general-trading",
  name: "General Trading",
  category: "core",
  h1: "International marketing, wholesale distribution & general trading",
  summary:
    "Marketing, sales, import, export, wholesale, retail and distribution of permitted goods, merchandise and commodities.",
  image: {
    src: "/images/services/general-trading.jpg",
    alt: "Global maritime container port terminal with shipping vessels, cargo cranes, and freight distribution",
  },
  intro:
    "Aeronex operates as a licensed principal across domestic and cross-border commercial trading. By uniting international commodity sourcing, wholesale supply, and dedicated import/export clearance under one corporate roof, we remove the counterparty friction of managing multiple intermediaries across global trade lanes.",
  scope: [
    "Marketing, sales, import, and export of permitted goods and commercial merchandise",
    "Wholesale, retail, and regional distribution of industrial materials and commodities",
    "Direct supply against commercial purchase orders with end-to-end freight integration",
    "Letters of Credit (LC), trade finance documentation, and bill of collection processing",
    "Statutory import licensing, customs clearance, and Form M / PAAR filing support",
    "Structured warehousing, nationwide transport, and regional distribution across Nigeria",
    "Compliance verification and quality certification for permitted commercial imports",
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
