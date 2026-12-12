"use client";

import { Github, Twitter, Heart } from "lucide-react";
import { useTranslations, useLocale } from "next-intl";

import { LocaleLink } from "@/i18n/navigation";
import { NanoVideoLogo } from "@/components/nanovideo-logo";

interface FooterLink {
  title: string;
  href: string;
  badge?: string;
}

interface FooterSection {
  title: string;
  links: FooterLink[];
}

export function LandingFooter() {
  const t = useTranslations("Footer");
  const locale = useLocale();
  const currentYear = new Date().getFullYear();

  // Pollo-inspired 4-column SEO internal link matrix so every page passes authority
  // to all core generators, frontier model pages, comparison pages and free prompt tools.
  const footerSections: FooterSection[] = [
    {
      title: "AI Video Tools",
      links: [
        { title: "Text to Video", href: "/text-to-video" },
        { title: "Image to Video", href: "/image-to-video" },
        { title: "Reference to Video", href: "/reference-to-video" },
        { title: "Wan 3.0 Image to Video", href: "/wan-3/image-to-video" },
        { title: "Veo 3.1 JSON Prompt Builder", href: "/tools/veo-3-1-json-prompt-generator", badge: "Free" },
        { title: "Wan 3.0 Prompt Generator", href: "/tools/wan-3-prompt-generator", badge: "Free" },
        { title: "Veo 3.1 Start & End Frame Guide", href: "/tools/veo-3-1-start-end-frame-guide" },
      ],
    },
    {
      title: "AI Video Models",
      links: [
        { title: "All AI Video Models", href: "/models" },
        { title: "Happy Wan 1.0 (Wan 4.0)", href: "/happy-wan", badge: "Hot" },
        { title: "Gemini Omni 1.2 Flash", href: "/gemini-omni-flash", badge: "New" },
        { title: "Veo 3.1", href: "/veo-3-1" },
        { title: "Veo 3.1 Lite", href: "/veo-3-1-lite" },
        { title: "Wan 3.0", href: "/wan-3" },
        { title: "Seedance 2.5", href: "/seedance-2-5" },
        { title: "Kling 4.0", href: "/kling-4" },
        { title: "FLUX 3.1 Video", href: "/flux-3-1-video", badge: "Soon" },
        { title: "Sora 2", href: "/sora-2" },
      ],
    },
    {
      title: "Compare & Guides",
      links: [
        { title: "HappyWan vs HappyWan Prime", href: "/compare/happy-wan-vs-prime", badge: "New" },
        { title: "Kling 4.0 vs Seedance 2.5", href: "/compare/kling-4-vs-seedance-2-5" },
        { title: "Wan 3.0 vs Seedance 2.5", href: "/compare/wan-3-vs-seedance-2-5" },
        { title: "AI Video Blog", href: "/blog" },
        { title: "FAQs", href: "/faq" },
      ],
    },
    {
      title: "Company & Legal",
      links: [
        { title: "Pricing & Credit Packs", href: "/pricing" },
        { title: "About NanoVideo", href: "/about" },
        { title: "Privacy Policy", href: "/privacy-policy" },
        { title: "Terms of Service", href: "/terms-of-service" },
        { title: "Acceptable Use Policy", href: "/acceptable-use-policy" },
      ],
    },
  ];

  const socialLinks = [
    {
      name: "GitHub",
      href: "https://github.com/nanovideo/nanovideo",
      icon: Github,
    },
    {
      name: "Twitter",
      href: "https://twitter.com/nanovideo_ai",
      icon: Twitter,
    },
  ];

  return (
    <footer className="border-t border-border bg-background">
      <div className="container mx-auto px-4 py-14">
        {/* Main Footer Content: Brand + 4 SEO Columns */}
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8 mb-12">
          {/* Brand Column */}
          <div className="col-span-2">
            <NanoVideoLogo variant="text-only" width={140} height={35} href={`/${locale}`} />
            <p className="text-sm text-muted-foreground mt-3 mb-4 max-w-xs leading-relaxed">
              Multi-model AI video workspace: run Happy Wan 1.0, Gemini Omni 1.2 Flash, Veo 3.1,
              Wan 3.0, Seedance 2.5, Kling 4.0 and Sora 2 from one credit balance.
            </p>
            {/* Social Links */}
            <div className="flex items-center gap-3">
              {socialLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={link.name}
                    className="h-9 w-9 flex items-center justify-center rounded-full border border-border hover:bg-muted hover:text-foreground transition-colors"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* 4 SEO Link Columns */}
          {footerSections.map((section) => (
            <div key={section.title} className="col-span-1">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground mb-4">
                {section.title}
              </h3>
              <ul className="space-y-2.5">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <LocaleLink
                      href={link.href}
                      className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <span>{link.title}</span>
                      {link.badge && (
                        <span className="rounded-full bg-violet-500/15 border border-violet-500/30 px-1.5 py-0.5 text-[10px] font-medium leading-none text-violet-300">
                          {link.badge}
                        </span>
                      )}
                    </LocaleLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Model Independence Disclaimer */}
        <div className="pt-8 border-t border-border/60">
          <p className="text-xs text-muted-foreground leading-relaxed max-w-5xl">
            NanoVideo is an independent multi-model platform and is not affiliated with, endorsed
            by, or sponsored by OpenAI, Google, ByteDance, Alibaba, Kuaishou, or Black Forest Labs.
            We provide access to third-party AI models (including Happy Wan, Gemini Omni Flash, Veo
            3.1, Wan 3.0, Seedance, Kling, FLUX, and Sora 2) through our own interface. All model
            names and trademarks are the property of their respective owners. All showcase content
            on this site is AI-generated.
          </p>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 mt-6 border-t border-border/60">
          <p className="text-sm text-muted-foreground">
            {t("copyright", { year: currentYear })}
          </p>
          <p className="text-sm text-muted-foreground flex items-center gap-1">
            Made with
            <Heart className="h-4 w-4 fill-pink-500 text-pink-500" />
            by NanoVideo Team
          </p>
        </div>
      </div>
    </footer>
  );
}
