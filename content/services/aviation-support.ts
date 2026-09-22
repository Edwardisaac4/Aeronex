import type { Service } from "@/types/service";

export const aviationSupport: Service = {
  ref: "05",
  slug: "aviation-support",
  name: "Aviation & Travel Support",
  category: "specialized",
  h1: "Aviation, corporate travel & flight support operations in Nigeria",
  summary:
    "Flight reservation, routing and ticketing for domestic and international travel, including booking, rebooking, travel scheduling, group and corporate travel coordination, travel advisory and related air transportation logistics.",
  image: {
    src: "/images/services/aviation-support.jpg",
    alt: "Commercial passenger airliner at modern airport gate with corporate travel concierge desk and flight dispatch",
  },
  intro:
    "Aeronex provides specialized aviation and corporate travel coordination backed by operational presence at Murtala Muhammed International Airport (MMIA), Lagos. We manage end-to-end air travel logistics — from domestic and international flight reservations, group routing, and VIP itinerary coordination to rapid AOG (Aircraft on Ground) component expediting directly to airport hangars.",
  scope: [
    "Domestic and international flight reservation, routing, and ticket issuance",
    "Corporate travel scheduling, ticket rebooking, and itinerary modifications",
    "Group travel coordination, executive delegation logistics, and advisory services",
    "Critical AOG parts expediting, spares logistics, and airside ramp delivery at MMIA",
    "Coordination with airport ground handling agents and FAAN airside security protocols",
    "On-board courier (OBC) and urgent hand-carry dispatch for mission-critical shipments",
    "Dedicated 24/7 flight operations desk and corporate travel concierge support",
  ],
  sequence: [
    {
      code: "01",
      title: "Requirement & routing",
      detail:
        "You submit passenger schedules, corporate delegation requirements, or AOG component details. We confirm optimal flight options, schedules, and carrier allocations.",
    },
    {
      code: "02",
      title: "Booking & confirmation",
      detail:
        "Tickets are issued, itineraries are locked in, and supporting airport logistics or airside permits are arranged in advance.",
    },
    {
      code: "03",
      title: "Coordination & monitoring",
      detail:
        "Our operations desk monitors flight status, manages check-in / ramp handover, and responds dynamically to any schedule adjustments.",
    },
    {
      code: "04",
      title: "Execution & closeout",
      detail:
        "Travelers arrive seamlessly or cargo parts are received directly at the aircraft, with full documentation and reporting delivered promptly.",
    },
  ],
  seo: {
    title: "Aviation & Travel Support Nigeria | Flight Operations | Aeronex",
    description:
      "Aviation and corporate travel support in Lagos, Nigeria: flight reservations, corporate ticketing, travel advisory, and AOG parts logistics from MMIA.",
    primary: "aviation travel support Nigeria, flight ticketing Lagos",
    supporting: [
      "corporate travel management Nigeria",
      "AOG support Nigeria",
      "airline ticketing Lagos",
    ],
  },
};
