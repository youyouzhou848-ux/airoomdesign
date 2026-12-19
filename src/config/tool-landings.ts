import {
  ROOM_PACKS,
  ROOM_PACK_DAYS,
  ROOM_RENDER_CREDITS,
  STARTER_OFFER,
  TRIAL_TERMS,
  roomOffer,
} from "@/config/room-billing";
import type { DesignMode } from "@/config/room-presets";

const STANDARD_OFFER = roomOffer(ROOM_PACKS["standard-pack"]);
const PRO_OFFER = roomOffer(ROOM_PACKS["pro-pack"]);

export interface ToolLandingConfig {
  slug: string;
  breadcrumbLabel: string;
  mode: DesignMode;
  initialSpaceType?: string;
  initialCustomPrompt?: string;
  seoTitle: string;
  seoDescription: string;
  badge: string;
  h1: string;
  lead: string;
  directAnswer: string;
  useCases: { title: string; desc: string }[];
  faqs: { q: string; a: string }[];
}

export const TOOL_LANDINGS: Record<string, ToolLandingConfig> = {
  "ai-kitchen-design": {
    slug: "ai-kitchen-design",
    breadcrumbLabel: "AI Kitchen Design",
    mode: "room",
    initialSpaceType: "Kitchen",
    initialCustomPrompt:
      "Redesign cabinets, countertops, island seating, backsplash tile, and pendant lighting while keeping plumbing, windows, and appliance wall positions intact.",
    seoTitle: "AI Kitchen Design from Photo — Remodel Cabinets & Islands",
    seoDescription:
      "Upload a photo of your kitchen and visualize AI kitchen remodels in seconds. Preview cabinet colors, quartz countertops, islands, and backsplashes with one-time credit packs.",
    badge: "AI Kitchen Remodel Visualizer · Cabinets, Countertops & Islands",
    h1: "AI Kitchen Design from Your Kitchen Photo",
    lead: "Upload a snapshot of your current kitchen to test white oak cabinets, marble islands, modern backsplashes, and warm pendant lighting—without moving your plumbing or windows.",
    directAnswer: `AI Room Design Pro's AI Kitchen Design tool transforms any kitchen photo into photorealistic remodel concepts while locking your exact window placement, ceiling lines, and appliance layout. One-time credit packs start at ${STARTER_OFFER.summary} with zero recurring subscriptions.`,
    useCases: [
      {
        title: "Cabinet & Countertop Previews",
        desc: "Compare painted shaker cabinets, rift-cut white oak, matte black hardware, and veined quartz counters before ordering materials.",
      },
      {
        title: "Backsplash & Lighting Upgrades",
        desc: "Test zellige tile, full-height stone slabs, under-cabinet LEDs, and statement island pendants on your real kitchen photo.",
      },
      {
        title: "Contractors & Kitchen Showrooms",
        desc: `Show homeowners multiple remodel directions in minutes. Paid credit packs start at ${STARTER_OFFER.summary} with commercial rights.`,
      },
    ],
    faqs: [
      {
        q: "Does the AI kitchen designer keep my sink and window layout?",
        a: "Yes. Select Strict or Balanced Structure Lock to preserve walls, windows, ceiling height, and core appliance placement while upgrading cabinets, surfaces, and lighting.",
      },
      {
        q: "Do I need a monthly subscription to remodel my kitchen?",
        a: `No. Most homeowners remodel once—buy a one-time credit pack starting at ${STARTER_OFFER.summary} with no auto-renewal.`,
      },
      {
        q: "Can I specify exact cabinet colors like sage green or warm walnut?",
        a: "Yes. Type any cabinet finish, countertop stone, or backsplash preference in the custom instructions box before clicking Generate.",
      },
    ],
  },

  "ai-bathroom-design": {
    slug: "ai-bathroom-design",
    breadcrumbLabel: "AI Bathroom Design",
    mode: "room",
    initialSpaceType: "Bathroom",
    initialCustomPrompt:
      "Redesign vanity, mirror, shower enclosure, floor and wall tile, fixtures, and warm spa lighting while preserving exact plumbing walls and window geometry.",
    seoTitle: "AI Bathroom Design from Photo — Vanity, Tile & Shower Remodel",
    seoDescription:
      "Upload a photo of your bathroom and generate photorealistic AI bathroom remodel concepts. Test walk-in showers, floating vanities, and spa tile with one-time credit packs.",
    badge: "AI Bathroom Remodel Studio · Tile, Vanities & Walk-In Showers",
    h1: "AI Bathroom Design from Your Photo in Seconds",
    lead: "Turn an outdated bathroom photo into a spa-inspired remodel. Preview floating oak vanities, frameless glass showers, brass fixtures, and large-format porcelain tile.",
    directAnswer: `AI Room Design Pro's AI Bathroom Design generator lets homeowners and remodelers upload any bathroom photo to preview tile, vanity, lighting, and fixture upgrades while keeping room walls and windows unchanged. One-time credit packs start at ${STARTER_OFFER.summary}.`,
    useCases: [
      {
        title: "Small Bathroom & Powder Room Makeovers",
        desc: "Maximize visual space with light microcement walls, wall-hung vanities, backlit mirrors, and frameless glass enclosures.",
      },
      {
        title: "Primary Bath Spa Conversions",
        desc: "Compare soaking tubs, travertine wet rooms, brushed brass faucets, and Japandi organic stone finishes side by side.",
      },
      {
        title: "Clear Contractor Briefs",
        desc: "Export watermark-free HD renders from paid packs to align your tile installer and plumber on the exact finish direction.",
      },
    ],
    faqs: [
      {
        q: "Can AI redesign a small or windowless bathroom?",
        a: "Yes. Upload any well-lit smartphone photo and the AI preserves your tight footprint while improving lighting warmth, mirrors, and tile scale.",
      },
      {
        q: "What pricing options are available?",
        a: `We offer one-time credit packs starting at ${STARTER_OFFER.summary}—no monthly subscription required.`,
      },
      {
        q: "Are commercial usage rights included?",
        a: "Yes. Paid credit packs include commercial usage rights for interior designers, remodelers, and real estate professionals.",
      },
    ],
  },

  "ai-living-room-design": {
    slug: "ai-living-room-design",
    breadcrumbLabel: "AI Living Room Design",
    mode: "room",
    initialSpaceType: "Living Room",
    initialCustomPrompt:
      "Redesign the living room sofa, accent chairs, coffee table, area rug, curtains, wall art, and layered lighting while preserving exact walls, windows, and camera angle.",
    seoTitle: "AI Living Room Design from Photo — 12+ Interior Styles",
    seoDescription:
      "Upload a photo of your living room and preview 12+ AI living room redesign styles including Modern Minimalist, Japandi, Organic Modern, and Mid-Century.",
    badge: "AI Living Room Visualizer · Sofas, Rugs, Lighting & Layouts",
    h1: "AI Living Room Design from Any Photo",
    lead: "Snap a photo of your living room and instantly see it restyled with curated sectionals, warm wood accents, layered lighting, and designer rugs—keeping your exact room dimensions.",
    directAnswer: `AI Room Design Pro's AI Living Room Design studio restyles your existing living room photo across 12+ architectural styles while preserving windows, fireplaces, and flooring geometry. Pay once with credit packs starting at ${STARTER_OFFER.summary}.`,
    useCases: [
      {
        title: "Furniture & Color Palette Testing",
        desc: "See how a boucle sectional, walnut media console, or warm limewash accent wall looks in your actual natural daylight.",
      },
      {
        title: "Airbnb & Short-Term Rental Upgrades",
        desc: "Plan high-converting living room refreshes that boost listing clicks and nightly rates before buying furniture.",
      },
      {
        title: "Zero Subscription Lock-In",
        desc: `Pay once for a credit pack starting at ${STARTER_OFFER.summary} instead of forgetting a $29/month subscription.`,
      },
    ],
    faqs: [
      {
        q: "Will my fireplace and large windows stay in the same place?",
        a: "Yes. Structure Lock keeps permanent architectural features like fireplaces, windows, doorways, and ceiling beams anchored.",
      },
      {
        q: "Can I use it on an empty living room?",
        a: "Yes—either generate right here or switch to Virtual Staging mode to furnish completely empty rooms.",
      },
      {
        q: "How long do purchased credits last?",
        a: `All one-time credit packs are valid for 365 days from purchase (${STARTER_OFFER.summary}).`,
      },
    ],
  },

  "ai-bedroom-design": {
    slug: "ai-bedroom-design",
    breadcrumbLabel: "AI Bedroom Design",
    mode: "room",
    initialSpaceType: "Bedroom",
    initialCustomPrompt:
      "Redesign the bedroom bed frame, linen bedding, nightstands, warm bedside lamps, curtains, wall color, and rug while keeping exact walls and windows.",
    seoTitle: "AI Bedroom Design from Photo — Cozy & Luxury Bedroom Makeovers",
    seoDescription:
      "Upload your bedroom photo and preview photorealistic AI bedroom designs in Japandi, Modern Minimalist, Scandinavian, and Boutique Hotel styles.",
    badge: "AI Bedroom Makeover · Bedding, Lighting & Wall Styling",
    h1: "AI Bedroom Design from Your Room Photo",
    lead: "Upload a photo of your master bedroom, guest room, or apartment bedroom. Preview calming Japandi wood tones, boutique hotel upholstery, and layered warm lighting in seconds.",
    directAnswer: `AI Room Design Pro's AI Bedroom Design tool turns a smartphone photo of your bedroom into photorealistic makeover ideas while preserving your windows, closet doors, and ceiling lines. One-time credit packs start at ${STARTER_OFFER.summary}.`,
    useCases: [
      {
        title: "Master Suite Refresh",
        desc: "Test upholstered headboards, linen drapery, acoustic wood slat walls, and soft warm sconces before shopping.",
      },
      {
        title: "Small Apartment & Guest Rooms",
        desc: "Discover clean, clutter-free Scandinavian and Minimalist layouts that make compact bedrooms feel brighter and larger.",
      },
      {
        title: "One-Time Pay-As-You-Go Pricing",
        desc: `No recurring fees—start with a one-time pack at ${STARTER_OFFER.summary}.`,
      },
    ],
    faqs: [
      {
        q: "Can the AI redesign my bedroom while keeping my existing window wall?",
        a: "Yes. Strict and Balanced modes lock walls, windows, and camera perspective so the redesign fits your real room.",
      },
      {
        q: "Can I ask for specific themes like cozy Japandi or moody hotel luxury?",
        a: "Yes. Pick any of our 12+ style presets and refine details in the custom prompt box.",
      },
      {
        q: "Are downloads watermark-free?",
        a: "Yes. All paid credit packs include high-resolution, watermark-free downloads with commercial rights.",
      },
    ],
  },

  "ai-backyard-design": {
    slug: "ai-backyard-design",
    breadcrumbLabel: "AI Backyard Design",
    mode: "landscape",
    initialSpaceType: "Backyard",
    initialCustomPrompt:
      "Redesign this backyard with cohesive hardscaping, pavers, lawn or drought-tolerant plantings, outdoor seating, and warm landscape lighting while preserving house facade and fence lines.",
    seoTitle: "AI Backyard Design from Photo — Instant Yard & Garden Makeover",
    seoDescription:
      "Upload a photo of your backyard and generate photorealistic AI backyard designs with pergolas, fire pits, pavers, and lush landscaping. One-time credit packs.",
    badge: "AI Backyard Generator · Pavers, Pergolas, Fire Pits & Planting",
    h1: "AI Backyard Design from Your Yard Photo",
    lead: "Turn bare dirt, patchy grass, or an outdated backyard into an inviting outdoor living space. Preview pavers, pergolas, fire pits, and native planting beds on your exact yard.",
    directAnswer: `AI Room Design Pro's AI Backyard Design generator converts a single photo of your backyard into photorealistic landscape plans while preserving fences, house siding, and terrain slope. One-time credit packs start at ${STARTER_OFFER.summary}.`,
    useCases: [
      {
        title: "Blank-Slate & New-Build Backyards",
        desc: "Visualize complete patio zones, lawn borders, privacy hedges, and evening lighting before spending $20k+ on hardscaping.",
      },
      {
        title: "Low-Maintenance & Xeriscape Conversions",
        desc: "Replace thirsty turf with modern gravel paths, ornamental grasses, and climate-smart native planting beds.",
      },
      {
        title: "Landscaping Proposals",
        desc: `Help clients sign off faster with 3 visual concepts in minutes. Commercial rights included with paid packs (${STARTER_OFFER.summary}).`,
      },
    ],
    faqs: [
      {
        q: "Does the AI keep my house exterior and property fence?",
        a: "Yes. Our landscape preservation prompt anchors your house walls, roofline, fences, and ground slope.",
      },
      {
        q: "Can I add a pergola, pool, or fire pit to my backyard photo?",
        a: "Yes. Select Modern Patio or Tropical Resort and mention pergola, fire pit, or plunge pool in the custom prompt.",
      },
      {
        q: "Is a monthly subscription required?",
        a: `No. Buy a one-time credit pack starting at ${STARTER_OFFER.summary} with zero recurring billing.`,
      },
    ],
  },

  "ai-front-yard-design": {
    slug: "ai-front-yard-design",
    breadcrumbLabel: "AI Front Yard Design",
    mode: "landscape",
    initialSpaceType: "Front Yard",
    initialCustomPrompt:
      "Redesign the front yard landscaping, walkway pavers, foundation shrubs, ornamental flower beds, mulch borders, and warm pathway lighting while preserving the house architecture and driveway.",
    seoTitle: "AI Front Yard Design from Photo — Instant Curb Appeal Landscaping",
    seoDescription:
      "Upload a photo of the front of your house to generate AI front yard landscaping ideas. Preview walkways, flower beds, low-water gardens, and curb appeal upgrades.",
    badge: "AI Front Yard & Curb Appeal · Walkways, Borders & Planting",
    h1: "AI Front Yard Design from Your House Photo",
    lead: "Upload a front-of-house photo and instantly visualize modern stone walkways, layered evergreen foundation beds, drought-tolerant xeriscapes, and warm dusk pathway lights.",
    directAnswer: `AI Room Design Pro's AI Front Yard Design tool lets homeowners preview high-impact curb appeal landscaping directly on their real house photo without altering architecture or driveways. One-time credit packs start at ${STARTER_OFFER.summary}.`,
    useCases: [
      {
        title: "Instant Curb Appeal Before Selling",
        desc: "Plan budget-friendly mulch borders, ornamental grasses, and entry walkways that elevate first impressions.",
      },
      {
        title: "HOA-Friendly Native Planting",
        desc: "Preview clean, structured front yard gardens using drought-tolerant shrubs and stone edging.",
      },
      {
        title: "Evening Lighting Previews",
        desc: "Visualize low-voltage path lights and uplighting on specimen trees before hiring an electrician.",
      },
    ],
    faqs: [
      {
        q: "Will the AI change my house or driveway?",
        a: "No. Structure Lock preserves your house facade, roofline, front door, and driveway edges while upgrading the front yard.",
      },
      {
        q: "Can I test drought-tolerant desert or xeriscape front yards?",
        a: "Yes. Choose the Xeriscape Desert preset for rock gardens, agave, ornamental grasses, and flagstone walkways.",
      },
      {
        q: "How much does it cost?",
        a: `One-time credit packs start at ${STARTER_OFFER.summary} with no monthly subscription.`,
      },
    ],
  },

  "ai-patio-design": {
    slug: "ai-patio-design",
    breadcrumbLabel: "AI Patio Design",
    mode: "landscape",
    initialSpaceType: "Patio & Deck",
    initialCustomPrompt:
      "Redesign this patio area with large-format stone or concrete pavers, a cedar pergola or shade structure, comfortable outdoor lounge seating, fire pit, planters, and warm string lighting.",
    seoTitle: "AI Patio Design from Photo — Pavers, Pergolas & Outdoor Living",
    seoDescription:
      "Upload a photo of your patio or concrete slab and generate AI patio design ideas with pavers, pergolas, outdoor kitchens, and seating zones.",
    badge: "AI Patio & Outdoor Living · Pavers, Shade Pergolas & Seating",
    h1: "AI Patio Design from Your Backyard Photo",
    lead: "Transform a plain concrete slab or empty backyard corner into an outdoor entertaining patio. Preview stone pavers, cedar pergolas, fire pit lounges, and warm string lights.",
    directAnswer: `AI Room Design Pro's AI Patio Design generator turns any patio or yard photo into photorealistic outdoor living layouts—complete with pavers, pergolas, seating, and lighting. One-time credit packs start at ${STARTER_OFFER.summary}.`,
    useCases: [
      {
        title: "Concrete Slab Upgrades",
        desc: "See how natural flagstone, travertine pavers, outdoor rugs, and lounge sectionals transform a bare concrete patio.",
      },
      {
        title: "Pergola & Shade Planning",
        desc: "Compare modern louvered aluminum pergolas vs. warm cedar timber beams over your dining zone.",
      },
      {
        title: "Fire Pit & Outdoor Kitchen Layouts",
        desc: "Test sunken seating, built-in grill islands, and planter borders before pouring concrete.",
      },
    ],
    faqs: [
      {
        q: "Can I upload a photo of a bare concrete slab or grass patch?",
        a: "Yes. The AI recognizes open yard space and renders realistic pavers, furniture scale, and shadows matching your photo.",
      },
      {
        q: "Do credits expire every month?",
        a: `No monthly subscription—credits from one-time packs (${STARTER_OFFER.summary}) are valid for 365 days.`,
      },
      {
        q: "Can hardscape contractors use these images with clients?",
        a: "Yes. Paid credit packs include full commercial usage rights.",
      },
    ],
  },

  "ai-deck-design": {
    slug: "ai-deck-design",
    breadcrumbLabel: "AI Deck Design",
    mode: "landscape",
    initialSpaceType: "Patio & Deck",
    initialCustomPrompt:
      "Redesign this outdoor deck with modern composite or cedar decking boards, sleek black metal or cable railings, built-in steps, outdoor dining furniture, planters, and warm deck step lighting.",
    seoTitle: "AI Deck Design from Photo — Composite, Cedar & Railing Visualizer",
    seoDescription:
      "Upload a photo of your deck or backyard to visualize AI deck designs. Compare composite decking colors, black cable railings, stairs, and pergola shade.",
    badge: "AI Deck Visualizer · Composite Boards, Railings & Lighting",
    h1: "AI Deck Design from Your Backyard Photo",
    lead: "Visualize a new cedar or composite deck before calling a builder. Upload your backyard or aging wood deck photo to preview board colors, cable railings, stairs, and lighting.",
    directAnswer: `AI Room Design Pro's AI Deck Design tool helps homeowners and deck builders visualize composite decking, railings, stairs, and outdoor furniture directly on a real backyard photo. One-time credit packs start at ${STARTER_OFFER.summary}.`,
    useCases: [
      {
        title: "Aging Wood Deck Refreshes",
        desc: "Preview resurfacing weathered planks with warm walnut composite boards and sleek matte-black cable railings.",
      },
      {
        title: "Multi-Level Deck & Step Lighting",
        desc: "Test wide wrap-around steps, built-in bench seating, and warm LED riser lights on your yard slope.",
      },
      {
        title: "Deck Builder Client Quotes",
        desc: "Attach photorealistic before-and-after visuals to estimates so homeowners approve upgrades faster.",
      },
    ],
    faqs: [
      {
        q: "Can I test different decking colors like driftwood gray or warm teak?",
        a: "Yes. Type your preferred board tone and railing style in the custom prompt box.",
      },
      {
        q: "Does it preserve my house siding and sliding glass doors?",
        a: "Yes. Structure Lock keeps your house exterior doors, windows, and roofline intact.",
      },
      {
        q: "How does pricing work?",
        a: `Simple one-time credit packs starting at ${STARTER_OFFER.summary}, valid for 365 days with no auto-renewal.`,
      },
    ],
  },

  "ai-pool-design": {
    slug: "ai-pool-design",
    breadcrumbLabel: "AI Pool Design",
    mode: "landscape",
    initialSpaceType: "Poolside",
    initialCustomPrompt:
      "Design a complete pool zone in this yard — a modern swimming pool or plunge pool with stone coping, surrounding paver pool deck, safety fencing, lounge terraces, and layered landscape lighting while preserving the house facade, fence lines, and terrain slope.",
    seoTitle: "AI Pool Design from Photo — Plunge Pools, Decks & Coping",
    seoDescription: `Upload a yard photo and preview photorealistic AI pool designs — plunge pools, infinity edges, stone coping and decks. One-time ${ROOM_PACK_DAYS}-day credits.`,
    badge: "AI Pool Design Generator · Plunge Pools, Coping & Pool Decks",
    h1: "AI Pool Design from Your Yard Photo",
    lead: "Turn a bare lawn, dated pool deck, or empty side yard into a photorealistic pool concept. Preview plunge pools, infinity edges, travertine coping, and lounge terraces on your exact yard—before contacting a pool builder.",
    directAnswer: `AI Room Design Pro's AI Pool Design generator converts a single photo of your yard into photorealistic pool concepts—swimming pools, plunge pools, stone coping, and surrounding decks—while preserving your house facade, fences, and terrain slope. One-time credit packs start at ${STARTER_OFFER.summary}.`,
    useCases: [
      {
        title: "New Pool Planning Before the First Quote",
        desc: "Compare plunge pools, rectangular lap pools, and freeform shapes on your real yard before committing $50,000+ to excavation and finishes.",
      },
      {
        title: "Pool Deck & Coping Makeovers",
        desc: "Refresh an existing pool area with travertine or paver decking, glass safety fencing, and sun shelves—without draining the pool.",
      },
      {
        title: "Pool Builders & Landscapers",
        desc: `Show clients three pool concepts in minutes instead of one hand-sketch. Paid credit packs start at ${STARTER_OFFER.summary} with commercial rights.`,
      },
    ],
    faqs: [
      {
        q: "Can the AI add a pool to my existing yard photo?",
        a: "Yes. Upload a clear photo of your yard, select a landscape style such as Modern Patio or Tropical Resort, and the preset prompt adds a pool with coping, decking, and lighting while anchoring your house and fence lines.",
      },
      {
        q: "How much does it cost to design a pool with AI?",
        a: `Each render costs ${ROOM_RENDER_CREDITS} credits. One-time packs start at ${STARTER_OFFER.summary} and stay valid for ${ROOM_PACK_DAYS} days—no monthly subscription.`,
      },
      {
        q: "Does it work for small yards or plunge pools?",
        a: "Yes. The generator fits plunge pools and compact spa pools into tight side yards and urban backyards while preserving your property boundaries.",
      },
    ],
  },

  "exterior-paint-visualizer": {
    slug: "exterior-paint-visualizer",
    breadcrumbLabel: "Exterior Paint Visualizer",
    mode: "exterior",
    initialSpaceType: "House Facade",
    initialCustomPrompt:
      "Repaint only the house exterior siding, stucco, trim, shutters, and front door in fresh cohesive architectural paint colors while strictly preserving the roof, windows, driveway, and landscaping.",
    seoTitle: "AI Exterior Paint Visualizer — Upload House Photo to Test Colors",
    seoDescription:
      "Upload a photo of your house to test exterior paint colors with AI. Preview white siding, charcoal trim, sage stucco, and wood accents before buying paint.",
    badge: "AI Exterior Paint Visualizer · Siding, Trim, Brick & Front Door",
    h1: "AI Exterior Paint Visualizer from Your House Photo",
    lead: "Stop guessing from tiny paper paint chips. Upload a photo of your home and instantly test crisp white siding, moody charcoal trim, warm greige stucco, and accent front doors.",
    directAnswer: `AI Room Design Pro's AI Exterior Paint Visualizer lets you upload a real photo of your home to preview siding, brick, trim, shutter, and front door color combinations in realistic daylight. One-time credit packs start at ${STARTER_OFFER.summary}.`,
    useCases: [
      {
        title: "Siding & Trim Color Combinations",
        desc: "Compare warm white + black trim, sage green + cream trim, or deep navy + natural cedar accents on your actual facade.",
      },
      {
        title: "Painted Brick & Limewash Previews",
        desc: "See how German schmear, soft white limewash, or dark modern paint transforms dated red or orange brick.",
      },
      {
        title: "Painting Contractors & HOA Approvals",
        desc: "Generate clean visual mockups for HOA architectural review boards and homeowner color sign-offs.",
      },
    ],
    faqs: [
      {
        q: "Will the paint visualizer keep my roof, windows, and trees unchanged?",
        a: "Yes. Use Strict Structure Lock so only exterior paint surfaces, trim, shutters, and doors change while architecture stays exact.",
      },
      {
        q: "Can I type exact paint color ideas like warm white siding with black window frames?",
        a: "Yes. Enter any color combination in the custom instructions box before generating.",
      },
      {
        q: "Do I have to subscribe monthly?",
        a: `No. Buy a one-time credit pack starting at ${STARTER_OFFER.summary} (valid for 365 days).`,
      },
    ],
  },

  "ai-furniture-removal": {
    slug: "ai-furniture-removal",
    breadcrumbLabel: "AI Furniture Removal",
    mode: "staging",
    initialSpaceType: "Empty Living Room",
    initialCustomPrompt:
      "Completely remove all furniture, clutter, boxes, rugs, wall decor, and personal items from this room so it becomes a clean, bright, completely empty room. Strictly preserve the exact walls, flooring, baseboards, windows, doors, ceiling, and lighting.",
    seoTitle: "AI Furniture Removal & Room Declutter from Photo",
    seoDescription:
      "Upload any cluttered or furnished room photo to remove furniture and personal items with AI. Perfect for real estate agents, landlords, and virtual staging prep.",
    badge: "AI Furniture Remover & Declutter · Clean Empty Rooms in Seconds",
    h1: "AI Furniture Removal & Room Declutter from Photo",
    lead: "Clear tenant clutter, dated furniture, and moving boxes from listing photos in seconds. Generate a clean, empty room ready for MLS listings or fresh AI virtual staging.",
    directAnswer: `AI Room Design Pro's AI Furniture Removal tool strips unwanted furniture, clutter, and personal belongings from indoor photos while reconstructing realistic walls, baseboards, and flooring underneath. One-time credit packs start at ${STARTER_OFFER.summary}.`,
    useCases: [
      {
        title: "Tenant-Occupied Real Estate Listings",
        desc: "Digitally clear messy bedrooms and living rooms so buyers focus on floor space, natural light, and layout.",
      },
      {
        title: "Prep for Fresh Virtual Staging",
        desc: "Remove outdated furniture first, then restage the clean room in Modern Minimalist or Luxury Contemporary style.",
      },
      {
        title: "Landlords & Property Managers",
        desc: `Turn mid-moveout snapshots into clean rental listing photos with pay-as-you-go credit packs (${STARTER_OFFER.summary}).`,
      },
    ],
    faqs: [
      {
        q: "Will removing furniture distort my walls or windows?",
        a: "No. Strict preservation locks room geometry, windows, doors, and floor perspective while reconstructing clean surfaces behind removed items.",
      },
      {
        q: "Can I restage the room right after removing furniture?",
        a: "Yes. Download the decluttered image and re-upload it in Virtual Staging or Room Redesign mode.",
      },
      {
        q: "Are commercial MLS rights included?",
        a: "Yes. All paid credit packs include commercial usage rights for real estate marketing.",
      },
    ],
  },

  "floor-plan-to-3d": {
    slug: "floor-plan-to-3d",
    breadcrumbLabel: "Floor Plan to 3D AI",
    mode: "room",
    initialSpaceType: "Living Room",
    initialCustomPrompt:
      "Convert this 2D architectural floor plan or blueprint into a crisp, photorealistic 3D isometric cutaway architectural rendering with realistic wood flooring, modern furniture, kitchen fixtures, natural shadows, and clean white background. Preserve exact room layout, wall proportions, and door openings.",
    seoTitle: "Floor Plan to 3D AI — Convert 2D Blueprints to 3D Renders",
    seoDescription:
      "Upload any 2D floor plan or sketch and convert it into a photorealistic 3D architectural rendering with AI. Fast, affordable one-time credit packs.",
    badge: "2D Floor Plan to 3D Render · Architectural Cutaway Visualization",
    h1: "Convert Any 2D Floor Plan to 3D with AI",
    lead: "Upload a 2D floor plan, blueprint, or hand-drawn sketch and instantly render a furnished 3D architectural cutaway with realistic flooring, furniture scale, and natural shadows.",
    directAnswer: `AI Room Design Pro's Floor Plan to 3D AI tool transforms flat 2D floor plans into photorealistic 3D furnished renderings in seconds—ideal for real estate listings, architects, and homeowners. One-time credit packs start at ${STARTER_OFFER.summary}.`,
    useCases: [
      {
        title: "Real Estate Marketing & Pre-Construction",
        desc: "Turn black-and-white listing floor plans into vibrant 3D furnished cutaways that buyers understand immediately.",
      },
      {
        title: "Homeowners & ADU Planning",
        desc: "Visualize furniture flow, kitchen island clearance, and room proportions from your architect's 2D PDF screenshot.",
      },
      {
        title: "Fast Concept Presentations",
        desc: `Skip hours of 3D modeling for early concepts. One-time credit packs start at ${STARTER_OFFER.summary}.`,
      },
    ],
    faqs: [
      {
        q: "What file types work for Floor Plan to 3D?",
        a: "Upload any clear JPG, PNG, or WebP screenshot of a 2D floor plan, CAD drawing, or clean sketch.",
      },
      {
        q: "Are 3D renders suitable as licensed engineering blueprints?",
        a: "No—renders are conceptual architectural visualizations for marketing and planning. Always rely on licensed drawings for construction.",
      },
      {
        q: "Is there a monthly subscription?",
        a: `No. Pay once for a credit pack starting at ${STARTER_OFFER.summary}, valid for 365 days.`,
      },
    ],
  },

  "ai-flooring-design": {
    slug: "ai-flooring-design",
    breadcrumbLabel: "AI Flooring Design",
    mode: "room",
    initialSpaceType: "Living Room",
    initialCustomPrompt:
      "Replace ONLY the floor surface with realistic wide-plank light white oak hardwood flooring (or user-specified tile/LVP) with accurate grain reflections and furniture contact shadows. Strictly keep all existing walls, furniture, cabinets, windows, and lighting unchanged.",
    seoTitle: "AI Flooring Design & Visualizer — Preview Hardwood, Tile & LVP",
    seoDescription:
      "Upload a photo of your room to preview new hardwood, herringbone, LVP, or porcelain tile flooring with AI while keeping your furniture and walls intact.",
    badge: "AI Flooring Visualizer · Hardwood, Herringbone, LVP & Tile",
    h1: "AI Flooring Design Visualizer from Your Room Photo",
    lead: "See how wide-plank white oak, warm walnut herringbone, matte porcelain tile, or luxury vinyl plank looks inside your real room—before buying a single box of flooring.",
    directAnswer: `AI Room Design Pro's AI Flooring Design visualizer replaces only your room's floor surface with realistic wood, tile, or stone textures while keeping furniture, cabinets, and natural shadows intact. One-time credit packs start at ${STARTER_OFFER.summary}.`,
    useCases: [
      {
        title: "Carpet-to-Hardwood Conversions",
        desc: "Preview replacing dated beige carpet with natural white oak, honey oak, or smoked walnut planks.",
      },
      {
        title: "Kitchen & Bath Tile Comparisons",
        desc: "Compare herringbone wood, checkerboard marble, and large-format matte porcelain tile against your real cabinets.",
      },
      {
        title: "Flooring Showrooms & Installers",
        desc: "Help indecisive homeowners lock in plank tone and direction on the spot.",
      },
    ],
    faqs: [
      {
        q: "Will the AI keep my existing sofa and kitchen cabinets?",
        a: "Yes. With Strict preservation and our flooring-only prompt, your furniture and walls remain intact while only the floor updates.",
      },
      {
        q: "Can I specify herringbone oak or gray LVP?",
        a: "Yes. Edit the prefilled prompt to specify any wood species, tile size, or grout tone.",
      },
      {
        q: "How much does it cost?",
        a: `One-time credit packs start at ${STARTER_OFFER.summary} with zero subscription traps.`,
      },
    ],
  },

  "ai-christmas-room-decor": {
    slug: "ai-christmas-room-decor",
    breadcrumbLabel: "AI Christmas Room Decor",
    mode: "room",
    initialSpaceType: "Living Room",
    initialCustomPrompt:
      "Decorate this exact room for Christmas with a lush lit Christmas tree, warm twinkling fairy lights, pine garland with ornaments on the mantel or shelves, cozy plaid throws, and soft golden holiday glow. Strictly keep all existing walls, windows, and main furniture layout intact.",
    seoTitle: "AI Christmas Room Decor — Decorate Your Room Photo for the Holidays",
    seoDescription:
      "Upload a photo of your living room, porch, or house exterior and preview festive AI Christmas decorations, trees, garlands, and warm holiday lights in seconds.",
    badge: "AI Holiday & Christmas Decorator · Trees, Garlands & Warm Lights",
    h1: "AI Christmas Room Decor from Your Own Photo",
    lead: "Upload a photo of your living room, fireplace mantel, or front porch to preview cozy Christmas trees, twinkling warm lights, pine garlands, and festive holiday styling.",
    directAnswer: `AI Room Design Pro's AI Christmas Room Decor tool adds photorealistic Christmas trees, garlands, wreaths, and warm twinkling holiday lights directly onto your real room or porch photo. One-time credit packs start at ${STARTER_OFFER.summary}.`,
    useCases: [
      {
        title: "Living Room & Fireplace Styling",
        desc: "Preview classic red-and-gold, Nordic minimalist white, or cozy Ralph Lauren tartan holiday themes before buying decor.",
      },
      {
        title: "Holiday Cards & Social Posts",
        desc: "Create warm, magazine-worthy festive room transformations from your real home photo.",
      },
      {
        title: "Airbnb & Boutique Hotel Seasonal Prep",
        desc: "Plan tasteful holiday decor placements that elevate winter guest photos.",
      },
    ],
    faqs: [
      {
        q: "Can I decorate my front porch or house exterior for Christmas too?",
        a: "Yes! Switch the studio tab to Exterior and upload your house photo to preview roofline lights, wreaths, and porch garlands.",
      },
      {
        q: "Will my real furniture and walls stay the same?",
        a: "Yes. Strict mode preserves your room layout while layering realistic holiday decor and warm ambient lighting.",
      },
      {
        q: "Is this a recurring subscription?",
        a: `No—ideal for seasonal projects. Buy a one-time pack starting at ${STARTER_OFFER.summary} with zero auto-renewal.`,
      },
    ],
  },

  "roomgpt-alternative": {
    slug: "roomgpt-alternative",
    breadcrumbLabel: "RoomGPT Alternative",
    mode: "room",
    initialSpaceType: "Living Room",
    seoTitle: "RoomGPT Alternative — Pay-Once AI Room, Yard & Staging Studio",
    seoDescription: `Looking for a RoomGPT alternative? AI Room Design Pro offers one-time ${ROOM_PACK_DAYS}-day credit packs from ${STARTER_OFFER.summary} (down to ${PRO_OFFER.perRender}/render), Structure Lock, and Interior, Yard, Staging & Exterior modes.`,
    badge: "RoomGPT Alternative · Pay-Once Credit Packs & 4-Mode Studio",
    h1: "A Pay-Once RoomGPT Alternative for Rooms, Yards & Staging",
    lead: `Exploring alternatives to RoomGPT? Upload any room, backyard, or exterior photo and preview 12+ architectural styles with Strict, Balanced, or Bold Structure Lock — backed by one-time ${ROOM_PACK_DAYS}-day credit packs with no recurring subscription.`,
    directAnswer: `AI Room Design Pro is a pay-as-you-go RoomGPT alternative built for homeowners, Airbnb hosts, and real estate agents who want flexible one-time credit packs instead of recurring subscriptions. Packs start at ${STARTER_OFFER.summary} (down to ${PRO_OFFER.perRender} per render on the Pro Studio Pack), stay valid for ${ROOM_PACK_DAYS} days, and include Interior Room, Yard & Garden, Virtual Staging, and House Exterior modes in one studio.`,
    useCases: [
      {
        title: `Pay Once, Keep Credits for ${ROOM_PACK_DAYS} Days`,
        desc: `Buy a one-time pack starting at ${STARTER_OFFER.summary} — or as low as ${PRO_OFFER.perRender} per render on the Pro Studio Pack. Credits remain valid for ${ROOM_PACK_DAYS} days with no auto-renewal.`,
      },
      {
        title: "Structure Lock for True Room Proportions",
        desc: "Switch between Strict, Balanced, and Bold Structure Lock to preserve your real walls, windows, doors, and camera angle while testing Modern Minimalist, Japandi, Scandinavian, and 9 more curated styles.",
      },
      {
        title: "Four Design Modes + Commercial & MLS Rights",
        desc: "Use one shared credit balance across Interior Room redesign, Yard & Garden landscaping, Virtual Staging, and House Exterior visualization — with commercial and MLS listing rights included on paid packs.",
      },
    ],
    faqs: [
      {
        q: "Why consider AI Room Design Pro as a RoomGPT alternative?",
        a: `RoomGPT helped popularize instant AI room makeovers, and many homeowners and agents also look for pay-once pricing, adjustable layout preservation, and outdoor modes in the same workflow. AI Room Design Pro combines Structure Lock (Strict, Balanced, Bold), four built-in modes (Interior, Yard & Garden, Virtual Staging, and House Exterior), and one-time credit packs valid for ${ROOM_PACK_DAYS} days.`,
      },
      {
        q: "Do I need a monthly subscription to use AI Room Design Pro?",
        a: `No. Every pack is a one-time purchase with no auto-renewal — starting at ${STARTER_OFFER.summary} and scaling down to ${PRO_OFFER.perRender} per render on the Pro Studio Pack (${PRO_OFFER.summary}). ${TRIAL_TERMS}`,
      },
      {
        q: "Can I redesign backyards, house exteriors, and empty listings too?",
        a: "Yes. Switch between Interior Room, Yard & Garden, Virtual Staging, and House Exterior tabs in the studio using the same credit balance, and use paid renders commercially for MLS listings, Airbnb, or client proposals.",
      },
      {
        q: "How does Structure Lock keep my windows and walls accurate?",
        a: "Strict and Balanced Structure Lock anchor your existing walls, window frames, doorways, and perspective while updating furniture, flooring, paint, lighting, and decor — helping your previews stay realistic for your actual space.",
      },
    ],
  },

  "interior-ai-alternative": {
    slug: "interior-ai-alternative",
    breadcrumbLabel: "Interior AI Alternative",
    mode: "room",
    initialSpaceType: "Living Room",
    seoTitle: "Interior AI Alternative — No-Subscription AI Interior & Staging Studio",
    seoDescription: `Comparing Interior AI alternatives? AI Room Design Pro offers pay-once ${ROOM_PACK_DAYS}-day credit packs from ${STARTER_OFFER.summary} (down to ${PRO_OFFER.perRender}/render), Structure Lock, and 4 modes including Virtual Staging & Landscape.`,
    badge: `Interior AI Alternative · No Subscription · ${ROOM_PACK_DAYS}-Day Credits`,
    h1: "An Interior AI Alternative Without Monthly Subscriptions",
    lead: `Looking for an Interior AI alternative for home remodels, virtual staging, or outdoor concepts? Pay once for ${ROOM_PACK_DAYS}-day credits, preserve your exact room layout with Structure Lock, and switch seamlessly between interiors, yards, staging, and exteriors.`,
    directAnswer: `AI Room Design Pro is a practical Interior AI alternative designed for projects where a recurring subscription is unnecessary. One-time credit packs start at ${STARTER_OFFER.summary} (as low as ${PRO_OFFER.perRender} per render on the Pro Studio Pack), remain valid for ${ROOM_PACK_DAYS} days, include commercial and MLS listing rights on paid packs, and cover Interior Room, Yard & Garden, Virtual Staging, and House Exterior modes in one studio.`,
    useCases: [
      {
        title: "One-Time Packs Built for Real Project Cycles",
        desc: `Remodeling a room or staging listings rarely calls for year-round recurring billing. Start with ${STARTER_OFFER.summary} or scale down to ${PRO_OFFER.perRender} per render on the Pro Studio Pack — all valid for ${ROOM_PACK_DAYS} days.`,
      },
      {
        title: "Strict, Balanced & Bold Structure Lock",
        desc: "Control how closely each redesign follows your original photo. Keep exact walls, windows, and room geometry intact when comparing furniture, flooring, paint, and lighting ideas.",
      },
      {
        title: "Indoors, Outdoors & MLS Virtual Staging Together",
        desc: "Move from bedroom and kitchen redesigns to backyard landscaping, house exteriors, and empty-room virtual staging without switching tools. Paid packs include commercial and MLS rights.",
      },
    ],
    faqs: [
      {
        q: "When is AI Room Design Pro a good Interior AI alternative?",
        a: `Interior AI is widely known for AI interior rendering workflows. AI Room Design Pro is a strong alternative if you prefer one-time credit packs valid for ${ROOM_PACK_DAYS} days instead of a monthly subscription, want adjustable Structure Lock modes (Strict, Balanced, Bold), or need Interior, Yard & Garden, Virtual Staging, and House Exterior tools under one credit balance.`,
      },
      {
        q: "How much does each render cost on AI Room Design Pro?",
        a: `Each render costs 10 credits. Starter Pack is ${STARTER_OFFER.summary} (${STARTER_OFFER.perRender} per render), Standard Pack is ${STANDARD_OFFER.summary} (${STANDARD_OFFER.perRender} per render), and Pro Studio Pack is ${PRO_OFFER.summary} (${PRO_OFFER.perRender} per render). ${TRIAL_TERMS}`,
      },
      {
        q: "Are paid renders cleared for MLS listings and commercial client work?",
        a: "Yes. Every paid credit pack includes high-resolution downloads with full commercial and MLS listing usage rights, suitable for real estate agents, Airbnb hosts, designers, and contractors.",
      },
      {
        q: "Can I test the studio before buying a credit pack?",
        a: `Yes. ${TRIAL_TERMS} You can upload your own room photo or preview the built-in sample spaces directly in the studio above.`,
      },
    ],
  },

  "ai-floor-plan-generator": {
    slug: "ai-floor-plan-generator",
    breadcrumbLabel: "AI Floor Plan Generator",
    mode: "room",
    initialSpaceType: "Living Room",
    initialCustomPrompt:
      "Generate a crisp, furnished 3D top-down architectural floor plan visualization from this sketch, 2D layout, or room photo. Show realistic wood flooring, sofa, dining, kitchen island, bedroom zones, clean walls, and natural lighting on a clean neutral architectural background while preserving overall room proportions.",
    seoTitle: "AI Floor Plan Generator — 2D Sketch to 3D Furnished Layouts",
    seoDescription: `Turn hand-drawn sketches, 2D blueprints, or room ideas into furnished 3D floor plan visualizations with AI. One-time credit packs from ${STARTER_OFFER.summary}, no subscription.`,
    badge: `AI Floor Plan Generator · 2D & 3D Layouts · No Subscription`,
    h1: "AI Floor Plan Generator for 2D & 3D Room Layouts",
    lead: `Upload a rough hand-drawn sketch, existing 2D blueprint, or room photo and generate a photorealistic furnished 3D floor plan layout in seconds—pay once for ${ROOM_PACK_DAYS}-day credits with zero subscription trap.`,
    directAnswer: `AI Room Design Pro's AI Floor Plan Generator transforms sketches, 2D floor plans, and room layouts into realistic furnished 3D architectural visualizations in seconds. Unlike monthly SaaS tools, one-time credit packs start at ${STARTER_OFFER.summary} (down to ${PRO_OFFER.perRender} per render), stay valid for ${ROOM_PACK_DAYS} days, and include commercial usage rights.`,
    useCases: [
      {
        title: "Homeowners, Renovators & ADU Planning",
        desc: "Test open-concept kitchen layouts, bedroom proportions, and furniture flow from a quick paper sketch before paying an architect.",
      },
      {
        title: "Real Estate Listings & Marketing Cutaways",
        desc: "Convert flat black-and-white listing floor plans into vibrant 3D furnished layouts that help buyers grasp space immediately.",
      },
      {
        title: "One-Time Credits Built for Real Projects",
        desc: `Skip recurring monthly CAD subscriptions. Start at ${STARTER_OFFER.summary} (${STARTER_OFFER.perRender}/render) and use credits anytime over ${ROOM_PACK_DAYS} days.`,
      },
    ],
    faqs: [
      {
        q: "What can I upload to the AI Floor Plan Generator?",
        a: "Upload a clean photo of a hand-drawn floor plan sketch, a 2D blueprint screenshot (JPG, PNG, or WebP), or an existing room photo to visualize furnished layout concepts.",
      },
      {
        q: "Are AI-generated floor plans licensed construction blueprints?",
        a: "No. Outputs are conceptual 3D floor plan visualizations for space planning, client presentations, and property marketing—always use a licensed architect or engineer for permit drawings.",
      },
      {
        q: "Do I need a monthly subscription to generate floor plans?",
        a: `No. Pay once for a credit pack starting at ${STARTER_OFFER.summary} (valid for ${ROOM_PACK_DAYS} days). ${TRIAL_TERMS}`,
      },
    ],
  },

  "ai-room-decorator": {
    slug: "ai-room-decorator",
    breadcrumbLabel: "AI Room Decorator",
    mode: "room",
    initialSpaceType: "Living Room",
    initialCustomPrompt:
      "Redecorate this room with cohesive designer furniture, layered warm lighting, area rug, wall art, curtains, and curated decor accessories while strictly preserving existing walls, windows, ceiling height, and room layout.",
    seoTitle: "AI Room Decorator — Instant Room Decorating from a Photo",
    seoDescription: `Upload any room photo and test 12+ interior decorating styles in seconds with our AI Room Decorator. Structure-preserving results and one-time credit packs from ${STARTER_OFFER.summary}.`,
    badge: "AI Room Decorator · 12+ Designer Styles · Structure Lock",
    h1: "AI Room Decorator: Restyle Any Room from a Photo",
    lead: "Snap a photo of your bedroom, living room, apartment, or dining space and preview complete decorating makeovers—rugs, wall colors, lighting, curtains, and art—while keeping your real walls and windows intact.",
    directAnswer: `AI Room Design Pro's AI Room Decorator lets renters, homeowners, and hosts upload a single room photo to preview photorealistic decorating ideas across 12+ curated styles while keeping exact room geometry unchanged. One-time credit packs start at ${STARTER_OFFER.summary} with no monthly subscription.`,
    useCases: [
      {
        title: "Renter-Friendly & Budget Makeovers",
        desc: "Preview how new rugs, curtains, lamps, throw pillows, and accent walls transform your apartment without touching permanent walls.",
      },
      {
        title: "Compare 12+ Interior Decorating Styles",
        desc: "Test Japandi, Modern Minimalist, Scandinavian, Mid-Century Modern, Coastal, and Luxury Contemporary side by side on your exact space.",
      },
      {
        title: "Airbnb & Short-Term Rental Refresh",
        desc: "Plan high-impact decor upgrades that boost listing click-through rates before ordering a single piece of furniture.",
      },
    ],
    faqs: [
      {
        q: "Will the AI Room Decorator keep my room's real windows and doors?",
        a: "Yes. Enable Strict or Balanced Structure Lock to preserve your walls, windows, door frames, and camera perspective while refreshing furniture and decor.",
      },
      {
        q: "How much does the AI Room Decorator cost?",
        a: `One-time credit packs start at ${STARTER_OFFER.summary} (${STARTER_OFFER.perRender}/render) and scale down to ${PRO_OFFER.perRender}/render on the Pro Studio Pack—valid for ${ROOM_PACK_DAYS} days with no subscription. ${TRIAL_TERMS}`,
      },
      {
        q: "Can I decorate bedrooms, living rooms, and home offices?",
        a: "Yes. Choose any room type and style preset above, or add custom instructions for specific colors, materials, or lighting moods.",
      },
    ],
  },

  "ai-furniture-placement": {
    slug: "ai-furniture-placement",
    breadcrumbLabel: "AI Furniture Placement",
    mode: "room",
    initialSpaceType: "Living Room",
    initialCustomPrompt:
      "Rearrange and place well-proportioned modern furniture (sofa, accent chairs, coffee table, rug, shelving, and lighting) into an optimal functional layout for this room. Strictly preserve all existing walls, windows, flooring, ceiling, and architectural structure.",
    seoTitle: "AI Furniture Placement — Rearrange & Preview Room Layouts",
    seoDescription: `Test new furniture arrangements in your real room photo with AI Furniture Placement. Keep your walls and windows unchanged while comparing layouts with one-time credit packs from ${STARTER_OFFER.summary}.`,
    badge: "AI Furniture Placement · Keep Walls Intact · Smart Layouts",
    h1: "AI Furniture Placement Tool for Real Room Photos",
    lead: "Unsure where the sectional, dining table, or bed fits best? Upload a photo of your empty or furnished room to test realistic furniture placement and traffic flow—without moving heavy pieces first.",
    directAnswer: `AI Room Design Pro's AI Furniture Placement tool helps homeowners, renters, and stagers test realistic furniture arrangements directly inside their real room photo while preserving walls, windows, and flooring. One-time credit packs start at ${STARTER_OFFER.summary} with zero subscription.`,
    useCases: [
      {
        title: "Rearrange Awkward or Small Rooms",
        desc: "Compare sectional vs. sofa-and-accent-chair layouts in narrow living rooms, open-concept spaces, or compact bedrooms.",
      },
      {
        title: "Preview Before Buying New Furniture",
        desc: "Check visual scale, rug sizing, and walking clearance in your actual room photo before ordering large pieces online.",
      },
      {
        title: "Virtual Staging for Empty Listings",
        desc: "Turn bare floors into balanced, buyer-ready furniture layouts with commercial and MLS usage rights included on paid packs.",
      },
    ],
    faqs: [
      {
        q: "Does AI Furniture Placement change my walls or windows?",
        a: "No. Use Strict Structure Lock to keep your room's exact walls, windows, doorways, and perspective intact while testing different furniture layouts.",
      },
      {
        q: "Can I use it on both empty rooms and already-furnished rooms?",
        a: "Yes. Upload an empty room to test new furniture layouts, or upload a furnished room to preview a cleaner, rearranged layout.",
      },
      {
        q: "Is there a recurring subscription?",
        a: `No. One-time credit packs start at ${STARTER_OFFER.summary} and remain valid for ${ROOM_PACK_DAYS} days. ${TRIAL_TERMS}`,
      },
    ],
  },
};

export const TOOL_LANDING_SLUGS = Object.keys(TOOL_LANDINGS);
