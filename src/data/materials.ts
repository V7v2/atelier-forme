export interface MaterialEntry {
  index: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  alt: string;
}

export const MATERIALS: MaterialEntry[] = [
  {
    index: "01",
    title: "Deccan Basalt & Granite",
    subtitle: "Thermal mass · Permanence · Matte depth",
    description:
      "Drawn from Hyderabad's geological bedrock, honed dark stone anchors plinths, shaded courts, and thresholds — absorbing heat quietly while deepening in tone during the monsoon.",
    image: "/images/materials/01-basalt.jpg",
    alt: "Macro texture of rough dark basalt stone surface",
  },
  {
    index: "02",
    title: "Hand-Troweled Lime Plaster",
    subtitle: "Breathable skin · Soft light · Living patina",
    description:
      "Mineral lime walls replace glossy synthetic paint with a quiet, tactile surface that diffuses harsh equatorial sun into calm gradients from morning through dusk.",
    image: "/images/materials/02-lime-plaster.jpg",
    alt: "Minimalist lime-washed architectural wall with crisp geometric sunlight and shadow",
  },
  {
    index: "03",
    title: "Smoked Burma Teak",
    subtitle: "Tactile warmth · Joinery · Acoustic calm",
    description:
      "Reserved for human contact — entry doors, louvered screens, curved cabinetry, and handrails — aged timber brings warmth against monolithic stone and concrete.",
    image: "/images/materials/03-smoked-teak.jpg",
    alt: "Close-up macro of rich dark smoked wood grain texture",
  },
  {
    index: "04",
    title: "Mineral Stone & Travertine",
    subtitle: "Porous texture · Carved weight · Neutral tone",
    description:
      "Raw mineral slabs and open-pore limestone lend quiet architectural rhythm to dining plinths, courtyard benches, and recessed wall niches without visual excess.",
    image: "/images/materials/04-travertine-stone.jpg",
    alt: "Close-up of raw porous beige mineral stone surface",
  },
];

export const DESIGN_PROCESS = [
  {
    numeral: "I.",
    title: "Listening & Site Reading",
    copy: "Studying sun path, prevailing wind, terrain slope, and daily household ritual before drawing a single wall.",
  },
  {
    numeral: "II.",
    title: "Spatial & Light Choreography",
    copy: "Carving proportion, threshold compression, and shaded courtyard apertures that let climate shape the plan.",
  },
  {
    numeral: "III.",
    title: "Material Resolution",
    copy: "Pairing a disciplined palette of natural stone, lime, timber, and bronze so every junction ages with dignity.",
  },
];
