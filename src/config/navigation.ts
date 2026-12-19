import { PRO_OFFER } from "@/config/room-billing";

export interface NavItem {
  id: string;
  title: string;
  href: string;
  icon?: string;
  badge?: string;
  subtitle?: string;
  requiresAuth?: boolean;
}

export interface NavGroup {
  id: string;
  title?: string;
  items: NavItem[];
}

export const sidebarNavigation: NavGroup[] = [
  {
    id: "studio",
    title: "AI DESIGN STUDIO",
    items: [
      { id: "room", title: "AI Room Design", href: "/", icon: "Sparkles", badge: "Hot" },
      { id: "landscape", title: "AI Landscape Design", href: "/ai-landscape-design", icon: "ImagePlay", badge: "New" },
      { id: "staging", title: "AI Virtual Staging", href: "/ai-virtual-staging", icon: "Type" },
      { id: "exterior", title: "AI Exterior Design", href: "/ai-exterior-design", icon: "Video" },
    ],
  },
  {
    id: "user",
    items: [
      { id: "creations", title: "My Designs", href: "/my-creations", icon: "FolderOpen", requiresAuth: true },
    ],
  },
  {
    id: "account",
    items: [
      { id: "credits", title: "Credits", href: "/credits", icon: "Gem" },
      { id: "settings", title: "Account", href: "/settings", icon: "User", requiresAuth: true },
    ],
  },
];

export const headerInterior = [
  { id: "room", title: "AI Room Design", subtitle: "All indoor rooms from one photo", href: "/", badge: "Popular" },
  { id: "decorator", title: "AI Room Decorator", subtitle: "Restyle decor, rugs, lighting & art", href: "/ai-room-decorator", badge: "New" },
  { id: "living", title: "AI Living Room", subtitle: "Sofas, rugs, lighting & wall palettes", href: "/ai-living-room-design" },
  { id: "kitchen", title: "AI Kitchen Design", subtitle: "Cabinets, islands & backsplashes", href: "/ai-kitchen-design" },
  { id: "bathroom", title: "AI Bathroom Design", subtitle: "Vanities, walk-in showers & tile", href: "/ai-bathroom-design" },
  { id: "bedroom", title: "AI Bedroom Design", subtitle: "Cozy & luxury bedroom makeovers", href: "/ai-bedroom-design" },
  { id: "flooring", title: "AI Flooring Design", subtitle: "Preview hardwood, tile & LVP", href: "/ai-flooring-design" },
];

export const headerOutdoor = [
  { id: "landscape", title: "AI Landscape Design", subtitle: "Complete backyard & garden makeovers", href: "/ai-landscape-design", badge: "Hot" },
  { id: "backyard", title: "AI Backyard Design", subtitle: "Pavers, lawns & outdoor lounges", href: "/ai-backyard-design" },
  { id: "pool", title: "AI Pool Design", subtitle: "Plunge pools, coping & pool decks", href: "/ai-pool-design", badge: "New" },
  { id: "patio", title: "AI Patio & Deck", subtitle: "Pergolas, fire pits & stone seating", href: "/ai-patio-design" },
  { id: "exterior", title: "AI House Exterior", subtitle: "Facade, siding & curb appeal restyle", href: "/ai-exterior-design" },
  { id: "paint", title: "Exterior Paint Visualizer", subtitle: "Test siding & trim colors on your house", href: "/exterior-paint-visualizer" },
];

export const headerRealEstate = [
  { id: "staging", title: "AI Virtual Staging", subtitle: "Furnish empty listing photos in seconds", href: "/ai-virtual-staging", badge: "MLS" },
  { id: "realtors", title: "Virtual Staging for Realtors", subtitle: `Structure-preserving staging · from ${PRO_OFFER.perRender}/photo`, href: "/virtual-staging-for-realtors", badge: "Pro" },
  { id: "airbnb", title: "Airbnb Room Makeover", subtitle: "Preview upgrades before buying furniture", href: "/airbnb-room-makeover-ai" },
  { id: "declutter", title: "AI Furniture Removal", subtitle: "Clear cluttered rooms before staging", href: "/ai-furniture-removal" },
  { id: "placement", title: "AI Furniture Placement", subtitle: "Test room layouts keeping walls intact", href: "/ai-furniture-placement", badge: "New" },
  { id: "floorplan-gen", title: "AI Floor Plan Generator", subtitle: "Turn 2D sketches into 3D layouts", href: "/ai-floor-plan-generator", badge: "Hot" },
  { id: "floorplan", title: "Floor Plan to 3D AI", subtitle: "Convert 2D blueprints into 3D renders", href: "/floor-plan-to-3d" },
  { id: "styles", title: "Explore 12+ Styles", subtitle: "Japandi, Minimalist, Coastal & more", href: "/room-styles" },
];

// Kept for backward compatibility with any external imports
export const headerModels = [
  { id: "room", title: "AI Room Design", subtitle: "Redesign Living Room, Bedroom & Kitchen", href: "/", badge: "Hot" },
  { id: "landscape", title: "AI Landscape Design", subtitle: "Backyard, Patio & Front Yard Generator", href: "/ai-landscape-design", badge: "New" },
  { id: "staging", title: "AI Virtual Staging", subtitle: "Furnish Empty Listings for Real Estate", href: "/ai-virtual-staging" },
  { id: "exterior", title: "AI Exterior Design", subtitle: "Facade, Roof & Curb Appeal Restyle", href: "/ai-exterior-design" },
];

export const headerTools = [
  { id: "styles", title: "12+ Design Styles", href: "/room-styles", icon: "Sparkles" },
  { id: "pricing", title: "One-Time Credit Packs", href: "/pricing", icon: "Gem" },
  { id: "faq", title: "FAQs & Guides", href: "/faq", icon: "Type" },
];

export const userMenuItems: NavItem[] = [
  { id: "creations", title: "My Designs", href: "/my-creations", icon: "FolderOpen", requiresAuth: true },
  { id: "credits", title: "Credits", href: "/credits", icon: "Gem" },
  { id: "settings", title: "Account", href: "/settings", icon: "User", requiresAuth: true },
];
