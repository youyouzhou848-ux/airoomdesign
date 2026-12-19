import { MetadataRoute } from "next";

const ROUTES: {
  path: string;
  priority: number;
  changeFrequency: "daily" | "weekly" | "monthly";
}[] = [
  { path: "", priority: 1.0, changeFrequency: "daily" },
  { path: "ai-landscape-design", priority: 0.95, changeFrequency: "daily" },
  { path: "ai-virtual-staging", priority: 0.9, changeFrequency: "weekly" },
  { path: "virtual-staging-for-realtors", priority: 0.9, changeFrequency: "weekly" },
  { path: "airbnb-room-makeover-ai", priority: 0.9, changeFrequency: "weekly" },
  { path: "ai-exterior-design", priority: 0.85, changeFrequency: "weekly" },
  { path: "ai-kitchen-design", priority: 0.9, changeFrequency: "weekly" },
  { path: "ai-bathroom-design", priority: 0.9, changeFrequency: "weekly" },
  { path: "ai-living-room-design", priority: 0.9, changeFrequency: "weekly" },
  { path: "ai-bedroom-design", priority: 0.9, changeFrequency: "weekly" },
  { path: "ai-backyard-design", priority: 0.9, changeFrequency: "weekly" },
  { path: "ai-front-yard-design", priority: 0.85, changeFrequency: "weekly" },
  { path: "ai-patio-design", priority: 0.85, changeFrequency: "weekly" },
  { path: "ai-deck-design", priority: 0.85, changeFrequency: "weekly" },
  { path: "ai-pool-design", priority: 0.9, changeFrequency: "weekly" },
  { path: "exterior-paint-visualizer", priority: 0.85, changeFrequency: "weekly" },
  { path: "ai-furniture-removal", priority: 0.85, changeFrequency: "weekly" },
  { path: "ai-furniture-placement", priority: 0.85, changeFrequency: "weekly" },
  { path: "ai-floor-plan-generator", priority: 0.9, changeFrequency: "weekly" },
  { path: "ai-room-decorator", priority: 0.9, changeFrequency: "weekly" },
  { path: "floor-plan-to-3d", priority: 0.85, changeFrequency: "weekly" },
  { path: "ai-flooring-design", priority: 0.85, changeFrequency: "weekly" },
  { path: "ai-christmas-room-decor", priority: 0.8, changeFrequency: "weekly" },
  { path: "roomgpt-alternative", priority: 0.85, changeFrequency: "weekly" },
  { path: "interior-ai-alternative", priority: 0.85, changeFrequency: "weekly" },
  {
    path: "compare/roomgpt-vs-interior-ai-vs-reimaginehome",
    priority: 0.85,
    changeFrequency: "weekly",
  },
  {
    path: "guides/how-to-prevent-ai-warping-windows-doors",
    priority: 0.8,
    changeFrequency: "monthly",
  },
  {
    path: "guides/ai-virtual-staging-mls-rules-commercial-rights",
    priority: 0.8,
    changeFrequency: "monthly",
  },
  {
    path: "guides/ai-room-design-privacy-photo-deletion",
    priority: 0.75,
    changeFrequency: "monthly",
  },
  {
    path: "guides/best-ai-kitchen-design-tools",
    priority: 0.85,
    changeFrequency: "weekly",
  },
  {
    path: "guides/best-ai-bathroom-design-tools",
    priority: 0.85,
    changeFrequency: "weekly",
  },
  {
    path: "guides/ai-house-paint-color-visualizer",
    priority: 0.85,
    changeFrequency: "weekly",
  },
  {
    path: "guides/best-ai-landscape-design-apps-2026",
    priority: 0.85,
    changeFrequency: "weekly",
  },
  { path: "room-styles", priority: 0.8, changeFrequency: "weekly" },
  { path: "pricing", priority: 0.9, changeFrequency: "weekly" },
  { path: "faq", priority: 0.7, changeFrequency: "weekly" },
  { path: "about", priority: 0.5, changeFrequency: "monthly" },
  { path: "privacy-policy", priority: 0.3, changeFrequency: "monthly" },
  { path: "terms-of-service", priority: 0.3, changeFrequency: "monthly" },
  { path: "acceptable-use-policy", priority: 0.3, changeFrequency: "monthly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  // The /zh routes share the English page content. Keep only canonical URLs.
  return ROUTES.map(({ path, changeFrequency, priority }) => ({
    url: `https://www.airoomdesign.pro/${path}`,
    changeFrequency,
    priority,
  }));
}
