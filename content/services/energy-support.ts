import type { Service } from "@/types/service";

export const energySupport: Service = {
  ref: "06",
  slug: "energy-support",
  name: "Oil, Gas & Energy Support",
  category: "specialized",
  h1: "Oil, gas & energy sector support services in Nigeria",
  summary:
    "Non-regulated support services including procurement, logistics, equipment supply, maintenance support, manpower support and project support for energy and allied-sector requirements.",
  image: {
    src: "/images/services/energy-support.jpg",
    alt: "Industrial oil gas and energy support facility with pipelines, heavy machinery supply, and maintenance depot",
  },
  intro:
    "The energy, oil, and gas sector demands absolute operational discipline, uncompromising safety protocols, and dependable logistics execution. Aeronex provides specialized non-regulated support services — connecting industrial procurement, equipment staging, specialized logistics, maintenance support, and skilled manpower coordination for upstream, midstream, downstream, and allied energy facilities across Nigeria.",
  scope: [
    "Non-regulated industrial procurement and equipment supply for energy projects",
    "Specialized heavy equipment logistics, staging, and site transportation",
    "Preventive and turnaround maintenance support services for energy assets",
    "Technical manpower support, crew staging, and site personnel logistics",
    "Pipeline support equipment, valves, actuators, and industrial consumables sourcing",
    "Emergency spare parts expediting and critical downtime response logistics",
    "Health, Safety, Environment & Quality (HSEQ) compliance and site safety execution",
    "Dedicated project management and operational consulting for energy field assignments",
  ],
  sequence: [
    {
      code: "01",
      title: "Requirement & technical scope",
      detail:
        "You define the operational requirement, equipment specifications, maintenance scope, or manpower deployment timeline.",
    },
    {
      code: "02",
      title: "Sourcing & logistics plan",
      detail:
        "We verify equipment availability, confirm HSE compliance parameters, and prepare a synchronized procurement and mobilization schedule.",
    },
    {
      code: "03",
      title: "Mobilisation & site execution",
      detail:
        "Supplies, equipment, and qualified personnel mobilize to the designated field, terminal, or facility under strict safety protocols.",
    },
    {
      code: "04",
      title: "Sign-off & reporting",
      detail:
        "Execution is verified against milestones, quality inspection certificates are issued, and complete documentation is closed out.",
    },
  ],
  seo: {
    title: "Oil Gas Energy Support Nigeria | Equipment & Logistics | Aeronex",
    description:
      "Non-regulated oil, gas, and energy support services in Nigeria: equipment procurement, specialized energy logistics, maintenance support, and manpower coordination.",
    primary: "oil gas energy support Nigeria, energy equipment supply Lagos",
    supporting: [
      "energy sector logistics Nigeria",
      "industrial equipment oil gas Nigeria",
      "energy maintenance support Lagos",
    ],
  },
};
