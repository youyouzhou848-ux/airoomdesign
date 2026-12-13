import { MetadataRoute } from "next";
import { i18n } from "@/config/i18n-config";

const ROUTES: {
  path: string;
  priority: number;
  changeFrequency: "daily" | "weekly" | "monthly";
}[] = [
  { path: "", priority: 1.0, changeFrequency: "daily" },
  { path: "ai-landscape-design", priority: 0.95, changeFrequency: "daily" },
  { path: "ai-virtual-staging", priority: 0.9, changeFrequency: "weekly" },
  { path: "ai-exterior-design", priority: 0.85, changeFrequency: "weekly" },
  { path: "ai-kitchen-design", priority: 0.9, changeFrequency: "weekly" },
  { path: "ai-bathroom-design", priority: 0.9, changeFrequency: "weekly" },
  { path: "ai-living-room-design", priority: 0.9, changeFrequency: "weekly" },
  { path: "ai-bedroom-design", priority: 0.9, changeFrequency: "weekly" },
  { path: "ai-backyard-design", priority: 0.9, changeFrequency: "weekly" },
  { path: "ai-front-yard-design", priority: 0.85, changeFrequency: "weekly" },
  { path: "ai-patio-design", priority: 0.85, changeFrequency: "weekly" },
  { path: "ai-deck-design", priority: 0.85, changeFrequency: "weekly" },
  { path: "exterior-paint-visualizer", priority: 0.85, changeFrequency: "weekly" },
  { path: "ai-furniture-removal", priority: 0.85, changeFrequency: "weekly" },
  { path: "floor-plan-to-3d", priority: 0.85, changeFrequency: "weekly" },
  { path: "ai-flooring-design", priority: 0.85, changeFrequency: "weekly" },
  { path: "ai-christmas-room-decor", priority: 0.8, changeFrequency: "weekly" },
  { path: "room-styles", priority: 0.8, changeFrequency: "weekly" },
  { path: "pricing", priority: 0.9, changeFrequency: "weekly" },
  { path: "faq", priority: 0.7, changeFrequency: "weekly" },
  { path: "about", priority: 0.5, changeFrequency: "monthly" },
  { path: "privacy-policy", priority: 0.3, changeFrequency: "monthly" },
  { path: "terms-of-service", priority: 0.3, changeFrequency: "monthly" },
  { path: "acceptable-use-policy", priority: 0.3, changeFrequency: "monthly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "https://airoomdesign.pro";
  const lastModified = new Date();
  const result: MetadataRoute.Sitemap = [];

  for (const route of ROUTES) {
    for (const locale of i18n.locales) {
      const localePath = locale === i18n.defaultLocale ? "" : `/${locale}`;
      const url = `${baseUrl}${localePath}${route.path ? `/${route.path}` : ""}`;
      result.push({
        url,
        lastModified,
        changeFrequency: route.changeFrequency,
        priority: route.priority,
      });
    }
  }

  return result;
}
