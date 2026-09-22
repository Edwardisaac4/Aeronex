import type { Service } from "@/types/service";

export const agriculture: Service = {
  ref: "07",
  slug: "agriculture",
  name: "Agriculture & Agro-Allied",
  category: "specialized",
  h1: "Commercial agriculture, processing & agro-allied distribution",
  summary:
    "Farming, cultivation, production, processing, packaging, storage, distribution and marketing of agricultural produce and materials, including value-added processing activities.",
  image: {
    src: "/images/services/agriculture.jpg",
    alt: "Commercial agriculture and agro-allied processing facility with harvesting machinery, grain storage silos, and distribution center",
  },
  intro:
    "Aeronex coordinates commercial agriculture and value-added agro-allied solutions that connect mechanized farming, post-harvest processing, secure storage, and structured distribution. We eliminate post-harvest losses and supply chain bottlenecks by integrating modern agricultural production with cold-chain warehousing, standard packaging, and multimodal logistics across Nigeria and international export markets.",
  scope: [
    "Commercial farming, cultivation, and mechanized agricultural production",
    "Post-harvest processing, sorting, cleaning, and value-added food processing",
    "Modern packaging, hermetic sealing, and bulk commodity bagging",
    "Silo storage, climate-controlled warehousing, and inventory preservation",
    "Multimodal distribution, domestic haulage, and regional agricultural marketing",
    "Export commodity grading, phytosanitary certification, and customs clearance",
    "Agro-allied inputs, equipment sourcing, and farm mechanization support",
    "Traceable farm-to-market supply chain coordination with single-point management",
  ],
  sequence: [
    {
      code: "01",
      title: "Crop & commodity planning",
      detail:
        "We identify produce requirements, harvest cycles, quality grading standards, and market destination parameters.",
    },
    {
      code: "02",
      title: "Harvest & processing",
      detail:
        "Produce is harvested, transferred to processing centers, cleaned, sorted, and prepared under strict quality standards.",
    },
    {
      code: "03",
      title: "Packaging & storage",
      detail:
        "Commodities are packaged to commercial or export grade and held in specialized storage to preserve nutritional value and shelf life.",
    },
    {
      code: "04",
      title: "Distribution & marketing",
      detail:
        "Consignments are transported via dedicated freight to wholesale buyers, processors, or export departure terminals with complete certification.",
    },
  ],
  seo: {
    title: "Agriculture & Agro-Allied Services Nigeria | Agribusiness | Aeronex",
    description:
      "Commercial agriculture and agro-allied services in Nigeria: farming, value-added processing, modern storage, packaging, and export distribution.",
    primary: "agriculture agro allied Nigeria, agro processing Lagos",
    supporting: [
      "commercial farming Nigeria",
      "agricultural commodity export Lagos",
      "grain storage and packaging Nigeria",
    ],
  },
};
