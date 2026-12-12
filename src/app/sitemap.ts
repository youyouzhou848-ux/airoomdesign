import { MetadataRoute } from "next";
import { i18n } from "@/config/i18n-config";

/**
 * 静态路由清单(2026-12-09 修复)
 *
 * 原实现运行时递归扫描 src/app/[locale] 目录,但 Vercel 生产环境不部署源码目录,
 * ISR 每小时重验证时扫描结果为空,导致线上 sitemap.xml 变成空 <urlset>。
 * 现改为静态清单:新增公开页面时在下方 ROUTES 追加一条即可。
 *
 * 不收录:admin/*、login、register、settings、my-creations(登录后页面)、blog/[slug](动态文章)。
 */
const ROUTES: {
  path: string;
  priority: number;
  changeFrequency: "daily" | "weekly" | "monthly";
}[] = [
  // 首页与核心转化页
  { path: "", priority: 1.0, changeFrequency: "daily" },
  { path: "pricing", priority: 0.9, changeFrequency: "weekly" },
  { path: "credits", priority: 0.8, changeFrequency: "weekly" },
  // 内容页
  { path: "blog", priority: 0.8, changeFrequency: "weekly" },
  { path: "about", priority: 0.5, changeFrequency: "monthly" },
  { path: "faq", priority: 0.7, changeFrequency: "weekly" },
  { path: "compare", priority: 0.7, changeFrequency: "weekly" },
  { path: "compare/nanovideo-vs-kling", priority: 0.7, changeFrequency: "weekly" },
  { path: "compare/nanovideo-vs-pika", priority: 0.7, changeFrequency: "weekly" },
  { path: "compare/nanovideo-vs-runway", priority: 0.7, changeFrequency: "weekly" },
  // 模型页
  { path: "models", priority: 0.9, changeFrequency: "weekly" },
  { path: "sora-2", priority: 0.8, changeFrequency: "weekly" },
  { path: "veo-3-1", priority: 0.8, changeFrequency: "weekly" },
  { path: "veo-3-1-lite", priority: 0.8, changeFrequency: "weekly" },
  { path: "seedance-2-5", priority: 0.8, changeFrequency: "weekly" },
  { path: "seedance-1-5", priority: 0.7, changeFrequency: "weekly" },
  { path: "kling-4", priority: 0.8, changeFrequency: "weekly" },
  { path: "wan-3", priority: 0.8, changeFrequency: "weekly" },
  { path: "wan-3/image-to-video", priority: 0.8, changeFrequency: "weekly" },
  { path: "wan-2-6", priority: 0.7, changeFrequency: "weekly" },
  // 功能页
  { path: "text-to-video", priority: 0.7, changeFrequency: "weekly" },
  { path: "image-to-video", priority: 0.7, changeFrequency: "weekly" },
  { path: "reference-to-video", priority: 0.7, changeFrequency: "weekly" },
  // 工具页
  { path: "tools/veo-3-1-json-prompt-generator", priority: 0.8, changeFrequency: "weekly" },
  { path: "tools/veo-3-1-start-end-frame-guide", priority: 0.7, changeFrequency: "weekly" },
  // 对比页(2026-12-10 找词补页:11-29 报告配套词)
  { path: "compare/kling-4-vs-seedance-2-5", priority: 0.8, changeFrequency: "weekly" },
  { path: "compare/wan-3-vs-seedance-2-5", priority: 0.8, changeFrequency: "weekly" },
  // 新页(2026-12-10 找词第二轮三押注:money-keywords-nanovideo-r2)
  { path: "flux-3-1-video", priority: 0.8, changeFrequency: "weekly" },
  { path: "happy-wan", priority: 0.8, changeFrequency: "weekly" },
  { path: "compare/happy-wan-vs-prime", priority: 0.8, changeFrequency: "weekly" },
  { path: "gemini-omni-flash", priority: 0.8, changeFrequency: "weekly" },
  { path: "tools/wan-3-prompt-generator", priority: 0.8, changeFrequency: "weekly" },
  // 法务页
  { path: "privacy-policy", priority: 0.3, changeFrequency: "monthly" },
  { path: "terms-of-service", priority: 0.3, changeFrequency: "monthly" },
  { path: "acceptable-use-policy", priority: 0.3, changeFrequency: "monthly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "https://nanovideo.ai";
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
