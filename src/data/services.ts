export interface ServiceEntry {
  index: string;
  title: string;
  summary: string;
  deliverables: string[];
}

export const SERVICES: ServiceEntry[] = [
  {
    index: "01",
    title: "Residential Architecture",
    summary:
      "Site-responsive private residences, contemporary villas, and courtyard homes designed for climate, privacy, and longevity.",
    deliverables: [
      "Concept massing & orientation studies",
      "Full architectural design development",
      "Detail drawings for stone, timber & glazing junctions",
      "Periodic site review for design intent",
    ],
  },
  {
    index: "02",
    title: "Interior Architecture",
    summary:
      "Cohesive indoor environments treated as a direct continuation of the architectural shell — calm, tactile, and unhurried.",
    deliverables: [
      "Spatial planning & threshold sequencing",
      "Bespoke millwork, doors & fluted stone detailing",
      "Natural & architectural lighting choreography",
      "Kitchen, bath & serene sanctuary specifications",
    ],
  },
  {
    index: "03",
    title: "Material & Art Direction",
    summary:
      "Disciplined palettes rooted in authentic regional and international craft — stone, mineral plaster, smoked wood, and bronze.",
    deliverables: [
      "Physical sample boards & finish schedules",
      "Custom hardware & luminaire curation",
      "Quiet furniture & unbleached textile direction",
      "Acoustic & surface aging guidance",
    ],
  },
  {
    index: "04",
    title: "Conceptual & Feasibility Studies",
    summary:
      "Early-stage spatial visions exploring plot potential, solar geometry, and architectural identity prior to full commission.",
    deliverables: [
      "Preliminary massing & courtyard diagrams",
      "Solar, shade & monsoon response analysis",
      "Material & spatial mood monographs",
      "Phased program & area frameworks",
    ],
  },
];
