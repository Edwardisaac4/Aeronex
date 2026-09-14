import type { Service } from "@/types/service";

// Section 11 of AGENTS.md governs this file. Aeronex is mid-application with the NCAA for
// registration as an agent of a foreign airline. Every sentence here describes the service as
// offered. Nothing states, implies, or can be read as claiming the registration is granted.

export const airlineAgency: Service = {
  ref: "03",
  slug: "airline-agency",
  name: "Foreign Airline Agency",
  h1: "GSSA representation in Nigeria for foreign carriers",
  summary:
    "GSSA sales representation and capacity management for international carriers in Nigeria.",
  image: {
    src: "/images/services/airline-agency.jpg",
    alt: "Aviation station manager and operations coordinator managing airline capacity",
  },
  intro:
    "A foreign carrier selling cargo capacity into Nigeria needs a local party to hold the market, file the paperwork and answer to the regulator. Aeronex offers that representation as a general sales and service agent — the role the industry calls GSSA and the Nigerian Civil Aviation Authority licenses as an agent of a foreign airline. Our application for that registration is with the NCAA and is in progress; we describe the service here so carriers can plan against it, and we will publish the registration on the compliance page when it is granted.",
  scope: [
    "Cargo sales and market representation in Nigeria and West Africa",
    "Space control, capacity management and load planning against your allotment",
    "Air waybill stock control and issuance on your behalf",
    "Reservations, booking desk and customer service in local time",
    "Sales call cycle across Lagos freight forwarders and consolidators",
    "Revenue accounting, bank settlement plan (BSP), and scheduled remittance reporting",
    "Regulatory filing and liaison with the NCAA on your behalf",
    "Interline agreements and road feeder service (RFS) coordination",
    "Tailored airline representation solutions for scheduled and non-scheduled carriers",
  ],
  sequence: [
    {
      code: "01",
      title: "Market brief",
      detail:
        "We set out what your capacity is worth on the Lagos lane, which commodities move on it, and which forwarders control the volume.",
    },
    {
      code: "02",
      title: "Appointment and filing",
      detail:
        "The agency agreement is executed and the regulatory filings that attach to representing a foreign carrier in Nigeria are prepared and lodged.",
    },
    {
      code: "03",
      title: "Launch",
      detail:
        "Waybill stock, rates and booking channels are set up, and the sales cycle begins against a target you agree in advance.",
    },
    {
      code: "04",
      title: "Operate and report",
      detail:
        "Bookings, uplift, revenue and outstanding remittance are reported to you on an agreed cycle, with the regulatory position stated on every report.",
    },
  ],
  seo: {
    title: "GSSA Nigeria | Foreign Airline Agency | Aeronex",
    description:
      "GSSA Nigeria representation for foreign carriers: cargo sales, space control and waybill issuance from Lagos. NCAA agent registration in progress.",
    primary: "GSSA Nigeria, general sales agent Nigeria",
    supporting: [
      "cargo GSA West Africa",
      "foreign airline representation Nigeria",
      "airline cargo agent Lagos",
    ],
  },
};
