import type { Service } from "@/types/service";

export const aviationSupport: Service = {
  ref: "02",
  slug: "aviation-support",
  name: "Aviation Support Services",
  h1: "AOG support in Nigeria, from a hangar at MMIA",
  summary:
    "Critical AOG parts expedited and delivered airside directly to aircraft at Lagos MMIA.",
  image: {
    src: "/images/services/aviation-support.jpg",
    alt: "Aircraft maintenance technicians servicing jet engine in hangar at MMIA",
  },
  intro:
    "An aircraft on ground is a clock, not a shipment. Aeronex works AOG movements from a hangar on the FAAN Transit Camp Road at MMIA, which puts the part and the aircraft on the same side of the fence. We locate the component, book the fastest lawful routing, carry the paperwork through, and deliver to the maintenance team rather than to a warehouse across the city.",
  scope: [
    "AOG parts expediting into and out of Lagos",
    "Aircraft spares and rotable logistics, including core returns",
    "Hand-carry and dedicated on-board courier movements across international lanes",
    "Airside ramp delivery directly to maintenance hangars at MMIA",
    "Ground support coordination with licensed handling agents at MMIA",
    "Specialized tooling and loan pool equipment movements",
    "Dangerous goods handling for aviation parts and battery systems",
    "Dedicated 24/7 flight operations desk and urgent dispatch team",
  ],
  sequence: [
    {
      code: "01",
      title: "Call and scope",
      detail:
        "You give the part number, the aircraft, the location and the deadline. We confirm within the same call what routing is achievable and what it depends on.",
    },
    {
      code: "02",
      title: "Locate and secure",
      detail:
        "The component is sourced or collected from your nominated supplier or store, and the release certificate is checked before it is packed.",
    },
    {
      code: "03",
      title: "Move",
      detail:
        "The part is booked on the earliest viable service, hand-carried where that is faster, and tracked against the deadline you set rather than against a standard transit time.",
    },
    {
      code: "04",
      title: "Deliver to the aircraft",
      detail:
        "Delivery is made to the maintenance team at the aircraft, with the signed proof of delivery and the release documents returned the same day.",
    },
  ],
  seo: {
    title: "AOG Support Nigeria | Aviation Support | Aeronex",
    description:
      "AOG support Nigeria from a hangar at MMIA, Lagos. Aircraft on ground parts located, flown and delivered to the aircraft, not to a warehouse. Call us.",
    primary: "AOG support Nigeria, aircraft on ground Lagos",
    supporting: [
      "AOG parts delivery Nigeria",
      "aviation ground support MMIA",
      "aircraft spares logistics Nigeria",
    ],
  },
};
