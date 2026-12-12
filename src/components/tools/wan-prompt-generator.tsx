"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useLocale } from "next-intl";
import { Check, Copy, Play, Shuffle, Wand2 } from "lucide-react";
import { LocaleLink } from "@/i18n/navigation";

/**
 * Free Wan 3.0 prompt generator: pick scene parts, get a live-composed
 * Wan 3.0 prompt, then one-click generate on NanoVideo (model preselected).
 */

const CAMERA_MOVES = [
  "slow push-in",
  "orbit around the subject",
  "handheld follow shot",
  "crane up reveal",
  "static tripod shot",
  "whip pan transition",
];

const LIGHTING = [
  "warm golden-hour light",
  "soft diffused window light",
  "moody neon night lighting",
  "bright overcast daylight",
  "dramatic rim lighting",
  "cozy candle-lit glow",
];

const AUDIO = [
  "ambient street sounds and distant chatter",
  "gentle rain and soft thunder",
  "upbeat acoustic music",
  "natural birdsong and wind",
  "subtle café murmur and espresso machine hiss",
  "crackling fire and quiet room tone",
];

const STYLES = [
  "photorealistic 1080p",
  "cinematic film look, shallow depth of field",
  "cozy lifestyle commercial",
  "vibrant social-media ready look",
  "documentary realism",
  "soft dreamy pastel grade",
];

const PRESETS: Array<{ label: string; subject: string; action: string }> = [
  {
    label: "Product hero",
    subject: "a matte-black wireless earbud case on a stone table",
    action: "the lid flips open slowly, one earbud rising gently into frame",
  },
  {
    label: "Food story",
    subject: "a steaming bowl of tonkotsu ramen on a wooden counter",
    action: "chopsticks lift glossy noodles, steam curling into the light",
  },
  {
    label: "Character moment",
    subject: "an old fisherman mending nets at a harbor pier",
    action: "he pauses, looks out at the horizon and smiles slightly",
  },
  {
    label: "Nature reveal",
    subject: "a moss-covered waterfall in a dense fern forest",
    action: "morning mist drifts through as the sun breaks over the canopy",
  },
];

function WanPromptGenerator() {
  const router = useRouter();
  const locale = useLocale();

  const [subject, setSubject] = useState(PRESETS[0].subject);
  const [action, setAction] = useState(PRESETS[0].action);
  const [camera, setCamera] = useState(CAMERA_MOVES[0]);
  const [lighting, setLighting] = useState(LIGHTING[0]);
  const [audio, setAudio] = useState(AUDIO[0]);
  const [style, setStyle] = useState(STYLES[0]);
  const [copied, setCopied] = useState(false);

  const prompt = useMemo(() => {
    const parts = [
      `${subject.trim()}`,
      action.trim() ? `${action.trim()}` : "",
      `Camera: ${camera}`,
      `Lighting: ${lighting}`,
      `Style: ${style}`,
      `Audio: ${audio}`,
    ].filter(Boolean);
    return `${parts.join(". ")}.`;
  }, [subject, action, camera, lighting, audio, style]);

  const shuffle = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];

  const randomize = () => {
    const preset = shuffle(PRESETS);
    setSubject(preset.subject);
    setAction(preset.action);
    setCamera(shuffle(CAMERA_MOVES));
    setLighting(shuffle(LIGHTING));
    setAudio(shuffle(AUDIO));
    setStyle(shuffle(STYLES));
  };

  const copyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(prompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard unavailable — textarea below is selectable
    }
  };

  const generate = () => {
    try {
      localStorage.setItem(
        "nanovideo_prefill_prompt",
        JSON.stringify({
          model: "wan-3.0",
          promptText: prompt,
          source: "wan-3-prompt-generator",
          timestamp: Date.now(),
        })
      );
      sessionStorage.setItem("videofly_pending_prompt", prompt);
    } catch {
      // ignore storage errors
    }
    router.push(`/${locale}/text-to-video?model=${encodeURIComponent("wan-3.0")}`);
  };

  const selectClass =
    "w-full rounded-xl bg-black/50 border border-white/10 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-violet-400/60";

  return (
    <div className="min-h-screen bg-[#07070B] text-white">
      <div className="pointer-events-none fixed inset-0 overflow-hidden -z-10">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 h-[420px] w-[760px] rounded-full bg-gradient-to-r from-orange-500 via-amber-500 to-rose-500 opacity-20 blur-3xl" />
      </div>

      <section className="container mx-auto px-4 pt-14 pb-8 md:pt-20">
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.06] border border-white/10 text-xs font-medium text-zinc-200">
            <Wand2 className="h-3.5 w-3.5 text-amber-400" />
            Free · No login · Wan 3.0 with native audio
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight bg-gradient-to-b from-white via-white to-white/75 bg-clip-text text-transparent">
            Wan 3.0 Prompt Generator
          </h1>
          <p className="text-base sm:text-lg text-zinc-400 leading-relaxed">
            Pick the scene parts, get a structured Wan 3.0 prompt — then send it straight to the
            generator with the model preselected. 720p drafts cost 25 credits per 5 seconds.
          </p>
        </div>
      </section>

      {/* Builder */}
      <section className="container mx-auto px-4 pb-12">
        <div className="max-w-3xl mx-auto rounded-2xl border border-white/10 bg-[#101018]/90 p-5 sm:p-6 space-y-5 shadow-2xl shadow-black/40">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-zinc-500 mr-1">Quick presets:</span>
            {PRESETS.map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={() => {
                  setSubject(p.subject);
                  setAction(p.action);
                }}
                className="px-3 py-1.5 rounded-full text-xs font-medium bg-white/[0.04] hover:bg-white/[0.1] border border-white/10 text-zinc-300 transition-colors"
              >
                {p.label}
              </button>
            ))}
            <button
              type="button"
              onClick={randomize}
              className="px-3 py-1.5 rounded-full text-xs font-medium bg-amber-500/10 hover:bg-amber-500/20 border border-amber-400/25 text-amber-200 transition-colors inline-flex items-center gap-1.5"
            >
              <Shuffle className="h-3 w-3" /> Surprise me
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-zinc-400 mb-2">Subject</label>
              <input
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className={selectClass}
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-zinc-400 mb-2">Action beat</label>
              <input
                value={action}
                onChange={(e) => setAction(e.target.value)}
                className={selectClass}
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-zinc-400 mb-2">Camera</label>
              <select value={camera} onChange={(e) => setCamera(e.target.value)} className={selectClass}>
                {CAMERA_MOVES.map((c) => (
                  <option key={c} value={c} className="bg-[#101018]">
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-zinc-400 mb-2">Lighting</label>
              <select value={lighting} onChange={(e) => setLighting(e.target.value)} className={selectClass}>
                {LIGHTING.map((l) => (
                  <option key={l} value={l} className="bg-[#101018]">
                    {l}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-zinc-400 mb-2">Style</label>
              <select value={style} onChange={(e) => setStyle(e.target.value)} className={selectClass}>
                {STYLES.map((s) => (
                  <option key={s} value={s} className="bg-[#101018]">
                    {s}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-zinc-400 mb-2">Native audio</label>
              <select value={audio} onChange={(e) => setAudio(e.target.value)} className={selectClass}>
                {AUDIO.map((a) => (
                  <option key={a} value={a} className="bg-[#101018]">
                    {a}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-zinc-400 mb-2">
              Your Wan 3.0 prompt — composed live from the fields above
            </label>
            <textarea
              rows={4}
              value={prompt}
              readOnly
              className="w-full rounded-xl bg-black/50 border border-white/10 px-4 py-3 text-sm text-zinc-200 leading-relaxed select-all"
            />
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <span className="text-xs text-zinc-500">
              Works with text-to-video and image-to-video on NanoVideo
            </span>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={copyPrompt}
                className="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium border border-white/15 bg-white/[0.04] hover:bg-white/[0.09] text-zinc-100 transition-colors inline-flex items-center gap-2"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? "Copied" : "Copy"}
              </button>
              <button
                type="button"
                onClick={generate}
                className="px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-orange-500 via-amber-500 to-rose-500 hover:brightness-110 transition-all shadow-lg inline-flex items-center gap-2"
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                Generate with Wan 3.0
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* How-to + FAQ */}
      <section className="container mx-auto max-w-3xl px-4 pb-16 space-y-8">
        <div className="rounded-2xl border border-white/10 bg-[#101018]/80 p-5 text-sm text-zinc-400 leading-relaxed">
          <h2 className="text-base font-semibold text-white mb-2">What makes a good Wan 3.0 prompt?</h2>
          <p>
            Wan 3.0 follows sequential action best when you name one clear subject, one visible
            action beat, an explicit camera move, and a lighting mood — then let the native audio
            layer match the scene. The generator above assembles all five parts in the order the
            model responds to; edit any field to taste before you generate.
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <LocaleLink
            href="/wan-3"
            className="px-3.5 py-1.5 rounded-full text-xs font-medium bg-white/[0.04] hover:bg-white/[0.1] border border-white/10 text-zinc-300 transition-colors"
          >
            Wan 3.0 model page
          </LocaleLink>
          <LocaleLink
            href="/wan-3/image-to-video"
            className="px-3.5 py-1.5 rounded-full text-xs font-medium bg-white/[0.04] hover:bg-white/[0.1] border border-white/10 text-zinc-300 transition-colors"
          >
            Wan 3.0 image-to-video
          </LocaleLink>
          <LocaleLink
            href="/compare/wan-3-vs-seedance-2-5"
            className="px-3.5 py-1.5 rounded-full text-xs font-medium bg-white/[0.04] hover:bg-white/[0.1] border border-white/10 text-zinc-300 transition-colors"
          >
            Wan 3.0 vs Seedance 2.5
          </LocaleLink>
        </div>
      </section>
    </div>
  );
}

export default WanPromptGenerator;
