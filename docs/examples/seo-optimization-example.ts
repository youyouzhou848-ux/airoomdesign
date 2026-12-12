/**
 * SEO 优化页面示例
 * 展示如何为 NanoVideo 创建搜索引擎友好的页面
 */

import { generatePageMetadata, generateBlogMetadata, generateFAQSchema } from "@/lib/seo-metadata";

// ============================================================================
// 示例 1: 首页元数据
// ============================================================================

export const metadata = generatePageMetadata({
  title: "AI 视频生成 - Sora 2、Veo 3.1 一键生成高质量视频",
  description: "NanoVideo 是专业的 AI 视频生成平台，支持 Sora 2、Veo 3.1、Wan 2.6 等先进模型。输入文字或上传图片，几秒钟即可生成专业级视频。免费试用，操作简单。",
  path: "/",
  keywords: [
    "AI 视频生成器",
    "Sora 2 中文版",
    "Veo 3.1 教程",
    "免费 AI 视频",
  ],
  ogImage: "/images/og-home.png",
});

// ============================================================================
// 示例 2: 模型介绍页面元数据
// ============================================================================

export function generateModelPageMetadata(modelName: string) {
  return generatePageMetadata({
    title: `${modelName} 视频生成 - 功能介绍与使用教程`,
    description: `了解 ${modelName} 的强大功能，查看使用教程和示例视频。NanoVideo 支持 ${modelName} 文本生成视频、图片生成视频等多种创作方式。`,
    path: `/models/${modelName.toLowerCase()}`,
    keywords: [
      `${modelName} 教程`,
      `${modelName} 使用指南`,
      `${modelName} 价格`,
      `${modelName} 示例`,
    ],
    ogImage: `/images/og-${modelName.toLowerCase()}.png`,
  });
}

// ============================================================================
// 示例 3: 博客文章元数据
// ============================================================================

export const blogPostMetadata = generateBlogMetadata({
  title: "Sora 2 完全使用指南：从入门到精通",
  description: "详细介绍 Sora 2 的所有功能，包括文本生成视频、图片生成视频、参数设置技巧、提示词优化方法等。附带大量实例和最佳实践。",
  path: "/blog/sora-2-complete-guide",
  publishDate: "2025-01-31T10:00:00Z",
  modifiedDate: "2025-01-31T10:00:00Z",
  tags: ["Sora 2", "教程", "AI 视频生成", "使用指南"],
  author: "NanoVideo Team",
  ogImage: "/images/blog/sora-2-guide.png",
});

// ============================================================================
// 示例 4: FAQ 结构化数据
// ============================================================================

const faqSchema = generateFAQSchema([
  {
    question: "NanoVideo 是免费的吗？",
    answer: "NanoVideo 采用积分制。新用户注册即可获得免费积分，可以体验基础功能。之后可以根据需要购买积分包或订阅会员。",
  },
  {
    question: "生成一个视频需要多长时间？",
    answer: "通常情况下，视频生成需要 3-8 分钟。具体时间取决于视频时长、分辨率以及当前服务器负载情况。",
  },
  {
    question: "支持哪些视频格式？",
    answer: "我们支持 MP4 格式输出，分辨率最高可达 1080P。支持 16:9（横屏）和 9:16（竖屏）两种宽高比。",
  },
  {
    question: "如何提高视频生成质量？",
    answer: "建议：1）使用详细准确的提示词；2）选择合适的模型；3）上传高质量的参考图片（图生视频）；4）合理设置视频时长。",
  },
]);

// 在页面中使用：
export default function FAQPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* 页面内容 */}
      <div>
        <h1>常见问题</h1>
        {/* FAQ 内容 */}
      </div>
    </>
  );
}

// ============================================================================
// 示例 5: 产品对比页面
// ============================================================================

export const comparisonPageMetadata = generatePageMetadata({
  title: "Sora 2 vs Veo 3.1 vs Wan 2.6 - AI 视频生成模型对比",
  description: "详细对比 Sora 2、Veo 3.1、Wan 2.6 三大 AI 视频生成模型的功能、价格、质量、速度等差异，帮助您选择最适合的模型。",
  path: "/compare-models",
  keywords: [
    "Sora 2 vs Veo 3.1",
    "AI 视频模型对比",
    "哪个视频生成模型好",
    "NanoVideo 模型选择",
  ],
});

// ============================================================================
// 示例 6: 案例/作品展示页面
// ============================================================================

export function showcasePageMetadata(showcaseTitle: string) {
  return generatePageMetadata({
    title: `${showcaseTitle} - NanoVideo 优秀作品展示`,
    description: `查看由 NanoVideo 用户创作的精彩视频作品。${showcaseTitle} 展示了 AI 视频生成的无限可能，获取灵感并开始您的创作之旅。`,
    path: `/showcase/${encodeURIComponent(showcaseTitle)}`,
    keywords: [
      "AI 视频作品",
      "视频创作案例",
      "Sora 2 示例",
      "AI 创作灵感",
    ],
  });
}

// ============================================================================
// SEO 最佳实践提示
// ============================================================================

/**
 * ✅ SEO 优化清单：
 *
 * 1. 每个页面都有唯一的 title 和 description
 * 2. Title 长度控制在 50-60 个字符
 * 3. Description 长度控制在 150-160 个字符
 * 4. 使用关键词，但避免堆砌
 * 5. 所有图片都有 alt 属性
 * 6. URL 结构清晰、语义化
 * 7. 内部链接合理分布
 * 8. 移动端友好
 * 9. 页面加载速度快
 * 10. 使用结构化数据（Schema.org）
 * 11. 添加 sitemap.xml
 * 12. 配置 robots.txt
 *
 * 📝 内容策略：
 *
 * 1. 定期发布高质量博客文章
 * 2. 创建模型使用教程
 * 3. 分享用户案例和作品
 * 4. 制作视频教程
 * 5. 建立 FAQ 页面
 * 6. 撰写模型对比文章
 * 7. 发布行业新闻和见解
 *
 * 🔗 外链建设：
 *
 * 1. 在社交媒体分享内容
 * 2. 参与 AI 视频生成社区讨论
 * 3. 与相关博客交换链接
 * 4. 发布客座文章
 * 5. 创建可分享的资源（如模板、教程）
 */
