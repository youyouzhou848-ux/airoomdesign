import { ROOM_PACKS, STARTER_OFFER, ROOM_PACK_DAYS } from "@/config/room-billing";
import Link from "next/link";
import { CheckCircle2, Sparkles, ShieldCheck, Layers, ArrowRight } from "lucide-react";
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
  badge: string;
  h1: string;
  lead: string;
  directAnswer: string;
  useCases: { title: string; desc: string }[];
  faqs: FaqItem[];
}

export function DesignLandingPage({
  mode,
  initialSpaceType,
  initialCustomPrompt,
  badge,
  h1,
  lead,
  directAnswer,
  useCases,
  faqs,
}: LandingProps) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "AI Room Design Pro",
    applicationCategory: "DesignApplication",
    operatingSystem: "Web",
    url: "https://airoomdesign.pro",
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

  const modeStyles = DESIGN_STYLES.filter((s) => s.modes.includes(mode));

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

      {/* Hero + Embedded Studio */}
      <section className="relative overflow-hidden border-b border-border/60 bg-gradient-to-b from-emerald-500/10 via-background to-background pb-16 pt-12">
        <div className="container mx-auto px-4">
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
          {[
            { href: "/", title: "AI Room Design", desc: "All rooms & interior redesign" },
            { href: "/ai-kitchen-design", title: "AI Kitchen Design", desc: "Cabinets, islands & backsplashes" },
            { href: "/ai-bathroom-design", title: "AI Bathroom Design", desc: "Walk-in showers, vanities & tile" },
            { href: "/ai-living-room-design", title: "AI Living Room Design", desc: "Sofas, lighting & wall styling" },
            { href: "/ai-bedroom-design", title: "AI Bedroom Design", desc: "Cozy layouts & color palettes" },
            { href: "/ai-backyard-design", title: "AI Backyard Design", desc: "Pavers, lawns & outdoor living" },
            { href: "/ai-front-yard-design", title: "AI Front Yard Design", desc: "Walkways, borders & curb appeal" },
            { href: "/ai-patio-design", title: "AI Patio Design", desc: "Pergolas, fire pits & stone seating" },
            { href: "/ai-deck-design", title: "AI Deck Design", desc: "Composite & cedar deck layouts" },
            { href: "/exterior-paint-visualizer", title: "Exterior Paint Visualizer", desc: "Test house siding & trim colors" },
            { href: "/ai-furniture-removal", title: "AI Furniture Removal", desc: "Declutter & empty room photos" },
            { href: "/floor-plan-to-3d", title: "Floor Plan to 3D AI", desc: "Render 2D blueprints in 3D" },
            { href: "/ai-flooring-design", title: "AI Flooring Design", desc: "Preview hardwood, tile & LVP" },
            { href: "/ai-virtual-staging", title: "AI Virtual Staging", desc: "Furnish empty MLS listings" },
            { href: "/ai-landscape-design", title: "AI Landscape Design", desc: "Full yard & garden makeovers" },
            { href: "/ai-christmas-room-decor", title: "AI Christmas Room Decor", desc: "Festive holiday trees & lights" },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group rounded-xl border border-border/70 bg-card p-4 transition-all hover:border-emerald-500"
            >
              <div className="flex items-center justify-between">
                <span className="font-semibold text-foreground group-hover:text-emerald-500">
                  {item.title}
                </span>
                <Layers className="h-4 w-4 text-muted-foreground group-hover:text-emerald-500" />
              </div>
              <p className="mt-1 text-xs text-muted-foreground">{item.desc}</p>
            </Link>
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
