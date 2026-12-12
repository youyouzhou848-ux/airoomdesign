export interface NavItem {
  id: string;
  title: string;
  href: string;
  icon?: string;
  badge?: string;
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
