"use client";

import { useLocale } from "next-intl";
import { LocaleLink } from "@/i18n/navigation";
import { NanoVideoLogo } from "@/components/nanovideo-logo";
import { ROOM_PACK_DAYS, STARTER_OFFER } from "@/config/room-billing";

export function LandingFooter() {
  const locale = useLocale();
  const currentYear = new Date().getFullYear();

  const footerSections = [
    {
      title: "Interior Tools",
      links: [
        { title: "AI Room Design", href: "/" },
        { title: "AI Living Room Design", href: "/ai-living-room-design" },
        { title: "AI Kitchen Design", href: "/ai-kitchen-design", badge: "New" },
        { title: "AI Bathroom Design", href: "/ai-bathroom-design" },
        { title: "AI Bedroom Design", href: "/ai-bedroom-design" },
        { title: "AI Flooring Design", href: "/ai-flooring-design" },
      ],
    },
    {
      title: "Outdoor & Real Estate",
      links: [
        { title: "AI Landscape Design", href: "/ai-landscape-design", badge: "Hot" },
        { title: "AI Pool Design", href: "/ai-pool-design" },
        { title: "AI Virtual Staging", href: "/ai-virtual-staging" },
        { title: "Virtual Staging for Realtors", href: "/virtual-staging-for-realtors" },
        { title: "Airbnb Room Makeover", href: "/airbnb-room-makeover-ai" },
        { title: "AI Furniture Removal", href: "/ai-furniture-removal" },
      ],
    },
    {
      title: "Compare & Pricing",
      links: [
        { title: "One-Time Credit Packs", href: "/pricing", badge: `${STARTER_OFFER.price}+` },
        { title: "12+ Design Styles", href: "/room-styles" },
        { title: "RoomGPT Alternative", href: "/roomgpt-alternative" },
        { title: "Interior AI Alternative", href: "/interior-ai-alternative" },
        { title: "FAQs", href: "/faq" },
        { title: "About", href: "/about" },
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
    <footer className="border-t border-border bg-muted/35">
      <div className="container mx-auto max-w-7xl px-4 py-14">
        <div className="mb-10 grid grid-cols-2 gap-8 md:grid-cols-6">
          <div className="col-span-2">
            <NanoVideoLogo variant="icon-text" href={`/${locale}`} />
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Photorealistic AI Room Design, Backyard &amp; Landscape Generator, and MLS Virtual
              Staging from one photo. Pay once for {ROOM_PACK_DAYS}-day credits with zero subscription traps.
            </p>
            <p className="mt-3 text-sm text-muted-foreground">
              Support:{" "}
              <a
                href="mailto:youyouzhou848@gmail.com"
                className="font-medium text-foreground underline underline-offset-4 hover:text-primary"
              >
                youyouzhou848@gmail.com
              </a>
            </p>
          </div>

          {footerSections.map((section) => (
            <div key={section.title}>
              <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-foreground">
                {section.title}
              </h3>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.title}>
                    <LocaleLink
                      href={link.href}
                      className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      <span>{link.title}</span>
                      {link.badge && (
                        <span className="rounded-full bg-primary/10 px-1.5 py-0.5 text-[10px] font-semibold text-primary">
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

        <div className="flex flex-col items-center justify-between gap-2 border-t border-border/70 pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>© {currentYear} AI Room Design Pro (airoomdesign.pro). Official website.</p>
          <p>Commercial &amp; real estate MLS usage rights included with paid credit packs.</p>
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
