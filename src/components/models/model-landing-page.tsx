"use client";

import { useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useLocale } from "next-intl";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Coins,
  Copy,
  Play,
  ShieldCheck,
  Sparkles,
  Wand2,
} from "lucide-react";
import { LocaleLink } from "@/i18n/navigation";
import { siteConfig } from "@/config/site";

export interface ModelLandingSpec {
  internalId: string;
  name: string;
  badge: string;
  accentGradient: string;
  headline: string;
  subheadline: string;
  samplePrompt: string;
  creditSummary: Array<{ tier: string; credits: string; note: string }>;
  highlights: Array<{ title: string; description: string }>;
  faqs: Array<{ q: string; a: string }>;
  disclaimerEntity: string;
  companionTool?: {
    label: string;
    description: string;
    href: string;
  };
  /** Optional two-column comparison section (e.g. Lite vs Fast) */
  tierComparison?: {
    title: string;
    subtitle: string;
    columns: [string, string];
    rows: Array<{ aspect: string; a: string; b: string }>;
  };
  /** When set, generation is not live yet: prompt box becomes draft+copy,
   *  generate buttons are replaced by a waitlist CTA. */
  waitlist?: {
    note: string;
    ctaLabel: string;
    ctaHref: string;
  };
}

export function ModelLandingPage({ spec }: { spec: ModelLandingSpec }) {
  const router = useRouter();
  const pathname = usePathname();
  const locale = useLocale();
  const [prompt, setPrompt] = useState(spec.samplePrompt);
  const [copied, setCopied] = useState(false);

  const quickPresets = [
    { label: "Featured", text: spec.samplePrompt },
    {
      label: "Product Ad",
      text: "A sleek matte-black mechanical watch rotating slowly on dark volcanic stone, crisp studio rim lighting, micro water droplets misting through the air, macro cinema lens, subtle mechanical ticking and deep ambient bass.",
    },
    {
      label: "Cinematic Scene",
      text: "A lone traveler holding a glowing lantern walks across a misty wooden bridge at blue hour, camera smoothly tracks forward at eye level, soft rain ripples on the river below, atmospheric wind and distant chime.",
    },
    {
      label: "Social Hook",
      text: "Overhead close-up of sizzling street-food dumplings being lifted with chopsticks in a neon-lit night market, warm steam catching bokeh lights, crisp sizzle and lively crowd ambiance.",
    },
  ];

  const pageUrl = `${siteConfig.url}${pathname || ""}`;
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
        { "@type": "ListItem", position: 2, name: "AI Video Models", item: `${siteConfig.url}/models` },
        { "@type": "ListItem", position: 3, name: spec.name, item: pageUrl },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: `${spec.name} on NanoVideo`,
      applicationCategory: "MultimediaApplication",
      operatingSystem: "Web",
      url: pageUrl,
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      description: spec.subheadline,
    },
    {
      "@context": "https://schema.org",
      "@type": "HowTo",
      name: `How to Generate Videos with ${spec.name} on NanoVideo`,
      step: [
        {
          "@type": "HowToStep",
          position: 1,
          name: "Write a prompt or upload a reference image",
          text: `Describe your subject, motion, camera movement and audio cue, or upload a starting image to animate with ${spec.name}.`,
        },
        {
          "@type": "HowToStep",
          position: 2,
          name: "Pick duration, aspect ratio and resolution",
          text: "Review the exact credit cost upfront before generating — failed runs are refunded automatically.",
        },
        {
          "@type": "HowToStep",
          position: 3,
          name: "Generate, compare and download in HD",
          text: "Render your clip in the browser, download watermark-free MP4, or test the same prompt on another model from the same credit balance.",
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: spec.faqs.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    },
  ];

  const launchGenerator = (mode: "text-to-video" | "image-to-video") => {
    try {
      localStorage.setItem(
        "nanovideo_prefill_prompt",
        JSON.stringify({
          model: spec.internalId,
          promptText: prompt.trim() || spec.samplePrompt,
          source: `model-page-${spec.internalId}`,
          timestamp: Date.now(),
        })
      );
      sessionStorage.setItem("videofly_pending_prompt", prompt.trim() || spec.samplePrompt);
    } catch {
      // ignore storage errors
    }
    router.push(`/${locale}/${mode}?model=${encodeURIComponent(spec.internalId)}`);
  };

  const copyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(prompt.trim() || spec.samplePrompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard unavailable — user can still select the text manually
    }
  };

  return (
    <div className="min-h-screen bg-[#07070B] text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      {/* Subtle ambient glow */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden -z-10">
        <div
          className={`absolute -top-40 left-1/2 -translate-x-1/2 h-[420px] w-[760px] rounded-full bg-gradient-to-r ${spec.accentGradient} opacity-20 blur-3xl`}
        />
      </div>

      {/* Hero + Inline Prompt Box */}
      <section className="container mx-auto px-4 pt-10 pb-12 md:pt-14">
        <div className="max-w-4xl mx-auto text-center space-y-5">
          {/* Visible Breadcrumb (Pollo-style SEO trail) */}
          <nav
            aria-label="Breadcrumb"
            className="flex items-center justify-center gap-1.5 text-xs text-zinc-400"
          >
            <LocaleLink href="/" className="hover:text-white transition-colors">
              Home
            </LocaleLink>
            <ChevronRight className="h-3.5 w-3.5 text-zinc-600" />
            <LocaleLink href="/models" className="hover:text-white transition-colors">
              AI Video Models
            </LocaleLink>
            <ChevronRight className="h-3.5 w-3.5 text-zinc-600" />
            <span className="text-zinc-200 font-medium">{spec.name}</span>
          </nav>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.06] border border-white/10 text-xs font-medium text-zinc-200">
            <Sparkles className="h-3.5 w-3.5 text-violet-400" />
            {spec.badge}
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight bg-gradient-to-b from-white via-white to-white/75 bg-clip-text text-transparent">
            {spec.headline}
          </h1>

          <p className="text-base sm:text-lg text-zinc-400 max-w-2xl mx-auto leading-relaxed">
            {spec.subheadline}
          </p>

          {/* Inline Interactive Prompt Starter */}
          <div className="mt-8 rounded-2xl border border-white/10 bg-[#101018]/90 p-4 sm:p-5 text-left shadow-2xl shadow-black/40">
            <label className="block text-xs font-medium text-zinc-400 mb-2">
              {spec.waitlist
                ? `Draft your ${spec.name} prompt now — generation goes live ${spec.waitlist.note}`
                : `Try a ${spec.name} prompt right now`}
            </label>
            <textarea
              rows={3}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              className="w-full rounded-xl bg-black/50 border border-white/10 px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-violet-400/60 leading-relaxed"
            />
            {/* Quick-fill prompt presets (Pollo-style frictionless starter) */}
            <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
              <span className="inline-flex items-center gap-1 text-[11px] text-zinc-500 mr-1">
                <Wand2 className="h-3 w-3" /> Try prompt:
              </span>
              {quickPresets.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => setPrompt(preset.text)}
                  className="rounded-full border border-white/10 bg-white/[0.03] hover:bg-white/[0.09] px-2.5 py-1 text-[11px] text-zinc-300 transition-colors"
                >
                  {preset.label}
                </button>
              ))}
            </div>
            <div className="mt-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-400">
                {spec.waitlist ? (
                  <span className="inline-flex items-center gap-1.5">
                    <Sparkles className="h-3.5 w-3.5 text-violet-400" />
                    Prompt drafts are free — save them for launch day
                  </span>
                ) : (
                  <>
                    <span className="inline-flex items-center gap-1.5">
                      <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                      Failed runs auto-refunded
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Coins className="h-3.5 w-3.5 text-amber-400" />
                      One-time credit packs supported
                    </span>
                  </>
                )}
              </div>

              <div className="flex items-center gap-2.5">
                {spec.waitlist ? (
                  <>
                    <button
                      type="button"
                      onClick={copyPrompt}
                      className="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium border border-white/15 bg-white/[0.04] hover:bg-white/[0.09] text-zinc-100 transition-colors inline-flex items-center gap-2"
                    >
                      {copied ? (
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                      {copied ? "Copied" : "Copy prompt"}
                    </button>
                    <LocaleLink
                      href={spec.waitlist.ctaHref}
                      className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-white bg-gradient-to-r ${spec.accentGradient} hover:brightness-110 transition-all shadow-lg inline-flex items-center gap-2`}
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      {spec.waitlist.ctaLabel}
                    </LocaleLink>
                  </>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => launchGenerator("image-to-video")}
                      className="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium border border-white/15 bg-white/[0.04] hover:bg-white/[0.09] text-zinc-100 transition-colors"
                    >
                      Image to Video
                    </button>
                    <button
                      type="button"
                      onClick={() => launchGenerator("text-to-video")}
                      className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-white bg-gradient-to-r ${spec.accentGradient} hover:brightness-110 transition-all shadow-lg flex items-center gap-2`}
                    >
                      <Play className="h-3.5 w-3.5 fill-current" />
                      Generate with {spec.name}
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>

          {spec.companionTool && (
            <div className="pt-2">
              <LocaleLink
                href={spec.companionTool.href}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-500/10 border border-violet-400/25 text-xs sm:text-sm text-violet-200 hover:bg-violet-500/20 transition-colors"
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>{spec.companionTool.label}:</span>
                <span className="text-zinc-300 hidden sm:inline">
                  {spec.companionTool.description}
                </span>
                <ArrowRight className="h-3.5 w-3.5" />
              </LocaleLink>
            </div>
          )}
        </div>
      </section>

      {/* Highlights Grid */}
      <section className="container mx-auto px-4 py-12 border-t border-white/10">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-5">
          {spec.highlights.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-white/10 bg-[#101018]/80 p-5 space-y-2"
            >
              <CheckCircle2 className="h-5 w-5 text-violet-400" />
              <h2 className="text-base font-semibold text-white">{item.title}</h2>
              <p className="text-sm text-zinc-400 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pollo-style Prompt | Sample Output Semantic Showcase Table */}
      <section className="container mx-auto px-4 py-12 border-t border-white/10">
        <div className="max-w-5xl mx-auto">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-white">
              {spec.name} Prompt Ideas &amp; AI Video Showcase
            </h2>
            <p className="text-sm text-zinc-400 mt-1">
              Click any prompt below to load it into the box above and render with {spec.name}.
              Videos shown are NanoVideo platform showcase samples.
            </p>
          </div>
          <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#101018]/90">
            <table className="w-full text-left text-sm">
              <thead className="bg-white/[0.03] border-b border-white/10 text-xs uppercase text-zinc-400">
                <tr>
                  <th className="px-5 py-3.5 font-medium w-1/2">Prompt &amp; Direction</th>
                  <th className="px-5 py-3.5 font-medium w-1/2">Sample Output</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {[
                  {
                    tag: "Cinematic Landscape",
                    prompt:
                      "Sweeping aerial drone glide over snow-dusted alpine peaks at sunrise, golden shafts of light piercing low valley mist, ultra-sharp 24fps cinema lens, ambient mountain wind.",
                    video: "/videos/examples/cinematic-mountain.mp4",
                    poster: "/videos/examples/cinematic-mountain-poster.jpg",
                  },
                  {
                    tag: "Urban Night Neon",
                    prompt:
                      "Rain-slicked neon downtown street at midnight, reflections shimmering across wet asphalt, slow tracking shot following glowing taillights, distant city hum and gentle rain.",
                    video: "/videos/examples/urban-night.mp4",
                    poster: "/videos/examples/urban-night-poster.jpg",
                  },
                  {
                    tag: "Ocean Sunset",
                    prompt:
                      "Golden-hour ocean waves rolling gently onto a quiet shoreline, warm amber light reflecting across the water surface, slow handheld pan, crisp surf and coastal breeze.",
                    video: "/videos/examples/ocean-sunset.mp4",
                    poster: "/videos/examples/ocean-sunset-poster.jpg",
                  },
                ].map((sample) => (
                  <tr key={sample.tag} className="align-top hover:bg-white/[0.02]">
                    <td className="px-5 py-5 space-y-3">
                      <span className="inline-flex rounded-full border border-violet-500/30 bg-violet-500/10 px-2.5 py-0.5 text-[11px] font-medium text-violet-300">
                        {sample.tag}
                      </span>
                      <p className="text-sm text-zinc-200 leading-relaxed">{sample.prompt}</p>
                      <button
                        type="button"
                        onClick={() => {
                          setPrompt(sample.prompt);
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        }}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.05] hover:bg-white/[0.12] px-3 py-1.5 text-xs font-medium text-white transition-colors"
                      >
                        <Wand2 className="h-3.5 w-3.5 text-violet-300" />
                        Load prompt &amp; try with {spec.name}
                      </button>
                    </td>
                    <td className="px-5 py-5">
                      <video
                        src={sample.video}
                        poster={sample.poster}
                        controls
                        muted
                        loop
                        playsInline
                        preload="none"
                        className="w-full max-w-sm rounded-xl border border-white/10 bg-black aspect-video object-cover"
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Optional tier comparison table */}
      {spec.tierComparison && (
        <section className="container mx-auto px-4 py-12 border-t border-white/10">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold text-white">{spec.tierComparison.title}</h2>
            <p className="text-sm text-zinc-400 mt-1 mb-6">{spec.tierComparison.subtitle}</p>
            <div className="rounded-2xl border border-white/10 bg-[#101018]/90 overflow-hidden">
              <table className="w-full text-left text-sm">
                <thead className="bg-white/[0.03] border-b border-white/10 text-xs uppercase text-zinc-400">
                  <tr>
                    <th className="px-5 py-3.5 font-medium">Aspect</th>
                    <th className="px-5 py-3.5 font-medium">{spec.tierComparison.columns[0]}</th>
                    <th className="px-5 py-3.5 font-medium">{spec.tierComparison.columns[1]}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {spec.tierComparison.rows.map((row) => (
                    <tr key={row.aspect} className="hover:bg-white/[0.02]">
                      <td className="px-5 py-3.5 font-medium text-white">{row.aspect}</td>
                      <td className="px-5 py-3.5 text-zinc-300">{row.a}</td>
                      <td className="px-5 py-3.5 text-zinc-300">{row.b}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {/* Transparent Credit Pricing Table */}
      <section className="container mx-auto px-4 py-12 border-t border-white/10">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <h2 className="text-2xl font-bold text-white">
                Transparent {spec.name} Credit Pricing
              </h2>
              <p className="text-sm text-zinc-400 mt-1">
                Know exact credit costs upfront — no hidden tiers, automatic refunds on failed jobs.
              </p>
            </div>
            <LocaleLink
              href="/pricing"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-violet-300 hover:text-violet-200"
            >
              View Credit Packs & Plans
              <ArrowRight className="h-4 w-4" />
            </LocaleLink>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#101018]/90 overflow-hidden">
            <table className="w-full text-left text-sm">
              <thead className="bg-white/[0.03] border-b border-white/10 text-xs uppercase text-zinc-400">
                <tr>
                  <th className="px-5 py-3.5 font-medium">Mode / Resolution</th>
                  <th className="px-5 py-3.5 font-medium">Credit Cost</th>
                  <th className="px-5 py-3.5 font-medium">Best For</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {spec.creditSummary.map((row) => (
                  <tr key={row.tier} className="hover:bg-white/[0.02]">
                    <td className="px-5 py-3.5 font-medium text-white">{row.tier}</td>
                    <td className="px-5 py-3.5 text-violet-300 font-semibold">{row.credits}</td>
                    <td className="px-5 py-3.5 text-zinc-400">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Cross-Model Switcher */}
      <section className="container mx-auto px-4 py-10 border-t border-white/10">
        <div className="max-w-4xl mx-auto flex flex-wrap items-center justify-center gap-2.5">
          <span className="text-xs text-zinc-500 mr-1">Explore other models on NanoVideo:</span>
          {[
            { label: "Veo 3.1", href: "/veo-3-1" },
            { label: "Veo 3.1 Lite", href: "/veo-3-1-lite" },
            { label: "Wan 3.0", href: "/wan-3" },
            { label: "HappyWan", href: "/happy-wan" },
            { label: "HappyWan vs Prime", href: "/compare/happy-wan-vs-prime" },
            { label: "FLUX 3.1 Video", href: "/flux-3-1-video" },
            { label: "Gemini Omni Flash", href: "/gemini-omni-flash" },
            { label: "Seedance 2.5", href: "/seedance-2-5" },
            { label: "Kling 4.0", href: "/kling-4" },
            { label: "Kling 4.0 vs Seedance 2.5", href: "/compare/kling-4-vs-seedance-2-5" },
            { label: "Free Veo 3.1 JSON Builder", href: "/tools/veo-3-1-json-prompt-generator" },
            { label: "Free Wan 3.0 Prompt Generator", href: "/tools/wan-3-prompt-generator" },
          ].map((link) => (
            <LocaleLink
              key={link.href}
              href={link.href}
              className="px-3.5 py-1.5 rounded-full text-xs font-medium bg-white/[0.04] hover:bg-white/[0.1] border border-white/10 text-zinc-300 transition-colors"
            >
              {link.label}
            </LocaleLink>
          ))}
        </div>
      </section>

      {/* How to Use in 3 Steps (Matches HowTo JSON-LD) */}
      <section className="container mx-auto px-4 py-12 border-t border-white/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-white text-center mb-2">
            How to Use {spec.name} on NanoVideo
          </h2>
          <p className="text-sm text-zinc-400 text-center mb-8">
            Go from idea or reference image to watermark-free HD video in three steps.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="rounded-2xl border border-white/10 bg-[#101018]/80 p-5">
              <div className="text-xs font-semibold uppercase tracking-wider text-violet-300 mb-2">
                Step 01
              </div>
              <h3 className="text-base font-semibold text-white mb-2">
                Write a Prompt or Upload an Image
              </h3>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Start in{" "}
                <LocaleLink href="/text-to-video" className="text-violet-300 hover:underline">
                  Text to Video
                </LocaleLink>{" "}
                or animate a still frame in{" "}
                <LocaleLink href="/image-to-video" className="text-violet-300 hover:underline">
                  Image to Video
                </LocaleLink>{" "}
                with camera and audio cues.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-[#101018]/80 p-5">
              <div className="text-xs font-semibold uppercase tracking-wider text-violet-300 mb-2">
                Step 02
              </div>
              <h3 className="text-base font-semibold text-white mb-2">
                Choose Duration & Resolution
              </h3>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Pick aspect ratio, clip length, and quality. Exact credit cost is displayed upfront
                — failed runs are refunded automatically.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-[#101018]/80 p-5">
              <div className="text-xs font-semibold uppercase tracking-wider text-violet-300 mb-2">
                Step 03
              </div>
              <h3 className="text-base font-semibold text-white mb-2">
                Render, Compare & Download
              </h3>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Download your MP4 directly or re-run the same prompt on Veo 3.1, Happy Wan, Wan 3.0
                or Kling 4.0 from one balance.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="container mx-auto px-4 py-12 border-t border-white/10">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold text-white text-center mb-8">
            {spec.name} Frequently Asked Questions
          </h2>
          <div className="space-y-3">
            {spec.faqs.map((item) => (
              <details
                key={item.q}
                className="group rounded-2xl border border-white/10 bg-[#101018]/80 px-5 py-4"
              >
                <summary className="cursor-pointer list-none flex items-center justify-between font-medium text-sm sm:text-base text-white">
                  <span>{item.q}</span>
                  <ChevronDown className="h-4 w-4 text-zinc-400 group-open:rotate-180 transition-transform shrink-0 ml-4" />
                </summary>
                <p className="mt-3 text-sm text-zinc-400 leading-relaxed">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Final Conversion CTA (Pollo-style closing block) */}
      <section className="container mx-auto px-4 py-12 border-t border-white/10">
        <div
          className={`max-w-4xl mx-auto rounded-3xl border border-white/15 bg-gradient-to-br ${spec.accentGradient} p-[1px]`}
        >
          <div className="rounded-3xl bg-[#0B0B12]/95 px-6 py-10 text-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              Start Creating with {spec.name} on NanoVideo
            </h2>
            <p className="mt-2 text-sm sm:text-base text-zinc-400 max-w-xl mx-auto">
              One-time credit packs from $14.90 — no subscription required, failed generations
              auto-refunded, and every frontier model in one workspace.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              {spec.waitlist ? (
                <LocaleLink
                  href={spec.waitlist.ctaHref}
                  className={`px-6 py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r ${spec.accentGradient} hover:brightness-110 transition-all inline-flex items-center gap-2`}
                >
                  <Sparkles className="h-4 w-4" />
                  {spec.waitlist.ctaLabel}
                </LocaleLink>
              ) : (
                <button
                  type="button"
                  onClick={() => launchGenerator("text-to-video")}
                  className={`px-6 py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r ${spec.accentGradient} hover:brightness-110 transition-all inline-flex items-center gap-2`}
                >
                  <Play className="h-4 w-4 fill-current" />
                  Try {spec.name} Now
                </button>
              )}
              <LocaleLink
                href="/pricing"
                className="px-6 py-3 rounded-xl text-sm font-medium border border-white/15 bg-white/[0.04] hover:bg-white/[0.09] text-zinc-100 transition-colors inline-flex items-center gap-1.5"
              >
                View Credit Packs <ArrowRight className="h-4 w-4" />
              </LocaleLink>
            </div>
          </div>
        </div>
      </section>

      {/* Independent Platform Compliance Disclaimer */}
      <section className="container mx-auto px-4 pb-12">
        <div className="max-w-4xl mx-auto rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3 text-center text-xs text-zinc-500">
          NanoVideo is an independent multi-model AI video platform and is not affiliated with,
          endorsed by, or sponsored by {spec.disclaimerEntity}. All trademarks belong to their
          respective owners. All generations are subject to our Acceptable Use Policy.
        </div>
      </section>
    </div>
  );
}
