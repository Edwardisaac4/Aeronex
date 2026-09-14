import type { HeroSlide, ProofPoint, OverviewContent } from "@/types/home";

export const HERO = {
  overline: "Endless Possibilities · Safety & Precision",
  title: "Integrated solutions. Delivering excellence across borders.",
  standfirst:
    "A Nigerian integrated services company coordinating essential business support across logistics, procurement, contracting, trading, aviation and travel-related operations.",
} as const;

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "logistics",
    tag: "Logistics & Supply Chain",
    overline: "Endless Possibilities · Safety & Precision",
    accentWord: "Integrated",
    restOfTitle: "solutions. Delivering excellence across borders.",
    title: "Integrated solutions. Delivering excellence across borders.",
    standfirst:
      "A Nigerian integrated services company coordinating essential business support across end-to-end logistics, cargo management, warehousing, general haulage, last-mile delivery, and transportation logistics.",
    caption:
      "End-to-end supply chain coordination covering cargo management, warehousing, general haulage, last-mile delivery and transportation logistics.",
    image: {
      src: "/images/hero-cargo-freighter.jpg",
      alt: "Commercial Boeing cargo freighter loading containerized pallets at Murtala Muhammed Airport",
      width: 1920,
      height: 1080,
    },
    primaryCta: {
      label: "Explore Logistics",
      href: "/services/cargo-logistics",
    },
    secondaryCta: {
      label: "Contact Us",
      href: "/contact",
    },
    telemetry: {
      badge: "MMIA Operations Base",
      subtitle: "LOS / DNMM",
      items: [
        { label: "Airside Perimeter", value: "FAAN Transit Camp Rd, MMIA" },
        { label: "Execution Standard", value: "Safety & Precision" },
        { label: "Compliance Status", value: "RC 9789810 · Active" },
      ],
      routesOrHighlight: ["LOGISTICS & SUPPLY CHAIN", "STRATEGIC PROCUREMENT", "CONTRACTING & PROJECTS"],
    },
  },
  {
    id: "aviation",
    tag: "Aviation & Travel Support",
    overline: "Aviation & Travel Support · MMIA Lagos",
    accentWord: "Operational",
    restOfTitle: "discipline with safety, precision and timing.",
    title: "Operational discipline with safety, precision and timing.",
    standfirst:
      "Aviation-minded operational support run directly from our base at MMIA. Coordinated air transportation logistics, rapid AOG expediting, flight reservations, and corporate travel planning.",
    caption:
      "Disciplined planning, responsive execution and clear communication to move people, goods, equipment and projects with greater control.",
    image: {
      src: "/images/hero-aog-dispatch.jpg",
      alt: "Aviation engineers conducting rapid AOG aircraft engine inspection on the MMIA tarmac",
      width: 1920,
      height: 1080,
    },
    primaryCta: {
      label: "Aviation Operations",
      href: "/services/aviation-support",
    },
    secondaryCta: {
      label: "Contact Us",
      href: "/contact",
    },
    telemetry: {
      badge: "Flight Ops Desk",
      subtitle: "CRITICAL DISPATCH",
      items: [
        { label: "Handling Standard", value: "ISBAH Protocol Standard" },
        { label: "Operations Desk", value: "24/7 Operations Support" },
        { label: "Base Location", value: "EAN Jet Hangar, MMIA" },
      ],
      routesOrHighlight: ["AOG EXPEDITING", "FLIGHT PLANNING", "TRAVEL COORDINATION"],
    },
  },
  {
    id: "procurement",
    tag: "Strategic Procurement",
    overline: "Procurement & Contracting · RC 9789810",
    accentWord: "Disciplined",
    restOfTitle: "planning, responsive execution and control.",
    title: "Disciplined planning, responsive execution and control.",
    standfirst:
      "Sourcing, purchasing, and supply of industrial, commercial, and technical equipment. Managing complex multi-stage assignments with transparent communication and accountable conduct.",
    caption:
      "From single requirements to multi-stage logistics and procurement assignments, we coordinate the right resources and deliver with accountability.",
    image: {
      src: "/images/hero-hangar-interior.jpg",
      alt: "Aircraft maintenance hangar facility at Lagos MMIA with corporate aircraft",
      width: 1920,
      height: 1080,
    },
    primaryCta: {
      label: "Procurement Solutions",
      href: "/services/procurement",
    },
    secondaryCta: {
      label: "Contact Us",
      href: "/contact",
    },
    telemetry: {
      badge: "Integrated Services",
      subtitle: "VERIFIED FILINGS",
      items: [
        { label: "Entity Status", value: "Active Private Limited" },
        { label: "Service Focus", value: "Industrial & Technical" },
        { label: "Corporate Office", value: "Baruwa Ipaja, Lagos" },
      ],
      routesOrHighlight: ["EQUIPMENT SOURCING", "PROJECT MANAGEMENT", "GENERAL TRADING"],
    },
  },
];

export const PROOF_POINTS: ProofPoint[] = [
  {
    code: "01",
    title: "Inside the perimeter",
    detail:
      "The headquarters is a hangar on the FAAN Transit Camp Road at MMIA. Cargo and aircraft are on the same side of the fence as the people handling them.",
  },
  {
    code: "02",
    title: "One coordinator",
    detail:
      "A single named contact owns the shipment from booking through to release, so the answer to where is my cargo does not depend on which office you reach.",
  },
  {
    code: "03",
    title: "Documented once",
    detail:
      "The air waybill and the commercial documents are prepared and lodged as one file. Paperwork is where air freight into Nigeria usually stalls.",
  },
  {
    code: "04",
    title: "Filed, not implied",
    detail:
      "Every registration is published on the compliance page with its authority and its status, including the ones still in application.",
  },
];

export const OVERVIEW: OverviewContent = {
  overline: "About Aeronex · Integrated Delivery",
  title: "Disciplined planning, responsive execution and clear communication.",
  standfirst:
    "Aeronex is structured around integrated service delivery. Rather than treating logistics, procurement, travel support and project coordination as isolated tasks, we manage them as connected operational requirements.",
  
  positioning:
    "A premier integrated services provider specializing in end-to-end logistics, strategic procurement, contracting and general trading solutions.",
  pillars: [
    {
      code: "01",
      title: "Operational Discipline",
      detail:
        "Aviation-minded execution with rigorous timing, safety protocols, and complete documentation.",
      image: {
        src: "/images/pillars/operational-discipline.jpg",
        alt: "Aviation flight operations officer conducting pre-flight safety checklist by an aircraft on the MMIA tarmac",
      },
    },
    {
      code: "02",
      title: "Integrated Coverage",
      detail:
        "Single-point coordination across airside logistics, procurement, and field assignments.",
      image: {
        src: "/images/pillars/integrated-coverage.jpg",
        alt: "Connected airside operations covering cargo loading, ramp handling, and ground fleet coordination",
      },
    },
    {
      code: "03",
      title: "Technology Support",
      detail:
        "Digital dispatch and telemetry tools ensuring real-time tracking and control.",
      image: {
        src: "/images/pillars/technology-support.jpg",
        alt: "Modern digital flight dispatch operations room with radar tracking and telemetry displays",
      },
    },
    {
      code: "04",
      title: "Client Focus",
      detail:
        "Tailored operations aligned with airside constraints and client priorities.",
      image: {
        src: "/images/pillars/client-focus.jpg",
        alt: "Aeronex operations executive consulting with client next to an aircraft on the airport apron",
      },
    },
  ],
};

