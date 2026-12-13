"use client";

import { useLocale } from "next-intl";
import { LocaleLink } from "@/i18n/navigation";
import { NanoVideoLogo } from "@/components/nanovideo-logo";

export function LandingFooter() {
  const locale = useLocale();
  const currentYear = new Date().getFullYear();

  const footerSections = [
    {
      title: "AI Design Tools",
      links: [
        { title: "AI Room Design", href: "/" },
        { title: "AI Landscape Design", href: "/ai-landscape-design", badge: "Hot" },
        { title: "AI Virtual Staging", href: "/ai-virtual-staging" },
        { title: "AI Exterior Design", href: "/ai-exterior-design" },
      ],
    },
    {
      title: "Popular Tools",
      links: [
        { title: "AI Kitchen Design", href: "/ai-kitchen-design", badge: "New" },
        { title: "AI Bathroom Design", href: "/ai-bathroom-design" },
        { title: "AI Backyard & Patio", href: "/ai-backyard-design" },
        { title: "AI Furniture Removal", href: "/ai-furniture-removal" },
        { title: "Exterior Paint Visualizer", href: "/exterior-paint-visualizer" },
        { title: "Floor Plan to 3D AI", href: "/floor-plan-to-3d" },
      ],
    },
    {
      title: "Pricing & Help",
      links: [
        { title: "One-Time Credit Packs", href: "/pricing", badge: "$14.90+" },
        { title: "FAQs", href: "/faq" },
        { title: "About AI Room Design Pro", href: "/about" },
      ],
    },
    {
      title: "Legal",
      links: [
        { title: "Privacy Policy", href: "/privacy-policy" },
        { title: "Terms of Service", href: "/terms-of-service" },
        { title: "Acceptable Use Policy", href: "/acceptable-use-policy" },
      ],
    },
  ];

  return (
    <footer className="border-t border-border bg-background">
      <div className="container mx-auto px-4 py-14">
        <div className="mb-10 grid grid-cols-2 gap-8 md:grid-cols-6">
          <div className="col-span-2">
            <NanoVideoLogo variant="icon-text" href={`/${locale}`} />
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Instant AI Room Design, Backyard &amp; Landscape Generator, and Real Estate Virtual
              Staging from one photo. Pay-as-you-go one-time credit packs (valid for 365 days) with zero
              subscription traps.
            </p>
            <p className="mt-3 text-sm text-muted-foreground">
              Support:{" "}
              <a
                href="mailto:youyouzhou848@gmail.com"
                className="font-medium text-foreground underline underline-offset-4 hover:text-emerald-500"
              >
                youyouzhou848@gmail.com
              </a>
            </p>
          </div>

          {footerSections.map((section) => (
            <div key={section.title}>
              <h3 className="mb-3 text-sm font-semibold text-foreground">{section.title}</h3>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.title}>
                    <LocaleLink
                      href={link.href}
                      className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      <span>{link.title}</span>
                      {link.badge && (
                        <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-500">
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

        <div className="flex flex-col items-center justify-between gap-2 border-t border-border/60 pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>© {currentYear} AI Room Design Pro (airoomdesign.pro). All rights reserved.</p>
          <p>Commercial &amp; real estate listing usage rights included with paid credit packs.</p>
        </div>
        <p className="mt-3 text-center text-[11px] leading-relaxed text-muted-foreground/80 sm:text-left">
          AI Models Disclosure: Powered by third-party AI image generation models including Nano Banana 2 (Gemini Image),
          GPT Image, and Flux Kontext Pro via encrypted APIs. AI Room Design Pro is an independent platform and is not
          affiliated with Google, OpenAI, or Black Forest Labs.
        </p>
      </div>
    </footer>
  );
}
