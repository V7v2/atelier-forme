export interface ProjectGalleryItem {
  src: string;
  alt: string;
  caption: string;
  figure: string;
  aspect: "landscape" | "portrait" | "wide";
  filterClass?: string;
}

export interface ProjectMaterial {
  name: string;
  role: string;
  swatch: string;
}

export interface ConceptualProject {
  slug: string;
  index: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  status: "CONCEPTUAL STUDY";
  location: string;
  typology: string;
  approxArea: string;
  primaryPalette: string;
  thesis: string;
  pullQuote: string;
  contextNarrative: string;
  spatialNarrative: string;
  heroImage: string;
  heroAlt: string;
  heroFilterClass?: string;
  secondaryImage?: string;
  secondaryAlt?: string;
  layoutVariant: "horizontal-dominant" | "offset-portrait" | "dual-spread";
  gallery: ProjectGalleryItem[];
  materials: ProjectMaterial[];
}

export const PROJECTS: ConceptualProject[] = [
  {
    slug: "the-basalt-courtyard-house",
    index: "01",
    title: "The Basalt Courtyard House",
    shortTitle: "Basalt Courtyard",
    subtitle:
      "An inward-looking sanctuary shaped around shadow, thermal mass, and a single planted court.",
    status: "CONCEPTUAL STUDY",
    location: "Jubilee Hills Outcrop, Hyderabad",
    typology: "Private Courtyard Villa",
    approxArea: "6,400 sq ft",
    primaryPalette: "Basalt · Concrete · Teak",
    thesis:
      "Conceived for a sloped Deccan plot, this conceptual villa turns away from street glare to hold a quiet gravel-and-stone court cool through peak summer heat.",
    pullQuote:
      "In the heat of Hyderabad, true generosity is not a glass wall opening outward — it is a deep shadow held within.",
    contextNarrative:
      "Rather than placing a glazed box in the center of the site, the conceptual plan organizes private quarters along the perimeter to shelter a central breathing court. Honed basalt and cast concrete walls absorb daytime radiation slowly, releasing stillness after dusk while deep overhangs frame seasonal monsoon light.",
    spatialNarrative:
      "Entry unfolds as a compressed threshold from bright stone lane into a shaded timber passage before opening to the courtyard canopy. Circulation rings the planted center, allowing every living room to borrow cross-ventilation, filtered daylight, and the muted sound of rain falling on gravel.",
    heroImage: "/images/projects/basalt-courtyard/01-lead.jpg",
    heroAlt:
      "Minimalist enclosed courtyard with concrete walls, gravel ground plane, and a single central tree",
    heroFilterClass: "saturate-[0.68] contrast-[1.05] brightness-[0.95]",
    layoutVariant: "horizontal-dominant",
    gallery: [
      {
        src: "/images/projects/basalt-courtyard/02-threshold.jpg",
        alt: "Diagonal sunlight and tree shadow falling across stone masonry courtyard and carved timber doors",
        caption:
          "Afternoon shadow across the carved timber threshold and hand-laid stone walls.",
        figure: "FIG. 02",
        aspect: "portrait",
      },
      {
        src: "/images/projects/basalt-courtyard/03-monolith-court.jpg",
        alt: "Stepping stones crossing dry muted grass enclosed by tall raw concrete walls",
        caption:
          "The contemplative outer court — high monolithic walls framing only sky and stone.",
        figure: "FIG. 03",
        aspect: "portrait",
      },
      {
        src: "/images/projects/basalt-courtyard/04-slate-patio.jpg",
        alt: "Dark stacked slate walls framing two leather lounge chairs beside a quiet courtyard pool",
        caption:
          "Stacked dark stone elevation meeting the shaded veranda and shallow water court.",
        figure: "FIG. 04",
        aspect: "portrait",
      },
    ],
    materials: [
      {
        name: "Honed Deccan Basalt",
        role: "Perimeter massing, courtyard plinths, and thermal anchoring",
        swatch: "#262622",
      },
      {
        name: "Cast Architectural Concrete",
        role: "Monolithic boundary walls calibrated for raking afternoon light",
        swatch: "#9E998E",
      },
      {
        name: "Smoked Burma Teak",
        role: "Threshold doors, operable louvers, and tactile interior joinery",
        swatch: "#594638",
      },
    ],
  },
  {
    slug: "villa-solitude-on-granite",
    index: "02",
    title: "Villa Solitude on Granite",
    shortTitle: "Villa Solitude",
    subtitle:
      "A low-slung weekend pavilion in board-formed concrete opening quietly toward the horizon.",
    status: "CONCEPTUAL STUDY",
    location: "Shankarpally Ridge, Telangana",
    typology: "Contemporary Weekend Residence",
    approxArea: "5,100 sq ft",
    primaryPalette: "Board-Formed Concrete · Kota · Bronze",
    thesis:
      "Poised on an open ridge beyond the city, the concept pairs raw board-formed concrete walls with deep recessed glazing so landscape dominates every sightline.",
    pullQuote:
      "When the land is already monumental, architecture should speak in low horizontal sentences.",
    contextNarrative:
      "Inspired by the stark granite boulders and wide overcast monsoon skies of Telangana's outskirts, Villa Solitude minimizes ornament in favor of proportion. Solid wind-ward walls shield the living pavilion from harsh western sun while stepping lightly onto terraced ground planes.",
    spatialNarrative:
      "Rooms unfold in a calm linear progression: arrival courtyard, monolithic gallery spine, stepped garden transition, and a dusk-lit glass pavilion cantilevered quietly above native grass. Every aperture is placed to frame sky, tree canopy, or dark reflective stone.",
    heroImage: "/images/projects/villa-solitude/01-lead.jpg",
    heroAlt:
      "Board-formed concrete architectural wall meeting dark stone paving and quiet lawn",
    heroFilterClass: "saturate-[0.86] contrast-[1.04]",
    layoutVariant: "offset-portrait",
    gallery: [
      {
        src: "/images/projects/villa-solitude/02-concrete-trees.jpg",
        alt: "Two sculpted trees standing beside a sweeping monolithic stone wall under warm light",
        caption:
          "Arrival forecourt — quiet masonry planes anchored by paired canopy trees.",
        figure: "FIG. 02",
        aspect: "landscape",
      },
      {
        src: "/images/projects/villa-solitude/03-elevation-steps.jpg",
        alt: "Minimalist stepped concrete terrace rising past a stark white wall toward a glass pavilion",
        caption:
          "Stepped landscape threshold ascending toward the upper glass gallery.",
        figure: "FIG. 03",
        aspect: "landscape",
      },
      {
        src: "/images/projects/villa-solitude/04-dusk-pavilion.jpg",
        alt: "Moody glass-walled contemporary interior reflecting hills at twilight",
        caption:
          "The twilight pavilion — deep concrete soffits eliminating glare as dusk settles.",
        figure: "FIG. 04",
        aspect: "wide",
      },
    ],
    materials: [
      {
        name: "Board-Formed Concrete",
        role: "Primary structural shell preserving the memory of timber formwork",
        swatch: "#8E8B84",
      },
      {
        name: "Dark Honed Kota Stone",
        role: "Exterior terraces and continuous indoor-outdoor datum floor",
        swatch: "#353835",
      },
      {
        name: "Blackened Bronze",
        role: "Slim glazing mullions, recessed drainage channels, and hardware",
        swatch: "#24211E",
      },
    ],
  },
  {
    slug: "house-of-filtered-light",
    index: "03",
    title: "House of Filtered Light",
    shortTitle: "Filtered Light",
    subtitle:
      "An interior architecture study choreographing lime plaster, warm oak, and softened daylight.",
    status: "CONCEPTUAL STUDY",
    location: "Banjara Hills Enclave, Hyderabad",
    typology: "Residence & Interior Architecture",
    approxArea: "4,200 sq ft",
    primaryPalette: "Lime Plaster · Travertine · Oak",
    thesis:
      "Designed from the inside out, this conceptual sanctuary tempers harsh equatorial sunlight into serene gradients across warm plaster, fluted stone, and natural timber.",
    pullQuote:
      "Light is the primary finish. Plaster, timber, and stone exist simply to catch it gently.",
    contextNarrative:
      "Set conceptually within a leafy urban enclave, the brief prioritizes acoustic calm and tactile softness. Deep window reveals, sheer unbleached drapery, and mineral lime-washed walls diffuse brightness evenly without relying on artificial downlighting during the day.",
    spatialNarrative:
      "The living salon flows seamlessly toward a fluted-plinth dining space where morning sun grazes sculpted cabinetry and oak grain. Restrained neutral tones avoid visual noise so daily objects — a stone vessel, a single timber chair, a shifting beam of sun — carry quiet presence.",
    heroImage: "/images/projects/filtered-light/01-lead.jpg",
    heroAlt:
      "Calm contemporary living room rendered in warm taupe, muted linen drapery, and soft architectural lighting",
    heroFilterClass: "saturate-[0.88] contrast-[1.02]",
    secondaryImage: "/images/projects/filtered-light/02-sunlit-credenza.jpg",
    secondaryAlt:
      "Warm shaft of morning sunlight illuminating a curved timber credenza and ceramic vessel",
    layoutVariant: "dual-spread",
    gallery: [
      {
        src: "/images/projects/filtered-light/02-sunlit-credenza.jpg",
        alt: "Warm sunlight streaming across a curved wooden cabinet, ceramic bowl, and plaster wall",
        caption:
          "Morning light grazing bespoke curved timber millwork and hand-finished plaster.",
        figure: "FIG. 02",
        aspect: "portrait",
      },
      {
        src: "/images/projects/filtered-light/03-fluted-dining.jpg",
        alt: "Filtered daylight across a fluted travertine dining plinth and solid wood chairs",
        caption:
          "Dining room study — fluted mineral plinth catching rhythmic shafts of sun.",
        figure: "FIG. 03",
        aspect: "portrait",
      },
      {
        src: "/images/projects/filtered-light/04-ivory-living.jpg",
        alt: "Serene warm ivory living room with minimalist sofa and wide glazed view",
        caption:
          "Upper lounge framed in unbleached textiles, lime plaster, and quiet horizon views.",
        figure: "FIG. 04",
        aspect: "landscape",
      },
    ],
    materials: [
      {
        name: "Hand-Troweled Lime Plaster",
        role: "Breathable mineral walls producing soft shadow transitions",
        swatch: "#DCD6CA",
      },
      {
        name: "Honed Travertine",
        role: "Fluted dining plinths, hearth ledges, and low sculpted surfaces",
        swatch: "#C6BBA8",
      },
      {
        name: "Warm White Oak",
        role: "Continuous floor boards, curved millwork, and quiet furniture",
        swatch: "#9E7E5D",
      },
    ],
  },
];

export function getProjectBySlug(slug: string): ConceptualProject | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getNextProject(slug: string): ConceptualProject {
  const index = PROJECTS.findIndex((p) => p.slug === slug);
  if (index === -1) return PROJECTS[0];
  return PROJECTS[(index + 1) % PROJECTS.length];
}
