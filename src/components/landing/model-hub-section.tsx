import { ArrowRight, Sparkles, Scale, Wand2 } from "lucide-react";
import { LocaleLink } from "@/i18n/navigation";

interface ModelHubCard {
  id: string;
  name: string;
  vendor: string;
  badge?: string;
  tagline: string;
  specs: string;
  credits: string;
  href: string;
  generateHref?: string;
  accent: string;
}

const FRONTIER_MODELS: ModelHubCard[] = [
  {
    id: "happy-wan",
    name: "Happy Wan 1.0",
    vendor: "Alibaba · Wan 4.0",
    badge: "Hot",
    tagline: "Up to 45-second single-pass video with native audio & Standard/Prime tiers.",
    specs: "480p–1080p · up to 45s",
    credits: "From 4 cr/s",
    href: "/happy-wan",
    generateHref: "/text-to-video?model=happy-wan",
    accent: "from-rose-500/20 to-orange-500/10 border-rose-500/25",
  },
  {
    id: "gemini-omni-flash",
    name: "Gemini Omni 1.2 Flash",
    vendor: "Google · Omni Line",
    badge: "New",
    tagline: "Fast, budget-friendly 3–15s clips with synchronized native audio — live now.",
    specs: "720p–1080p · 5–15s",
    credits: "From 5 cr/s",
    href: "/gemini-omni-flash",
    generateHref: "/text-to-video?model=gemini-omni-flash",
    accent: "from-sky-500/20 to-indigo-500/10 border-sky-500/25",
  },
  {
    id: "veo-3-1",
    name: "Veo 3.1 & Lite",
    vendor: "Google DeepMind",
    badge: "Popular",
    tagline: "Photorealistic 8-second clips with native dialogue, SFX and keyframe control.",
    specs: "8s flat · Fast & Lite",
    credits: "6–10 cr/clip",
    href: "/veo-3-1",
    generateHref: "/text-to-video?model=veo-3.1",
    accent: "from-blue-500/20 to-cyan-500/10 border-blue-500/25",
  },
  {
    id: "wan-3-0",
    name: "Wan 3.0",
    vendor: "Alibaba Cloud",
    tagline: "Crisp 1080p motion with native sound and image-to-video animation.",
    specs: "720p–1080p · 5–15s",
    credits: "From 25 cr",
    href: "/wan-3",
    generateHref: "/text-to-video?model=wan-3.0",
    accent: "from-amber-500/20 to-orange-500/10 border-amber-500/25",
  },
  {
    id: "seedance-2-5",
    name: "Seedance 2.5",
    vendor: "ByteDance",
    tagline: "Multi-shot narrative storytelling with synchronized sound and 480p fast drafts.",
    specs: "480p–1080p · 5–15s",
    credits: "From 3 cr/s",
    href: "/seedance-2-5",
    generateHref: "/text-to-video?model=seedance-2.5",
    accent: "from-teal-500/20 to-emerald-500/10 border-teal-500/25",
  },
  {
    id: "kling-4-0",
    name: "Kling 4.0",
    vendor: "Kuaishou",
    tagline: "Cinematic camera motion control (orbits, tracking) with stereo audio.",
    specs: "720p–1080p · 5–15s",
    credits: "From 30 cr",
    href: "/kling-4",
    generateHref: "/text-to-video?model=kling-4.0",
    accent: "from-violet-500/20 to-purple-500/10 border-violet-500/25",
  },
  {
    id: "sora-2",
    name: "Sora 2",
    vendor: "OpenAI",
    tagline: "Classic ultra-low-cost multi-scene generation for rapid storyboarding.",
    specs: "10s / 15s · No watermark",
    credits: "2–3 cr/clip",
    href: "/sora-2",
    generateHref: "/text-to-video?model=sora-2",
    accent: "from-zinc-500/20 to-slate-500/10 border-zinc-500/25",
  },
  {
    id: "flux-3-1-video",
    name: "FLUX 3.1 Video",
    vendor: "Black Forest Labs",
    badge: "Coming Soon",
    tagline: "BFL's first video model with 5–20s clips and up to 8 references. Draft prompts free.",
    specs: "720p–4K · 5–20s",
    credits: "Waitlist open",
    href: "/flux-3-1-video",
    accent: "from-fuchsia-500/20 to-violet-500/10 border-fuchsia-500/25",
  },
];

const QUICK_CLUSTERS = [
  { label: "HappyWan vs HappyWan Prime", href: "/compare/happy-wan-vs-prime", icon: Scale },
  { label: "Kling 4.0 vs Seedance 2.5", href: "/compare/kling-4-vs-seedance-2-5", icon: Scale },
  { label: "Wan 3.0 vs Seedance 2.5", href: "/compare/wan-3-vs-seedance-2-5", icon: Scale },
  { label: "Free Veo 3.1 JSON Builder", href: "/tools/veo-3-1-json-prompt-generator", icon: Wand2 },
  { label: "Free Wan 3.0 Prompt Generator", href: "/tools/wan-3-prompt-generator", icon: Wand2 },
  { label: "Veo 3.1 Lite (6 Credits)", href: "/veo-3-1-lite", icon: Sparkles },
];

/**
 * Multi-Model Hub section inspired by Pollo.ai's "Every Frontier Model. One Platform."
 * Surfaces all active frontier models directly on the homepage for both user discovery and SEO link equity.
 */
export function ModelHubSection() {
  return (
    <section className="relative py-20 border-t border-white/10 bg-[#07070B]">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 text-xs font-medium text-violet-300 mb-3">
              <Sparkles className="h-3.5 w-3.5" />
              All-in-One Multi-Model Hub
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Every Frontier Video Model. One Credit Balance.
            </h2>
            <p className="mt-2 text-sm sm:text-base text-zinc-400 max-w-2xl">
              Switch between Happy Wan 1.0, Gemini Omni 1.2 Flash, Veo 3.1, Wan 3.0, Seedance 2.5,
              Kling 4.0 and Sora 2 in one workspace — transparent per-clip credits, failed runs
              auto-refunded.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <LocaleLink
              href="/models"
              className="inline-flex items-center gap-1.5 rounded-full bg-white text-black hover:bg-zinc-200 px-4 py-2 text-sm font-semibold transition-colors"
            >
              View All Models <ArrowRight className="h-4 w-4" />
            </LocaleLink>
            <LocaleLink
              href="/pricing"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] hover:bg-white/[0.09] px-4 py-2 text-sm font-medium text-zinc-100 transition-colors"
            >
              Credit Packs <ArrowRight className="h-4 w-4" />
            </LocaleLink>
          </div>
        </div>

        {/* 8-card Frontier Model Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {FRONTIER_MODELS.map((m) => (
            <div
              key={m.id}
              className={`group flex flex-col justify-between rounded-2xl border bg-gradient-to-br ${m.accent} bg-[#101018]/90 p-5 transition-all hover:-translate-y-0.5 hover:border-white/25`}
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div>
                    <LocaleLink
                      href={m.href}
                      className="text-base font-bold text-white group-hover:text-violet-200 transition-colors"
                    >
                      {m.name}
                    </LocaleLink>
                    <div className="text-[11px] text-zinc-400">{m.vendor}</div>
                  </div>
                  {m.badge && (
                    <span className="rounded-full bg-white/10 border border-white/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white shrink-0">
                      {m.badge}
                    </span>
                  )}
                </div>
                <p className="text-xs text-zinc-300 leading-relaxed mb-4">{m.tagline}</p>
              </div>

              <div className="pt-3 border-t border-white/10">
                <div className="flex items-center justify-between text-[11px] text-zinc-400 mb-3">
                  <span>{m.specs}</span>
                  <span className="font-semibold text-violet-300">{m.credits}</span>
                </div>
                <div className="flex items-center gap-2">
                  <LocaleLink
                    href={m.href}
                    className="flex-1 text-center rounded-lg border border-white/15 bg-white/[0.04] hover:bg-white/[0.1] px-3 py-1.5 text-xs font-medium text-zinc-100 transition-colors"
                  >
                    Model Page
                  </LocaleLink>
                  {m.generateHref && (
                    <LocaleLink
                      href={m.generateHref}
                      className="flex-1 text-center rounded-lg bg-white text-black hover:bg-zinc-200 px-3 py-1.5 text-xs font-semibold transition-colors"
                    >
                      Try Now
                    </LocaleLink>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Comparisons & Free Prompt Tools strip */}
        <div className="mt-8 rounded-2xl border border-white/10 bg-[#101018]/70 p-4 sm:p-5">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400 mr-1">
              Comparisons & Free Tools:
            </span>
            {QUICK_CLUSTERS.map((item) => {
              const Icon = item.icon;
              return (
                <LocaleLink
                  key={item.href}
                  href={item.href}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] hover:bg-white/[0.1] px-3.5 py-1.5 text-xs font-medium text-zinc-200 transition-colors"
                >
                  <Icon className="h-3.5 w-3.5 text-violet-300" />
                  {item.label}
                </LocaleLink>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
