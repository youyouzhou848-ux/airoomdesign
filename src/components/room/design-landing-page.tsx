import {
  PRO_OFFER,
  ROOM_PRICE_BOUNDS,
  STARTER_OFFER,
  ROOM_PACK_DAYS,
  ROOM_TRIAL,
  TRIAL_RENDERS,
} from "@/config/room-billing";
import Link from "next/link";
import {
  CheckCircle2,
  Layers,
  ArrowRight,
  Lock,
  Sparkles,
  Trees,
  Sofa,
} from "lucide-react";
import { RoomDesignerStudio } from "@/components/room/room-designer-studio";
import { RoomPricingClient } from "@/components/room/room-pricing-client";
import { DESIGN_STYLES, type DesignMode } from "@/config/room-presets";
import { FunnelPageView, TrackedPromoLink } from "@/lib/analytics/funnel";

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
const SITE_ORIGIN = "https://www.airoomdesign.pro";

function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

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
  const proPerRender = PRO_OFFER.perRender;

  // 4-part Schema.org JSON-LD: Organization + WebSite + WebApplication + FAQPage
  const orgLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_ORIGIN}/#organization`,
    name: "AI Room Design Pro",
    url: SITE_ORIGIN,
    logo: `${SITE_ORIGIN}/icon.svg`,
    description:
      "AI interior design, backyard landscape redesign, and real estate virtual staging studio from a single photo. airoomdesign.pro is its official website.",
    contactPoint: {
      "@type": "ContactPoint",
      email: "youyouzhou848@gmail.com",
      contactType: "customer service",
    },
  };

  const websiteLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_ORIGIN}/#website`,
    name: "AI Room Design Pro",
    url: SITE_ORIGIN,
    publisher: { "@id": `${SITE_ORIGIN}/#organization` },
  };

  const appLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "@id": `${resolvedPageUrl}#webapplication`,
    name: isHomePage ? "AI Room Design Pro" : `${resolvedPreviewSubject} — AI Room Design Pro`,
    description: lead,
    applicationCategory: "DesignApplication",
    operatingSystem: "Web",
    url: resolvedPageUrl,
    isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
    publisher: { "@id": `${SITE_ORIGIN}/#organization` },
    offers: {
      "@type": "AggregateOffer",
      lowPrice: ROOM_PRICE_BOUNDS.lowPrice,
      highPrice: ROOM_PRICE_BOUNDS.highPrice,
      offerCount: ROOM_PRICE_BOUNDS.offerCount,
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

  const trustPills = [
    ...(ROOM_TRIAL.enabled ? [`${TRIAL_RENDERS} Free Trial Render`] : []),
    "Structure-Preserving Mode",
    `From ${proPerRender} / Photo`,
    `${ROOM_PACK_DAYS}-Day One-Time Credits`,
  ];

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
      desc: "Pay-once packs, Structure-Preserving mode & outdoor studios",
      linkTitle: "RoomGPT Alternative — One-Time Credit Packs & 4-Mode AI Design Studio",
      ctaTitle: `Try RoomGPT Alternative with one-time ${ROOM_PACK_DAYS}-day credit packs`,
    },
    {
      href: "/interior-ai-alternative",
      title: "Interior AI Alternative",
      desc: `No monthly subscription, ${ROOM_PACK_DAYS}-day credits & MLS rights`,
      linkTitle: "Interior AI Alternative — Pay-Once AI Interior, Landscape & Staging",
      ctaTitle: "Try Interior AI Alternative with no monthly subscription",
    },
  ];

  return (
    <div className="bg-background text-foreground">
      <FunnelPageView event="landing_view" mode={mode} pageKey={resolvedPreviewSubject} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(orgLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(websiteLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(appLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqLd) }}
      />
      {breadcrumbLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbLd) }}
        />
      )}

      {/* 1. Raphael-style Clean Gallery Hero + Tool-First Studio */}
      <section className="pb-12 pt-5 sm:pt-7">
        <div className="container mx-auto max-w-7xl px-4">
          {!isHomePage && (
            <nav aria-label="Breadcrumb" className="mx-auto mb-3 flex max-w-3xl justify-center">
              <ol className="inline-flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
                <li>
                  <Link
                    href="/"
                    title="AI Room Design — AI Interior, Landscape & Virtual Staging Studio"
                    className="font-medium transition-colors hover:text-primary hover:underline"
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

          <div className="mx-auto mb-5 max-w-3xl text-center">
            <h1 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-[42px] sm:leading-[1.12]">
              {h1}
            </h1>
            <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
              {lead}
            </p>

            {/* 4 Raphael-style Trust Pills */}
            <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
              {trustPills.map((pill) => (
                <span
                  key={pill}
                  className="inline-flex items-center rounded-full border border-border bg-muted/60 px-3 py-0.5 text-xs font-medium text-foreground/85"
                >
                  {pill}
                </span>
              ))}
            </div>
          </div>

          {/* Embedded Floating Gallery Studio */}
          <div id="studio" className="scroll-mt-20">
            <RoomDesignerStudio
              initialMode={mode}
              initialSpaceType={initialSpaceType}
              initialCustomPrompt={initialCustomPrompt}
              previewSubject={resolvedPreviewSubject}
            />
          </div>

          {/* 2. Raphael-style Twin High-Contrast Dark Pro Promo Banners directly under Studio */}
          <div className="mx-auto mt-6 grid max-w-6xl grid-cols-1 gap-4 md:grid-cols-2">
            <TrackedPromoLink
              href="/virtual-staging-for-realtors"
              bannerId="mls_virtual_staging"
              className="group relative flex items-center justify-between gap-4 overflow-hidden rounded-2xl bg-[#111312] px-6 py-5 text-white shadow-md transition-transform hover:-translate-y-0.5"
            >
              <div className="min-w-0 space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <Sofa className="h-4 w-4 text-emerald-400" />
                  <span className="text-sm font-extrabold uppercase tracking-wide">
                    MLS Virtual Staging
                  </span>
                  <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] font-bold text-emerald-300">
                    From {proPerRender}/photo
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-neutral-300">
                  Furnish empty rooms with structure-preserving mode designed to retain walls &amp; windows.
                </p>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-white px-4 py-2 text-xs font-bold text-neutral-950 transition-colors group-hover:bg-emerald-50">
                Try now <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </TrackedPromoLink>

            <TrackedPromoLink
              href="/ai-landscape-design"
              bannerId="backyard_pool_studio"
              className="group relative flex items-center justify-between gap-4 overflow-hidden rounded-2xl bg-[#111312] px-6 py-5 text-white shadow-md transition-transform hover:-translate-y-0.5"
            >
              <div className="min-w-0 space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <Trees className="h-4 w-4 text-amber-400" />
                  <span className="text-sm font-extrabold uppercase tracking-wide">
                    Backyard &amp; Pool Studio
                  </span>
                  <span className="rounded-full bg-amber-500/20 px-2 py-0.5 text-[10px] font-bold text-amber-300">
                    Popular
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-neutral-300">
                  Preview pergolas, plunge pools, stone pavers &amp; drought-tolerant yards in seconds.
                </p>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-white px-4 py-2 text-xs font-bold text-neutral-950 transition-colors group-hover:bg-amber-50">
                Try now <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </TrackedPromoLink>
          </div>

          {/* GEO Answer-First Summary Box */}
          <div className="mx-auto mt-6 max-w-6xl rounded-2xl border border-border bg-muted/40 px-5 py-4 text-xs leading-relaxed text-muted-foreground sm:text-sm">
            <span className="mr-1.5 inline-flex items-center gap-1 font-semibold text-foreground">
              <Sparkles className="h-3.5 w-3.5 text-primary" />
              Quick Summary ({badge}):
            </span>
            {directAnswer}
          </div>
        </div>
      </section>

      {/* 3. Specialized AI Design Tools Directory */}
      <section className="border-t border-border bg-muted/25 py-14">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
                AI Interior, Landscape &amp; Staging Tools
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Purpose-built redesign studios for every room, yard, and listing workflow.
              </p>
            </div>
            <Link
              href="/room-styles"
              className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
            >
              Browse all styles <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {specializedTools.map((item) => (
              <div
                key={item.href}
                className="group flex flex-col justify-between rounded-2xl border border-border bg-card p-4 transition-all hover:border-primary/60 hover:shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <Link
                      href={item.href}
                      title={item.linkTitle}
                      className="text-sm font-bold text-foreground transition-colors group-hover:text-primary"
                    >
                      {item.title}
                    </Link>
                    <Layers className="h-4 w-4 shrink-0 text-muted-foreground group-hover:text-primary" />
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    {item.desc}
                  </p>
                </div>
                <Link
                  href={item.href}
                  title={item.ctaTitle}
                  className="mt-3 inline-flex items-center text-xs font-semibold text-primary hover:underline"
                >
                  Open tool →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Curated Styles Gallery */}
      <section className="border-t border-border py-14">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
                Try an Architectural Style
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Every preset is designed to retain walls, windows, and camera perspective while upgrading materials and lighting.
              </p>
            </div>
            <Link
              href="#studio"
              className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
            >
              Test in Studio <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {modeStyles.map((st) => (
              <div
                key={st.id}
                className="rounded-2xl border border-border bg-card p-4 transition-all hover:border-primary/50 hover:shadow-xs"
              >
                <div
                  className={`mb-3 h-20 w-full rounded-xl bg-gradient-to-br ${st.swatch} ring-1 ring-black/5`}
                />
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-bold text-foreground">{st.name}</h3>
                  {st.badge && (
                    <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-semibold text-primary">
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

      {/* 5. Why Homeowners & Real Estate Pros Switch */}
      <section className="border-t border-border bg-muted/25 py-14">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="mx-auto mb-9 max-w-2xl text-center">
            <h2 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
              Built for Real Projects — Not Monthly Subscription Traps
            </h2>
            <p className="mt-2 text-sm text-muted-foreground sm:text-base">
              Homeowners remodel one room at a time, and realtors stage listings on demand. Pay once
              for {ROOM_PACK_DAYS}-day credits instead of forgetting a recurring monthly bill.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {useCases.map((u) => (
              <div
                key={u.title}
                className="rounded-2xl border border-border bg-card p-6 shadow-2xs"
              >
                <CheckCircle2 className="mb-3 h-5 w-5 text-primary" />
                <h3 className="text-base font-bold text-foreground">{u.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{u.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Embedded Raphael-style One-Time Credit Packs (Direct Waffo Checkout!) */}
      <section id="pricing" className="scroll-mt-20 border-t border-border py-16">
        <RoomPricingClient embedded />
      </section>

      {/* 7. FAQ */}
      <section className="border-t border-border bg-muted/25 py-16">
        <div className="container mx-auto max-w-3xl px-4">
          <h2 className="mb-8 text-center text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
            Frequently Asked Questions
          </h2>
          <div className="space-y-3.5">
            {faqs.map((f) => (
              <div
                key={f.q}
                className="rounded-2xl border border-border bg-card p-5"
              >
                <h3 className="text-sm font-bold text-foreground sm:text-base">{f.q}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl border border-primary/25 bg-card p-6 text-center shadow-sm sm:flex-row sm:text-left">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Lock className="h-5 w-5" />
              </div>
              <div>
                <div className="text-sm font-bold text-foreground sm:text-base">
                  Ready to transform your room or listing?
                </div>
                <div className="text-xs text-muted-foreground">
                  {ROOM_TRIAL.enabled
                    ? `Try ${TRIAL_RENDERS} free render on your first generation, or unlock packs from `
                    : "Unlock one-time packs from "}
                  {STARTER_OFFER.summary} ({ROOM_PACK_DAYS}-day validity, MLS rights).
                </div>
              </div>
            </div>
            <Link
              href="#studio"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground transition-all hover:brightness-110"
            >
              Try Studio Now <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
