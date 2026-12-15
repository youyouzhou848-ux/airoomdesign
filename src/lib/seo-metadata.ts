/**
 * SEO 优化的页面元数据生成器
 * 帮助 AI Room Design Pro 在搜索引擎中获得更好的排名
 */

import { Metadata } from "next";

/**
 * 站点基础信息
 */
const SITE_INFO = {
  name: "AI Room Design Pro",
  url: "https://www.airoomdesign.pro",
  description: "AI interior design, kitchen remodeling, exterior redesign, backyard landscaping, and virtual staging from a single photo.",
  keywords: [
    "AI room design",
    "AI interior design",
    "AI backyard landscaping",
    "AI kitchen design",
    "AI virtual staging",
    "AI exterior redesign",
    "room redesign AI",
    "AI Room Design Pro",
  ],
  author: "AI Room Design Pro Team",
  locale: "en_US",
};

/**
 * 生成页面元数据
 */
export function generatePageMetadata(config: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  ogImage?: string;
  noIndex?: boolean;
}): Metadata {
  const { title, description, path, keywords, ogImage, noIndex } = config;

  const url = `${SITE_INFO.url}${path}`;
  const defaultOgImage = `${SITE_INFO.url}/og-image.png`;
  const allKeywords = [...SITE_INFO.keywords, ...(keywords || [])];

  return {
    title: `${title} | ${SITE_INFO.name}`,
    description,
    keywords: allKeywords.join(", "),
    authors: [{ name: SITE_INFO.author }],
    creator: SITE_INFO.author,
    publisher: SITE_INFO.name,

    // Open Graph / Facebook
    openGraph: {
      type: "website",
      locale: SITE_INFO.locale,
      url,
      title: `${title} | ${SITE_INFO.name}`,
      description,
      siteName: SITE_INFO.name,
      images: [
        {
          url: ogImage || defaultOgImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },

    // Twitter
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${SITE_INFO.name}`,
      description,
      images: [ogImage || defaultOgImage],
      creator: "@airoomdesignpro",
    },

    // Robots
    robots: {
      index: !noIndex,
      follow: !noIndex,
      googleBot: {
        index: !noIndex,
        follow: !noIndex,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },

    // Verification
    verification: {
      // google: "your-google-verification-code",
      // yandex: "your-yandex-verification-code",
    },

    // Links
    alternates: {
      canonical: url,
      languages: {
        "zh-CN": `${SITE_INFO.url}/zh-CN${path}`,
        "en-US": `${SITE_INFO.url}/en-US${path}`,
      },
    },
  };
}

/**
 * 生成文章/博客元数据
 */
export function generateBlogMetadata(config: {
  title: string;
  description: string;
  path: string;
  publishDate: string;
  modifiedDate?: string;
  tags?: string[];
  author?: string;
  ogImage?: string;
}): Metadata {
  const baseMetadata = generatePageMetadata({
    title: config.title,
    description: config.description,
    path: config.path,
    keywords: config.tags,
    ogImage: config.ogImage,
  });

  return {
    ...baseMetadata,
    // Article specific
    openGraph: {
      ...baseMetadata.openGraph,
      type: "article",
      publishedTime: config.publishDate,
      modifiedTime: config.modifiedDate,
      authors: [config.author || SITE_INFO.author],
      tags: config.tags,
    },

    // Schema.org 结构化数据
    other: {
      "application/ld+json": JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Article",
        headline: config.title,
        description: config.description,
        image: config.ogImage || `${SITE_INFO.url}/og-image.png`,
        datePublished: config.publishDate,
        dateModified: config.modifiedDate || config.publishDate,
        author: {
          "@type": "Organization",
          name: config.author || SITE_INFO.author,
          url: SITE_INFO.url,
        },
        publisher: {
          "@type": "Organization",
          name: SITE_INFO.name,
          logo: {
            "@type": "ImageObject",
            url: `${SITE_INFO.url}/logo.png`,
          },
        },
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": `${SITE_INFO.url}${path}`,
        },
      }),
    },
  };
}

/**
 * 生成产品视频展示页面的元数据
 */
export function generateVideoShowcaseMetadata(config: {
  title: string;
  description: string;
  videoUrl: string;
  thumbnailUrl: string;
  path: string;
  duration?: string;
  uploadDate: string;
}): Metadata {
  const url = `${SITE_INFO.url}${path}`;

  return {
    title: `${config.title} | ${SITE_INFO.name}`,
    description: config.description,
    openGraph: {
      type: "video.other",
      url,
      title: `${config.title} | ${SITE_INFO.name}`,
      description: config.description,
      siteName: SITE_INFO.name,
      videos: [
        {
          url: config.videoUrl,
          width: 1920,
          height: 1080,
          type: "video/mp4",
        },
      ],
      images: [
        {
          url: config.thumbnailUrl,
          width: 1920,
          height: 1080,
          alt: config.title,
        },
      ],
    },

    // Schema.org VideoObject
    other: {
      "application/ld+json": JSON.stringify({
        "@context": "https://schema.org",
        "@type": "VideoObject",
        name: config.title,
        description: config.description,
        thumbnailUrl: config.thumbnailUrl,
        uploadDate: config.uploadDate,
        duration: config.duration,
        contentUrl: config.videoUrl,
        embedUrl: url,
        publisher: {
          "@type": "Organization",
          name: SITE_INFO.name,
          logo: {
            "@type": "ImageObject",
            url: `${SITE_INFO.url}/logo.png`,
          },
        },
      }),
    },
  };
}

/**
 * 面包屑导航 Schema
 */
export function generateBreadcrumbSchema(items: Array<{
  name: string;
  url: string;
}>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

/**
 * FAQ 页面 Schema
 */
export function generateFAQSchema(faqs: Array<{
  question: string;
  answer: string;
}>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
