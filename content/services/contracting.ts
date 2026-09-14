import type { Service } from "@/types/service";

export const contracting: Service = {
  ref: "05",
  slug: "contracting",
  name: "Contracting Services",
  h1: "Aviation contracting in Nigeria, on live sites",
  summary:
    "Facility, airside, and engineering project execution delivered by qualified site teams.",
  image: {
    src: "/images/services/contracting.jpg",
    alt: "Engineering project managers reviewing blueprints inside aircraft hangar facility",
  },
  intro:
    "Aeronex takes contracting work where the site conditions are the difficulty — an operational airport, a live facility, a restricted area with its own access regime. Scope, programme and cost are agreed in writing before mobilisation, and a named site contact stays with the job to close. Work is executed by our own team and by subcontractors we have used before, never by whoever is available on the day.",
  scope: [
    "Facility maintenance and refurbishment on aviation and industrial sites",
    "Fit-out of offices, stores and operational buildings",
    "Civil, structural, and architectural construction works",
    "Mechanical and electrical (M&E) installations and engineering works",
    "Airside and restricted zone project execution under FAAN safety protocols",
    "Rigorous health, safety, and environment (HSE) management standards",
    "Project scheduling, milestone tracking, and transparent progress reporting",
    "Turnkey delivery of commercial and industrial infrastructure projects",
  ],
  sequence: [
    {
      code: "01",
      title: "Site survey",
      detail:
        "We visit, measure and record the site conditions, the access regime and the constraints that will govern the programme.",
    },
    {
      code: "02",
      title: "Scope and programme",
      detail:
        "You get a written scope, a bill of quantities and a dated programme. Anything excluded is stated as excluded rather than assumed.",
    },
    {
      code: "03",
      title: "Mobilise and execute",
      detail:
        "The team, permits and materials are mobilised to the agreed date, and progress is reported against the programme on a fixed cycle.",
    },
    {
      code: "04",
      title: "Handover",
      detail:
        "The works are inspected against the scope, defects are cleared, and the site is handed back with the as-built records and certificates.",
    },
  ],
  seo: {
    title: "Aviation Contracting Nigeria | Aeronex",
    description:
      "Aviation contracting Nigeria: facility and fit-out works on live airport and industrial sites in Lagos, against a fixed scope and programme. Get a survey.",
    primary: "aviation contracting Nigeria",
    supporting: ["facility contracting Lagos"],
  },
};
