export type DesignMode = "room" | "landscape" | "staging" | "exterior";

export interface DesignStylePreset {
  id: string;
  name: string;
  modes: DesignMode[];
  tagline: string;
  badge?: string;
  promptHint: string;
  swatch: string;
}

export interface SamplePhoto {
  id: string;
  label: string;
  mode: DesignMode;
  spaceType: string;
  url: string;
}

export const DESIGN_MODES: {
  id: DesignMode;
  label: string;
  shortLabel: string;
  subtitle: string;
  spaceTypes: string[];
}[] = [
  {
    id: "room",
    label: "AI Room Design",
    shortLabel: "Interior Room",
    subtitle: "Restyle any bedroom, living room, kitchen, or office while keeping exact walls & windows.",
    spaceTypes: ["Living Room", "Bedroom", "Kitchen", "Bathroom", "Home Office", "Dining Room", "Kids Room"],
  },
  {
    id: "landscape",
    label: "AI Landscape Design",
    shortLabel: "Yard & Garden",
    subtitle: "Transform backyards, front yards, and patios into photorealistic outdoor retreats.",
    spaceTypes: ["Backyard", "Front Yard", "Patio & Deck", "Poolside", "Side Yard", "Balcony Garden"],
  },
  {
    id: "staging",
    label: "AI Virtual Staging",
    shortLabel: "Virtual Staging",
    subtitle: "Furnish empty rooms with buyer-ready furniture for MLS listings and Airbnb.",
    spaceTypes: ["Empty Living Room", "Empty Bedroom", "Empty Dining Area", "Empty Loft", "Empty Office"],
  },
  {
    id: "exterior",
    label: "AI Exterior Design",
    shortLabel: "House Exterior",
    subtitle: "Preview new siding, paint palettes, lighting, and curb appeal on any house photo.",
    spaceTypes: ["Single-Family House", "Modern Villa", "Townhouse", "Cabin", "Porch & Entryway"],
  },
];

export const DESIGN_STYLES: DesignStylePreset[] = [
  {
    id: "modern-minimalist",
    name: "Modern Minimalist",
    modes: ["room", "staging", "exterior"],
    tagline: "Clean architectural lines, warm neutrals, uncluttered luxury",
    badge: "Popular",
    promptHint: "modern minimalist interior design, clean architectural lines, warm neutral oak and travertine textures, soft diffused natural daylight, curated low-profile furniture, Architectural Digest photography",
    swatch: "from-stone-200 to-stone-400",
  },
  {
    id: "japandi",
    name: "Japandi Zen",
    modes: ["room", "staging", "landscape"],
    tagline: "Japanese warmth meets Scandinavian organic simplicity",
    badge: "Hot",
    promptHint: "Japandi interior and organic minimalist design, light natural ash wood, linen textiles, tactile plaster walls, serene indirect lighting, wabi-sabi ceramic accents, photorealistic editorial photography",
    swatch: "from-amber-100 to-stone-300",
  },
  {
    id: "scandinavian",
    name: "Scandinavian Bright",
    modes: ["room", "staging"],
    tagline: "Airy whites, pale birch wood, cozy hygge textiles",
    promptHint: "Scandinavian interior design, bright airy white walls, pale birch hardwood floors, cozy boucle and wool textures, indoor greenery, crisp Nordic natural sunlight",
    swatch: "from-sky-100 to-slate-200",
  },
  {
    id: "mid-century",
    name: "Mid-Century Modern",
    modes: ["room", "staging", "exterior"],
    tagline: "Walnut furniture, bold brass accents, timeless 1960s charm",
    promptHint: "mid-century modern design, rich walnut wood cabinetry and tapered-leg furniture, warm cognac leather, subtle brushed brass lighting, iconic geometric balance, crisp architectural photography",
    swatch: "from-amber-600 to-orange-800",
  },
  {
    id: "luxury-contemporary",
    name: "Luxury Contemporary",
    modes: ["room", "staging", "exterior"],
    tagline: "Marble veining, statement lighting, five-star hotel finish",
    promptHint: "high-end luxury contemporary interior, bookmatched marble accents, recessed warm cove lighting, bespoke velvet and matte black fixtures, magazine-grade architectural photography",
    swatch: "from-zinc-700 to-amber-500",
  },
  {
    id: "coastal-hamptons",
    name: "Coastal Breezy",
    modes: ["room", "staging", "exterior"],
    tagline: "Sunlit linen, weathered driftwood, ocean-inspired calm",
    promptHint: "elevated coastal Hamptons interior design, crisp linen upholstery, light weathered oak, woven rattan pendants, soft ocean-blue and sand palette, sunlit beach house atmosphere",
    swatch: "from-cyan-200 to-blue-400",
  },
  {
    id: "bohemian-warm",
    name: "Warm Bohemian",
    modes: ["room", "staging"],
    tagline: "Layered rugs, terracotta tones, lush indoor plants",
    promptHint: "warm modern bohemian interior, layered woven Moroccan rugs, terracotta and sage accents, abundant thriving potted plants, natural rattan and warm golden hour sunlight",
    swatch: "from-orange-300 to-rose-400",
  },
  {
    id: "modern-patio",
    name: "Modern Outdoor Patio",
    modes: ["landscape", "exterior"],
    tagline: "Large-format pavers, cedar pergola, fire pit & warm LEDs",
    badge: "Popular",
    promptHint: "modern luxury backyard landscape design, large-format concrete pavers with lush grass joints, cedar wood pergola, sunken stone fire pit lounge, ornamental grasses, warm architectural evening landscape lighting",
    swatch: "from-emerald-500 to-stone-600",
  },
  {
    id: "tropical-resort",
    name: "Tropical Resort Yard",
    modes: ["landscape"],
    tagline: "Palms, bird of paradise, natural stone pathways, resort vibe",
    badge: "Hot",
    promptHint: "lush tropical resort landscape design, layered palm trees, bird of paradise and monstera foliage, natural flagstone walkways, teak outdoor lounge seating, golden sunlight filtering through fronds",
    swatch: "from-green-500 to-teal-600",
  },
  {
    id: "english-cottage",
    name: "English Cottage Garden",
    modes: ["landscape"],
    tagline: "Flowering perennials, gravel paths, hydrangea & lavender",
    promptHint: "charming English cottage garden landscape design, meandering pea-gravel paths, blooming hydrangeas, lavender and roses, weathered timber arbor, lush manicured lawn, natural daylight",
    swatch: "from-pink-300 to-emerald-500",
  },
  {
    id: "xeriscape-desert",
    name: "Low-Water Xeriscape",
    modes: ["landscape"],
    tagline: "Drought-tolerant agave, decorative river rock, architectural cactus",
    promptHint: "modern drought-tolerant xeriscape landscape design, sculptural agave and ornamental succulents, decomposed granite pathways, architectural boulders, corten steel planters, crisp southwestern sunlight",
    swatch: "from-amber-400 to-emerald-700",
  },
  {
    id: "modern-farmhouse",
    name: "Modern Farmhouse",
    modes: ["room", "exterior", "landscape"],
    tagline: "Crisp board-and-batten, matte black trim, warm cedar beams",
    promptHint: "modern farmhouse architectural design, crisp white board-and-batten exterior or shiplap interior, matte black window frames, warm natural cedar beams, welcoming residential photography",
    swatch: "from-slate-200 to-zinc-700",
  },
];

export const SAMPLE_PHOTOS: SamplePhoto[] = [
  {
    id: "living-room",
    label: "Living Room",
    mode: "room",
    spaceType: "Living Room",
    url: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=960&q=80",
  },
  {
    id: "bedroom",
    label: "Bedroom",
    mode: "room",
    spaceType: "Bedroom",
    url: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=960&q=80",
  },
  {
    id: "kitchen",
    label: "Kitchen",
    mode: "room",
    spaceType: "Kitchen",
    url: "/images/samples/kitchen-before.jpg",
  },
  {
    id: "backyard",
    label: "Backyard",
    mode: "landscape",
    spaceType: "Backyard",
    url: "https://images.unsplash.com/photo-1558904541-efa843a96f01?auto=format&fit=crop&w=960&q=80",
  },
  {
    id: "empty-room",
    label: "Empty Listing",
    mode: "staging",
    spaceType: "Empty Living Room",
    url: "/images/samples/empty-living-room-before.jpg",
  },
];
