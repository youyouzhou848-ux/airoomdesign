import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { LocaleLink } from "@/i18n/navigation";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Blog - AI Video Generator Guides & Tutorials",
  description:
    "Learn how to use NanoVideo AI video generator. Tutorials, comparisons, tips, and the latest updates on AI video generation technology.",
  keywords: [
    "NanoVideo blog",
    "AI video generator tutorial",
    "text to video guide",
    "NanoVideo vs Sora",
    "AI video generation tips",
  ],
  alternates: {
    canonical: "/blog",
  },
};

interface BlogPost {
  slug: string;
  title: string;
  description: string;
  date: string;
  category: string;
  readTime: string;
}

const blogPosts: BlogPost[] = [
  {
    slug: "nanovideo-complete-guide",
    title: "NanoVideo Complete Guide: How to Generate AI Videos in 2026",
    description:
      "Everything you need to know about NanoVideo, an independent AI video platform. Learn text-to-video, image-to-video, multi-shot storytelling, and pro tips for stunning results.",
    date: "2026-04-08",
    category: "Guide",
    readTime: "8 min",
  },
  {
    slug: "nanovideo-vs-sora-2-vs-kling-3",
    title: "NanoVideo vs Sora 2 vs Kling 3: Which AI Video Generator Is Best in 2026?",
    description:
      "An honest comparison of the top 3 AI video generators in 2026. We test NanoVideo, Sora 2, and Kling 3 across quality, speed, pricing, and real-world use cases.",
    date: "2026-04-07",
    category: "Comparison",
    readTime: "10 min",
  },
  {
    slug: "how-to-use-nanovideo-free",
    title: "How to Use NanoVideo for Free: Step-by-Step Tutorial",
    description:
      "Learn how to try NanoVideo AI video generator for free. Get started with free credits, create your first AI video, and maximize your free tier usage.",
    date: "2026-04-06",
    category: "Tutorial",
    readTime: "5 min",
  },
  {
    slug: "text-to-video-best-prompts",
    title: "15 Best Text-to-Video Prompts for NanoVideo (With Examples)",
    description:
      "Discover the most effective prompts for NanoVideo text-to-video generation. Includes cinematic, commercial, social media, and artistic prompt templates with real examples.",
    date: "2026-04-05",
    category: "Tips",
    readTime: "6 min",
  },
  {
    slug: "nanovideo-api-guide",
    title: "NanoVideo API Guide: How to Integrate AI Video Generation",
    description:
      "Complete developer guide to the NanoVideo API. Learn authentication, endpoints, request formats, webhooks, and best practices for integrating AI video generation into your app.",
    date: "2026-04-04",
    category: "Developer",
    readTime: "12 min",
  },
  {
    slug: "ai-video-generator-pricing-comparison-2026",
    title: "AI Video Generator Pricing Comparison 2026: Who Offers the Best Value?",
    description:
      "Compare pricing across all major AI video generators in 2026 including NanoVideo, Runway, Kling, Sora, and more. Real cost per video analysis with no hidden fees.",
    date: "2026-04-03",
    category: "Comparison",
    readTime: "7 min",
  },
  {
    slug: "ai-video-generator-for-social-media",
    title: "AI Video Generator for Social Media: TikTok, Instagram, YouTube Shorts Guide 2026",
    description:
      "Learn how to create viral social media videos with AI. Complete guide for TikTok, Instagram Reels, and YouTube Shorts.",
    date: "2026-05-05",
    category: "Guide",
    readTime: "10 min",
  },
  {
    slug: "image-to-video-ai-guide",
    title: "Image to Video AI: How to Animate Any Photo in 2026",
    description:
      "Complete guide to image-to-video AI generation. Turn photos into stunning animated videos with NanoVideo.",
    date: "2026-05-05",
    category: "Tutorial",
    readTime: "7 min",
  },
  {
    slug: "ai-video-generator-free-no-signup",
    title: "AI Video Generator Free No Sign Up: 7 Best Tools in 2026",
    description:
      "Want to create AI videos without signing up? Compare 7 free AI video generators with no registration required.",
    date: "2026-05-05",
    category: "Comparison",
    readTime: "8 min",
  },
  {
    slug: "ai-video-marketing-trends-2026",
    title: "AI Video Marketing Trends 2026: What Every Brand Needs to Know",
    description:
      "Stay ahead with the latest AI video marketing trends. Learn how brands scale content production with AI.",
    date: "2026-05-05",
    category: "Marketing",
    readTime: "9 min",
  },
  {
    slug: "nanovideo-alternatives",
    title: "10 Best NanoVideo Alternatives in 2026 (Free & Paid)",
    description:
      "Compare the top 10 AI video generators including Runway, Pika, Kling, Sora, and more. Pricing and reviews.",
    date: "2026-05-05",
    category: "Comparison",
    readTime: "12 min",
  },
  {
    slug: "ai-video-generator-without-watermark",
    title: "AI Video Generator Without Watermark: 8 Best Free Options 2026",
    description:
      "Find the best AI video generators that produce videos without watermarks. Compare free and paid options.",
    date: "2026-05-04",
    category: "Guide",
    readTime: "7 min",
  },
  {
    slug: "text-to-video-prompt-engineering",
    title: "Text-to-Video Prompt Engineering: Master AI Video Prompts in 2026",
    description:
      "Learn how to write perfect text-to-video prompts. Tips, templates, and examples for AI video generators.",
    date: "2026-05-04",
    category: "Guide",
    readTime: "11 min",
  },
  {
    slug: "ai-video-generator-for-business",
    title: "AI Video Generator for Business: Complete Guide to Scaling Video Content",
    description:
      "How businesses use AI video generators for marketing, training, and product videos. ROI analysis included.",
    date: "2026-05-04",
    category: "Business",
    readTime: "10 min",
  },
  {
    slug: "nanovideo-tutorial-beginners",
    title: "NanoVideo Tutorial for Beginners: Create Your First AI Video in 5 Minutes",
    description:
      "Never used an AI video generator? Create your first video with NanoVideo in just 5 minutes.",
    date: "2026-05-04",
    category: "Tutorial",
    readTime: "5 min",
  },
  {
    slug: "ai-video-vs-traditional-production",
    title: "AI Video vs Traditional Production: Cost, Quality & Speed Compared",
    description:
      "Should you use AI video or hire a production team? Detailed comparison of costs, quality, and speed.",
    date: "2026-05-04",
    category: "Comparison",
    readTime: "9 min",
  },
];

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="border-b border-border">
        <div className="container mx-auto px-4 py-16 md:py-24">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
              NanoVideo Blog
            </h1>
            <p className="text-lg text-muted-foreground">
              Guides, tutorials, and comparisons to help you master AI video
              generation with NanoVideo.
            </p>
          </div>
        </div>
      </section>

      {/* Blog Posts */}
      <section className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto space-y-6">
          {blogPosts.map((post) => (
            <article
              key={post.slug}
              className="group border border-border rounded-xl p-6 hover:border-primary/50 transition-colors"
            >
              <div className="flex items-center gap-3 text-sm text-muted-foreground mb-3">
                <span className="px-2.5 py-0.5 rounded-full bg-primary/10 text-primary text-xs font-medium">
                  {post.category}
                </span>
                <time dateTime={post.date}>
                  {new Date(post.date).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </time>
                <span>·</span>
                <span>{post.readTime} read</span>
              </div>
              <h2 className="text-xl font-semibold group-hover:text-primary transition-colors mb-2">
                <LocaleLink href={`/blog/${post.slug}`} className="block">
                  {post.title}
                </LocaleLink>
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                {post.description}
              </p>
              <LocaleLink
                href={`/blog/${post.slug}`}
                className="inline-flex items-center text-sm text-primary hover:underline"
              >
                Read more
                <ArrowRight className="ml-1 h-4 w-4" />
              </LocaleLink>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
