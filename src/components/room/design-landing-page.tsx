import {
  ROOM_PACKS,
  STARTER_OFFER,
  ROOM_PACK_DAYS,
  RENDER_COST,
  TRIAL_TERMS,
  roomOffer,
} from "@/config/room-billing";
import Link from "next/link";
import { Check, CheckCircle2, Sparkles, ShieldCheck, Layers, ArrowRight } from "lucide-react";
import { RoomDesignerStudio } from "@/components/room/room-designer-studio";
import { DESIGN_STYLES, type DesignMode } from "@/config/room-presets";

interface FaqItem {
  q: string;
  a: string;
}

interface LandingProps {
  mode: DesignMode;
  initialSpaceType?: string;
  initialCustomPrompt?: string;
  pageUrl?: string;
  breadcrumbLabel?: string;
  previewSubject?: string;
  badge: string;
  h1: string;
  lead: string;
  directAnswer: string;
  useCases: { title: string; desc: string }[];
  faqs: FaqItem[];
}

const SITE_HOME_URL = "https://www.airoomdesign.pro/";

export function DesignLandingPage({
  mode,
  initialSpaceType,
  initialCustomPrompt,
  pageUrl,
  breadcrumbLabel,
  previewSubject,
  badge,
  h1,
  lead,
  directAnswer,
  useCases,
  faqs,
}: LandingProps) {
  const resolvedPageUrl = pageUrl || SITE_HOME_URL;
  const isHomePage = resolvedPageUrl === SITE_HOME_URL;
  const resolvedBreadcrumbLabel = breadcrumbLabel || h1;
  const resolvedPreviewSubject = previewSubject || breadcrumbLabel || h1;
  const proPerRender = roomOffer(ROOM_PACKS["pro-pack"]).perRender;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "AI Room Design Pro",
    applicationCategory: "DesignApplication",
    operatingSystem: "Web",
    url: resolvedPageUrl,
    offers: {
      "@type": "AggregateOffer",
      lowPrice: ROOM_PACKS["starter-pack"].priceUsd.toFixed(2),
      highPrice: ROOM_PACKS["pro-pack"].priceUsd.toFixed(2),
      priceCurrency: "USD",
    },
  };

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const breadcrumbLd = !isHomePage
    ? {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "AI Room Design",
            item: SITE_HOME_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: resolvedBreadcrumbLabel,
            item: resolvedPageUrl,
          },
        ],
      }
    : null;

  const modeStyles = DESIGN_STYLES.filter((s) => s.modes.includes(mode));

  const specializedTools = [
    {
      href: "/",
      title: "AI Room Design",
      desc: "All rooms & interior redesign",
      linkTitle: "AI Room Design — Redesign Any Room & Backyard from a Photo",
      ctaTitle: "Try AI Room Design to restyle interiors and yards from a photo",
    },
    {
      href: "/ai-kitchen-design",
      title: "AI Kitchen Design",
      desc: "Cabinets, islands & backsplashes",
      linkTitle: "AI Kitchen Design — Remodel Cabinets, Countertops & Islands",
      ctaTitle: "Try AI Kitchen Design on your kitchen photo",
    },
    {
      href: "/ai-bathroom-design",
      title: "AI Bathroom Design",
      desc: "Walk-in showers, vanities & tile",
      linkTitle: "AI Bathroom Design — Vanity, Tile & Walk-In Shower Remodel",
      ctaTitle: "Try AI Bathroom Design on your bathroom photo",
    },
    {
      href: "/ai-living-room-design",
      title: "AI Living Room Design",
      desc: "Sofas, lighting & wall styling",
      linkTitle: "AI Living Room Design — 12+ Interior Styles from a Photo",
      ctaTitle: "Try AI Living Room Design on your living room photo",
    },
    {
      href: "/ai-bedroom-design",
      title: "AI Bedroom Design",
      desc: "Cozy layouts & color palettes",
      linkTitle: "AI Bedroom Design — Cozy & Luxury Bedroom Makeovers",
      ctaTitle: "Try AI Bedroom Design on your bedroom photo",
    },
    {
      href: "/ai-backyard-design",
      title: "AI Backyard Design",
      desc: "Pavers, lawns & outdoor living",
      linkTitle: "AI Backyard Design — Instant Yard, Patio & Garden Makeover",
      ctaTitle: "Try AI Backyard Design on your backyard photo",
    },
    {
      href: "/ai-front-yard-design",
      title: "AI Front Yard Design",
      desc: "Walkways, borders & curb appeal",
      linkTitle: "AI Front Yard Design — Instant Curb Appeal Landscaping",
      ctaTitle: "Try AI Front Yard Design on your front yard photo",
    },
    {
      href: "/ai-patio-design",
      title: "AI Patio Design",
      desc: "Pergolas, fire pits & stone seating",
      linkTitle: "AI Patio Design — Pavers, Pergolas & Outdoor Living Layouts",
      ctaTitle: "Try AI Patio Design on your patio photo",
    },
    {
      href: "/ai-deck-design",
      title: "AI Deck Design",
      desc: "Composite & cedar deck layouts",
      linkTitle: "AI Deck Design — Composite, Cedar & Railing Visualizer",
      ctaTitle: "Try AI Deck Design on your deck or backyard photo",
    },
    {
      href: "/ai-pool-design",
      title: "AI Pool Design",
      desc: "Plunge pools, coping & pool decks",
      linkTitle: "AI Pool Design — Plunge Pools, Infinity Edges, Coping & Pool Decks",
      ctaTitle: "Generate AI pool design on your backyard or yard photo",
    },
    {
      href: "/ai-exterior-design",
      title: "AI Exterior Design",
      desc: "House facade, siding & curb appeal",
      linkTitle: "AI Exterior Design — Redesign House Facade, Siding & Curb Appeal",
      ctaTitle: "Try AI Exterior Design on your house exterior photo",
    },
    {
      href: "/exterior-paint-visualizer",
      title: "Exterior Paint Visualizer",
      desc: "Test house siding & trim colors",
      linkTitle: "AI Exterior Paint Visualizer — Upload House Photo to Test Colors",
      ctaTitle: "Try Exterior Paint Visualizer on your home photo",
    },
    {
      href: "/ai-furniture-removal",
      title: "AI Furniture Removal",
      desc: "Declutter & empty room photos",
      linkTitle: "AI Furniture Removal — Declutter & Empty Room Photos",
      ctaTitle: "Try AI Furniture Removal to clear cluttered room photos",
    },
    {
      href: "/floor-plan-to-3d",
      title: "Floor Plan to 3D AI",
      desc: "Render 2D blueprints in 3D",
      linkTitle: "Floor Plan to 3D AI — Convert 2D Blueprints to 3D Renders",
      ctaTitle: "Try Floor Plan to 3D AI on a 2D floor plan",
    },
    {
      href: "/ai-flooring-design",
      title: "AI Flooring Design",
      desc: "Preview hardwood, tile & LVP",
      linkTitle: "AI Flooring Design Visualizer — Preview Hardwood, Tile & LVP",
      ctaTitle: "Try AI Flooring Design on your room photo",
    },
    {
      href: "/ai-virtual-staging",
      title: "AI Virtual Staging",
      desc: "Furnish empty MLS listings",
      linkTitle: "AI Virtual Staging — Furnish Empty Rooms Online for Real Estate",
      ctaTitle: "Try AI Virtual Staging on an empty room photo",
    },
    {
      href: "/virtual-staging-for-realtors",
      title: "Virtual Staging for Realtors",
      desc: `MLS-ready staging from ${proPerRender}/photo`,
      linkTitle: `Virtual Staging for Realtors — MLS-Ready AI Staging from ${proPerRender}/Photo`,
      ctaTitle: "Try Virtual Staging for Realtors for MLS listing photos",
    },
    {
      href: "/airbnb-room-makeover-ai",
      title: "Airbnb Room Makeover AI",
      desc: "Preview STR upgrades before buying",
      linkTitle: "Airbnb Room Makeover AI — Upgrade Short-Term Rental Interiors",
      ctaTitle: "Try Airbnb Room Makeover AI on your rental room photo",
    },
    {
      href: "/ai-landscape-design",
      title: "AI Landscape Design",
      desc: "Full yard & garden makeovers",
      linkTitle: "AI Landscape Design — Backyard & Front Yard Generator from Photo",
      ctaTitle: "Try AI Landscape Design on your yard photo",
    },
    {
      href: "/ai-christmas-room-decor",
      title: "AI Christmas Room Decor",
      desc: "Festive holiday trees & lights",
      linkTitle: "AI Christmas Room Decor — Decorate Your Room Photo for the Holidays",
      ctaTitle: "Try AI Christmas Room Decor on your room or porch photo",
    },
    {
      href: "/roomgpt-alternative",
      title: "RoomGPT Alternative",
      desc: "Pay-once packs, Structure Lock & outdoor modes",
      linkTitle: "RoomGPT Alternative — One-Time Credit Packs & 4-Mode AI Design Studio",
      ctaTitle: "Try RoomGPT Alternative with one-time 365-day credit packs",
    },
    {
      href: "/interior-ai-alternative",
      title: "Interior AI Alternative",
      desc: "No monthly subscription, 365-day credits & MLS rights",
      linkTitle: "Interior AI Alternative — Pay-Once AI Interior, Landscape & Staging",
      ctaTitle: "Try Interior AI Alternative with no monthly subscription",
    },
  ];

  return (
    <div className="bg-background text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />
      {breadcrumbLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
        />
      )}

      {/* Hero + Embedded Studio */}
      <section className="relative overflow-hidden border-b border-border/60 bg-gradient-to-b from-emerald-500/10 via-background to-background pb-16 pt-12">
        <div className="container mx-auto px-4">
          {!isHomePage && (
            <nav aria-label="Breadcrumb" className="mx-auto mb-5 flex max-w-3xl justify-center">
              <ol className="inline-flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
                <li>
                  <Link
                    href="/"
                    title="AI Room Design — AI Interior, Landscape & Virtual Staging Studio"
                    className="font-medium transition-colors hover:text-emerald-500 hover:underline"
                  >
                    AI Room Design
                  </Link>
                </li>
                <li aria-hidden="true" className="text-muted-foreground/60">
                  ›
                </li>
                <li aria-current="page" className="font-semibold text-foreground">
                  {resolvedBreadcrumbLabel}
                </li>
              </ol>
            </nav>
          )}

          <div className="mx-auto mb-8 max-w-3xl text-center">
            <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold text-emerald-500">
              <Sparkles className="h-3.5 w-3.5" />
              {badge}
            </span>
            <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">
              {h1}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              {lead}
            </p>
          </div>

          <div id="studio" className="scroll-mt-20">
            <RoomDesignerStudio
              initialMode={mode}
              initialSpaceType={initialSpaceType}
              initialCustomPrompt={initialCustomPrompt}
              previewSubject={resolvedPreviewSubject}
            />
          </div>

          {/* GEO Answer-First Summary Box (Top 30% of page) */}
          <div className="mx-auto mt-10 max-w-4xl rounded-2xl border border-border/70 bg-muted/30 p-5 text-sm leading-relaxed text-muted-foreground">
            <strong className="text-foreground">Quick Answer: </strong>
            {directAnswer}
          </div>
        </div>
      </section>

      {/* Why Homeowners & Agents Switch (No Subscription Trap) */}
      <section className="container mx-auto px-4 py-16">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <h2 className="text-2xl font-bold sm:text-3xl">
            Built for Real Projects — Not Monthly Subscription Traps
          </h2>
          <p className="mt-2 text-sm text-muted-foreground sm:text-base">
            Most homeowners remodel one room or yard at a time. Pay once for 365-day credit packs
            instead of forgetting a $29/month auto-renewal.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {useCases.map((u) => (
            <div
              key={u.title}
              className="rounded-2xl border border-border/70 bg-card p-6 shadow-sm"
            >
              <CheckCircle2 className="mb-3 h-6 w-6 text-emerald-500" />
              <h3 className="text-lg font-bold text-foreground">{u.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{u.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Transparent One-Time Credit Packs */}
      <section id="pricing" className="scroll-mt-20 border-t border-border/60 bg-muted/10 py-16">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold text-emerald-500">
              <Sparkles className="h-3.5 w-3.5" />
              Pay as you go · No subscription
            </span>
            <h2 className="text-2xl font-bold sm:text-3xl">
              Simple One-Time Credit Packs
            </h2>
            <p className="mt-2 text-sm text-muted-foreground sm:text-base">
              {RENDER_COST} for rooms, landscapes, exteriors and virtual staging. Purchased credits
              are valid for {ROOM_PACK_DAYS} days.
            </p>
            {TRIAL_TERMS && (
              <p className="mt-1.5 text-xs text-muted-foreground">{TRIAL_TERMS}</p>
            )}
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {(
              [
                { key: "starter-pack", tagline: "For remodeling a room or backyard" },
                { key: "standard-pack", tagline: "For homeowners, Airbnb hosts and agents" },
                { key: "pro-pack", tagline: "For brokerages, stagers and landscapers" },
              ] as const
            ).map(({ key, tagline }) => {
              const pack = ROOM_PACKS[key];
              const { price, renders, perRender } = roomOffer(pack);
              const popular = key === "standard-pack";
              const features = [
                `${pack.credits.toLocaleString("en-US")} credits · ${RENDER_COST}`,
                `Valid for ${ROOM_PACK_DAYS} days from purchase`,
                "All design styles and high-resolution downloads",
                "Commercial and MLS listing rights",
              ];
              return (
                <div
                  key={key}
                  className={`relative flex flex-col justify-between rounded-2xl border p-6 shadow-sm ${
                    popular
                      ? "border-emerald-500 bg-emerald-500/5 ring-2 ring-emerald-500/20"
                      : "border-border/70 bg-card"
                  }`}
                >
                  {popular && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-emerald-600 px-3 py-0.5 text-xs font-bold text-white">
                      Most Popular
                    </span>
                  )}

                  <div>
                    <h3 className="text-xl font-bold text-foreground">{pack.name}</h3>
                    <p className="mt-1 text-xs text-muted-foreground">{tagline}</p>

                    <div className="mt-5 flex items-baseline gap-2">
                      <span className="text-4xl font-extrabold text-foreground">{price}</span>
                      <span className="text-xs font-medium text-muted-foreground">one-time</span>
                    </div>
                    <div className="mt-1 text-xs font-semibold text-emerald-500">
                      {renders} renders · ≈ {perRender} per render
                    </div>

                    <ul className="mt-6 space-y-2.5 text-sm text-muted-foreground">
                      {features.map((f) => (
                        <li key={f} className="flex items-start gap-2">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href="/pricing"
                    className={`mt-8 flex w-full items-center justify-center gap-1.5 rounded-xl px-4 py-3 text-sm font-bold transition-all ${
                      popular
                        ? "bg-emerald-600 text-white hover:bg-emerald-500"
                        : "bg-foreground text-background hover:opacity-90"
                    }`}
                  >
                    Get {pack.name} <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              );
            })}
          </div>

          <div className="mx-auto mt-8 flex max-w-2xl items-center justify-center gap-2 text-xs text-muted-foreground">
            <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-500" />
            <span>
              Secure global checkout powered by Waffo · Instant credit delivery · No auto-renewal
            </span>
          </div>
        </div>
      </section>

      {/* Supported Styles Grid */}
      <section className="border-y border-border/60 bg-muted/20 py-16">
        <div className="container mx-auto px-4">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold sm:text-3xl">
                Curated Architectural &amp; Landscape Styles
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Every preset locks walls, windows, and camera angle while upgrading finishes and lighting.
              </p>
            </div>
            <Link
              href="/room-styles"
              className="inline-flex items-center gap-1 text-sm font-semibold text-emerald-500 hover:underline"
            >
              Explore all 12 styles <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {modeStyles.map((st) => (
              <div
                key={st.id}
                className="rounded-xl border border-border/70 bg-card p-4 transition-all hover:border-emerald-500/50"
              >
                <div className={`mb-3 h-20 w-full rounded-lg bg-gradient-to-br ${st.swatch}`} />
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-foreground">{st.name}</h3>
                  {st.badge && (
                    <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-500">
                      {st.badge}
                    </span>
                  )}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  {st.tagline}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cross-Tool Internal SEO Links */}
      <section className="container mx-auto px-4 py-14">
        <h2 className="mb-6 text-xl font-bold sm:text-2xl">Explore Specialized AI Design Tools</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {specializedTools.map((item) => (
            <div
              key={item.href}
              className="group flex flex-col justify-between rounded-xl border border-border/70 bg-card p-4 transition-all hover:border-emerald-500"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <Link
                    href={item.href}
                    title={item.linkTitle}
                    className="font-semibold text-foreground transition-colors hover:text-emerald-500 group-hover:text-emerald-500"
                  >
                    {item.title}
                  </Link>
                  <Layers className="h-4 w-4 shrink-0 text-muted-foreground group-hover:text-emerald-500" />
                </div>
                <p className="mt-1 text-xs text-muted-foreground">{item.desc}</p>
              </div>
              <Link
                href={item.href}
                title={item.ctaTitle}
                className="mt-3 inline-flex items-center text-xs font-semibold text-emerald-500 transition-colors hover:underline"
              >
                Try {item.title} →
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-border/60 bg-muted/10 py-16">
        <div className="container mx-auto max-w-3xl px-4">
          <h2 className="mb-8 text-center text-2xl font-bold sm:text-3xl">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {faqs.map((f) => (
              <div
                key={f.q}
                className="rounded-xl border border-border/70 bg-card p-5"
              >
                <h3 className="font-semibold text-foreground">{f.q}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-6 text-center sm:flex-row sm:text-left">
            <div className="flex items-center gap-3">
              <ShieldCheck className="h-8 w-8 shrink-0 text-emerald-500" />
              <div>
                <div className="font-bold text-foreground">
                  Ready to download your redesigns?
                </div>
                <div className="text-xs text-muted-foreground">
                  One-time packs start at {STARTER_OFFER.summary}. Purchased credits last {ROOM_PACK_DAYS} days and include commercial rights.
                </div>
              </div>
            </div>
            <Link
              href="/pricing"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-emerald-500"
            >
              View Credit Packs <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
