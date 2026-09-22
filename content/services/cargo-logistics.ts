import type { Service } from "@/types/service";

export const cargoLogistics: Service = {
  ref: "01",
  slug: "cargo-logistics",
  name: "Logistics & Supply Chain",
  category: "core",
  h1: "Logistics & supply chain management across Nigeria and global lanes",
  summary:
    "End-to-end coordination covering cargo management, warehousing, general haulage, last-mile delivery and transportation logistics.",
  image: {
    src: "/images/services/cargo-logistics.jpg",
    alt: "Modern logistics distribution center with freight haulage fleet, automated warehousing, and cargo handling",
  },
  intro:
    "Aeronex delivers end-to-end supply chain coordination that bridges air, sea, road, and warehousing into a synchronized operational pipeline. Rather than juggling disconnected freight forwarders, truckers, and warehouse operators, our clients operate through single-point accountability — with real-time milestone tracking, unified documentation, and direct custody control from origin to final destination.",
  scope: [
    "End-to-end supply chain planning, freight consolidation, and multimodal routing",
    "Comprehensive cargo management across air freight, ocean containers, and road freight",
    "Secure warehousing, inventory staging, and bonded storage facilities",
    "Nationwide general haulage, dedicated truckload, and regional distribution",
    "Last-mile delivery and localized transport logistics across Nigeria",
    "Air waybill, bill of lading, and unified shipping documentation filing",
    "Customs verification, tariff clearance, and regulatory compliance administration",
    "Temperature-sensitive, high-value, and specialized cargo handling protocols",
    "Single named coordinator managing the consignment from booking through to final release",
  ],
  sequence: [
    {
      code: "01",
      title: "Planning & routing",
      detail:
        "You provide commodity specifications, volume, origin, destination, and transit requirements. We evaluate multimodal freight lanes, warehousing, and haulage capacity to confirm an optimal end-to-end plan.",
    },
    {
      code: "02",
      title: "Acceptance & documentation",
      detail:
        "Cargo is received, verified against packing lists, and staged in secure warehousing. Shipping manifests, waybills, bills of lading, and statutory customs filings are prepared as a single file.",
    },
    {
      code: "03",
      title: "Transit & dispatch",
      detail:
        "The consignment is dispatched across air, ocean, or dedicated road haulage. Milestone tracking and real-time transit updates are reported to you under single-point coordination.",
    },
    {
      code: "04",
      title: "Arrival, clearance & delivery",
      detail:
        "At destination, goods are cleared through customs, deconsolidated where required, and delivered to final warehouse or consignee facilities with signed proof of delivery.",
    },
  ],
  seo: {
    title: "Logistics & Supply Chain Nigeria | Freight & Haulage | Aeronex",
    description:
      "End-to-end logistics and supply chain management across Nigeria: multimodal air and ocean freight, warehousing, general haulage, and last-mile delivery.",
    primary: "logistics supply chain management Nigeria",
    supporting: [
      "freight haulage Lagos",
      "cargo warehousing Nigeria",
      "multimodal logistics Nigeria",
    ],
  },
};
