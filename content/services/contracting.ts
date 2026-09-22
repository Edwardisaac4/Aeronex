import type { Service } from "@/types/service";

export const contracting: Service = {
  ref: "03",
  slug: "contracting",
  name: "Contracting & Projects",
  category: "core",
  h1: "Commercial contracting, project management & engineering support",
  summary:
    "General contracting, project management, technical service support and operational consulting across commercial and corporate assignments.",
  image: {
    src: "/images/services/contracting.jpg",
    alt: "Senior project directors and civil engineers reviewing architectural blueprints on an active development site",
  },
  intro:
    "Aeronex manages general contracting and project execution where technical rigor, timeline discipline, and strict site coordination are non-negotiable. From corporate facility fit-outs and civil installations to technical service support and operational consulting, we deploy qualified engineering teams with defined responsibilities and clear delivery milestones.",
  scope: [
    "General contracting and project management across commercial and industrial developments",
    "Technical service support, engineering supervision, and contractor coordination",
    "Operational consulting, facility planning, and site logistical assessments",
    "Commercial fit-outs, structural refurbishments, and architectural execution",
    "Mechanical, electrical, and plumbing (MEP) installations and site utility engineering",
    "Comprehensive Health, Safety & Environment (HSE) management protocols",
    "Detailed bill of quantities (BOQ), milestone scheduling, and cost control",
    "Turnkey delivery with complete as-built documentation and formal commissioning",
  ],
  sequence: [
    {
      code: "01",
      title: "Site survey & brief",
      detail:
        "We assess site parameters, review technical drawings, evaluate access constraints, and establish project parameters.",
    },
    {
      code: "02",
      title: "Scope & programme",
      detail:
        "You receive a comprehensive bill of quantities, detailed project milestones, and a fixed execution schedule.",
    },
    {
      code: "03",
      title: "Mobilisation & execution",
      detail:
        "Engineering personnel, machinery, and materials mobilise on schedule, with progress tracked against agreed deliverables.",
    },
    {
      code: "04",
      title: "Inspection & handover",
      detail:
        "Works undergo rigorous quality inspection against specifications before formal client sign-off and as-built handover.",
    },
  ],
  seo: {
    title: "Contracting & Projects Nigeria | Aeronex",
    description:
      "General contracting, project management, and technical consulting across commercial and industrial assignments in Nigeria.",
    primary: "general contracting Nigeria, project management Lagos",
    supporting: ["commercial contracting Nigeria", "technical consulting Lagos"],
  },
};
