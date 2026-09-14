import type { Service } from "@/types/service";

export const cargoLogistics: Service = {
  ref: "01",
  slug: "cargo-logistics",
  name: "Cargo Logistics & Freight",
  h1: "Air freight from Lagos, consolidated and cleared",
  summary:
    "Consolidated export and import air freight moved through MMIA under single-point coordination.",
  image: {
    src: "/images/services/cargo-logistics.jpg",
    alt: "Commercial Boeing cargo freighter loading containerized pallets at Murtala Muhammed Airport",
  },
  intro:
    "Aeronex books, builds and moves air freight through Murtala Muhammed International Airport. Shipments are rated against live carrier capacity, consolidated where the lane allows it, documented once, and handed to the airline as a complete file. A single coordinator owns the shipment from booking to release, so the answer to where is my cargo does not depend on which office you reach.",
  scope: [
    "Export air freight from Lagos to Europe, North America, Middle East, and regional African hubs",
    "Import handling, customs verification, and immediate airside release at MMIA",
    "Cargo consolidation and deconsolidation under single-point coordination",
    "Air waybill preparation, commercial documentation, and carrier lodgement",
    "Customs clearing, tariff classification, and statutory documentation filing",
    "Perishable, pharmaceutical, and temperature-controlled cargo handling",
    "Dangerous goods (DGR) packaging, labeling, and compliance acceptance",
    "Bonded warehousing and secure airside staging at Lagos airport",
    "Dedicated road transport between the airport and consignee facilities across Nigeria",
  ],
  sequence: [
    {
      code: "01",
      title: "Booking and rating",
      detail:
        "You send the commodity, weight, dimensions and lane. We quote against available carrier capacity out of Lagos and confirm the routing before anything moves.",
    },
    {
      code: "02",
      title: "Acceptance and documentation",
      detail:
        "Cargo is received, weighed and checked against the packing list. The air waybill and supporting documents are prepared and lodged with the carrier as one file.",
    },
    {
      code: "03",
      title: "Uplift",
      detail:
        "The shipment is tendered to the airline and flown. You get the master and house waybill numbers and a confirmation of the flight it left on.",
    },
    {
      code: "04",
      title: "Arrival and release",
      detail:
        "At destination the shipment is broken down, cleared and released to the consignee, with the release documents returned to you.",
    },
  ],
  seo: {
    title: "Air Freight Lagos | Cargo Logistics | Aeronex",
    description:
      "Air freight Lagos, handled from a hangar at MMIA. Export and import consolidation, documentation and release under one coordinator. Ask for a rate.",
    primary: "air freight Lagos, cargo consolidation Nigeria",
    supporting: [
      "export air cargo Lagos",
      "import clearing Lagos",
      "perishable cargo Nigeria",
    ],
  },
};
