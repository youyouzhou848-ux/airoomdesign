"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useLocale } from "next-intl";
import {
  Check,
  ChevronDown,
  ChevronUp,
  Code2,
  Copy,
  Download,
  FileText,
  Film,
  Layers,
  Play,
  Sparkles,
  Volume2,
  Wand2,
} from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/components/ui";

export interface VeoPromptFormState {
  presetId: string;
  aspectRatio: "16:9" | "9:16";
  durationSeconds: 4 | 6 | 8;
  subject: string;
  environment: string;
  actionBeats: string;
  shotType: string;
  cameraMovement: string;
  lightingStyle: string;
  dialogue: string;
  sfx: string;
  ambient: string;
  noMusic: boolean;
  musicStyle: string;
  startFrameNote: string;
  endFrameNote: string;
  ingredients: string;
  negativeConstraints: string;
}

interface PresetItem {
  id: string;
  label: string;
  tag: string;
  accent: string;
  state: Omit<VeoPromptFormState, "presetId">;
}

const PRESETS: PresetItem[] = [
  {
    id: "product_commercial",
    label: "Product Commercial",
    tag: "Ad",
    accent: "from-violet-500/20 to-fuchsia-500/20 border-violet-400/30 text-violet-200",
    state: {
      aspectRatio: "16:9",
      durationSeconds: 8,
      subject: "Matte ceramic pour-over coffee dripper on a warm walnut counter",
      environment: "Minimalist sunlit kitchen at golden hour, soft steam rising in crisp morning air",
      actionBeats:
        "0-3s: Hot water pours in a steady spiral from a matte black gooseneck kettle\n3-6s: Coffee grounds bloom with rich golden crema as camera slowly orbits\n6-8s: Macro close-up of dark espresso-like coffee dripping into a clear glass carafe",
      shotType: "Macro Close-up",
      cameraMovement: "Slow Orbit Right",
      lightingStyle: "Golden Hour Side Lighting, 85mm Macro, Shallow DOF",
      dialogue: "",
      sfx: "gentle water pouring, soft coffee bubbling, faint ceramic clink",
      ambient: "quiet sunlit kitchen room tone",
      noMusic: true,
      musicStyle: "",
      startFrameNote: "Dry coffee grounds centered in ceramic dripper, kettle entering top-right",
      endFrameNote: "Steaming glass carafe half-filled with amber coffee, warm lens flare",
      ingredients: "ceramic_dripper, gooseneck_kettle, glass_carafe",
      negativeConstraints: "no watermark, no on-screen text, no morphing artifacts",
    },
  },
  {
    id: "cinematic_scene",
    label: "Cinematic Scene",
    tag: "Film",
    accent: "from-sky-500/20 to-cyan-500/20 border-sky-400/30 text-sky-200",
    state: {
      aspectRatio: "16:9",
      durationSeconds: 8,
      subject: "A lone traveler in a weathered wool coat standing on a wet volcanic cliff",
      environment: "Misty Nordic coastline at twilight, dark waves crashing far below",
      actionBeats:
        "0-4s: Wind ripples the traveler's coat as mist drifts across the jagged rocks\n4-8s: Camera glides forward past their shoulder to reveal a distant lighthouse beam cutting through fog",
      shotType: "Wide Establishing Shot",
      cameraMovement: "Slow Dolly In",
      lightingStyle: "35mm Anamorphic Film, Moody Blue Hour, Volumetric Fog",
      dialogue: "",
      sfx: "distant crashing ocean waves, brisk coastal wind",
      ambient: "deep atmospheric wind hum",
      noMusic: false,
      musicStyle: "minimalist low cello drone",
      startFrameNote: "Rear three-quarter silhouette of traveler facing fog",
      endFrameNote: "Wide ocean vista with glowing warm lighthouse beam",
      ingredients: "traveler_coat, coastal_cliff",
      negativeConstraints: "no watermark, no subtitles, no camera shake jitter",
    },
  },
  {
    id: "street_interview",
    label: "Street Dialogue",
    tag: "Audio",
    accent: "from-emerald-500/20 to-teal-500/20 border-emerald-400/30 text-emerald-200",
    state: {
      aspectRatio: "9:16",
      durationSeconds: 8,
      subject: "Two young founders chatting candidly outside a sunlit Brooklyn coffee shop",
      environment: "Bustling brick-lined street with soft-focus pedestrians and warm afternoon light",
      actionBeats:
        "0-4s: Speaker smiles and gestures naturally while delivering the opening line\n4-8s: Listener nods and laughs as camera subtly shifts focus",
      shotType: "Medium Two-Shot",
      cameraMovement: "Handheld Subtle Tracking",
      lightingStyle: "Natural Overcast Daylight, Documentary 50mm",
      dialogue: 'Energetic male voice: "We rebuilt the entire workflow in one afternoon and cut rendering time in half."',
      sfx: "natural conversational breath, distant bicycle bell",
      ambient: "soft city street murmur, light cafe chatter",
      noMusic: true,
      musicStyle: "",
      startFrameNote: "Speaker centered on left third holding paper coffee cup",
      endFrameNote: "Both founders laughing naturally in frame",
      ingredients: "founder_1, founder_2, brooklyn_cafe",
      negativeConstraints: "no watermark, no distorted teeth or hands, no background music",
    },
  },
  {
    id: "asmr_macro",
    label: "ASMR Macro",
    tag: "SFX",
    accent: "from-amber-500/20 to-orange-500/20 border-amber-400/30 text-amber-200",
    state: {
      aspectRatio: "9:16",
      durationSeconds: 6,
      subject: "Translucent crystal ice cube dropping into a chilled amber glass of sparkling tonic",
      environment: "Dark studio tabletop with crisp rim lighting highlighting condensation droplets",
      actionBeats:
        "0-2s: Ice cube splashes into glass in ultra-crisp slow motion\n2-6s: Micro-bubbles race upward along the chilled glass wall",
      shotType: "Extreme Macro",
      cameraMovement: "Static Locked-off",
      lightingStyle: "Studio Softbox Rim Light, High-Contrast Clean Reflection",
      dialogue: "",
      sfx: "crisp ice clink, sharp fizzy carbonation crackle, sparkling effervescence",
      ambient: "pure studio silence",
      noMusic: true,
      musicStyle: "",
      startFrameNote: "Ice cube suspended 2cm above sparkling glass rim",
      endFrameNote: "Settled crystal ice cube with rising sparkling bubbles",
      ingredients: "amber_glass, crystal_ice",
      negativeConstraints: "no watermark, no music, no liquid physics glitches",
    },
  },
  {
    id: "start_end_transition",
    label: "Start → End Frame",
    tag: "Keyframe",
    accent: "from-pink-500/20 to-rose-500/20 border-pink-400/30 text-pink-200",
    state: {
      aspectRatio: "16:9",
      durationSeconds: 8,
      subject: "An architect's empty sunlit studio desk transforming into a glowing night workspace",
      environment: "Modern loft overlooking city skyline through floor-to-ceiling windows",
      actionBeats:
        "0-4s: Daylight rapidly shifts across the wooden desk as sunset amber sweeps the wall\n4-8s: Warm desk lamp flickers on while city skyline outside illuminates in twilight blue",
      shotType: "Medium Wide",
      cameraMovement: "Slow Push-In",
      lightingStyle: "Dynamic Time-Lapse Lighting Transition, 35mm Clean Cinema",
      dialogue: "",
      sfx: "soft desk lamp click, subtle evening breeze",
      ambient: "distant city twilight hum",
      noMusic: true,
      musicStyle: "",
      startFrameNote: "Bright morning sunlight on clean desk with blueprint roll",
      endFrameNote: "Warm tungsten desk lamp glowing against deep blue night skyline",
      ingredients: "loft_desk, city_window",
      negativeConstraints: "no watermark, no flickering geometry, no object teleporting",
    },
  },
  {
    id: "vlog_pov",
    label: "Handheld POV",
    tag: "Social",
    accent: "from-indigo-500/20 to-violet-500/20 border-indigo-400/30 text-indigo-200",
    state: {
      aspectRatio: "9:16",
      durationSeconds: 6,
      subject: "First-person walk through a glowing lantern-lit Kyoto alley after light rain",
      environment: "Wet cobblestone reflections, warm paper lanterns, wooden teahouse facades",
      actionBeats:
        "0-3s: Smooth walking pace forward along glistening cobblestones\n3-6s: Gentle pan right toward a warm glowing ramen shop curtain",
      shotType: "First-Person POV",
      cameraMovement: "Smooth Gimbal Walk",
      lightingStyle: "Warm Lantern Glow on Wet Pavement, Natural Night Exposure",
      dialogue: "",
      sfx: "soft footsteps on wet stone, gentle drizzle",
      ambient: "quiet evening alley ambiance, distant muffled laughter",
      noMusic: true,
      musicStyle: "",
      startFrameNote: "Wide alley entry with glowing red lanterns receding into depth",
      endFrameNote: "Warm wooden doorway and steam rising from shop entrance",
      ingredients: "kyoto_alley, paper_lanterns",
      negativeConstraints: "no watermark, no motion blur smear, no floating artifacts",
    },
  },
];

const SHOWCASE_EXAMPLES = [
  {
    id: "ex-mountain",
    title: "Golden Hour Mountain Flyover",
    badge: "Cinematic · 16:9",
    poster: "/videos/examples/cinematic-mountain-poster.jpg",
    videoUrl: "/videos/examples/cinematic-mountain.mp4",
    presetId: "cinematic_scene",
    summary: "Structured 3-beat aerial camera path with volumetric mist and zero background music drift.",
  },
  {
    id: "ex-urban",
    title: "Neon Rain Street Motion",
    badge: "Handheld POV · Night",
    poster: "/videos/examples/urban-night-poster.jpg",
    videoUrl: "/videos/examples/urban-night.mp4",
    presetId: "vlog_pov",
    summary: "Explicit wet-surface reflection lighting + ambient footsteps SFX separated from dialogue.",
  },
  {
    id: "ex-ocean",
    title: "Sunset Ocean Waves",
    badge: "ASMR Audio · Nature",
    poster: "/videos/examples/ocean-sunset-poster.jpg",
    videoUrl: "/videos/examples/ocean-sunset.mp4",
    presetId: "asmr_macro",
    summary: "Locked-off horizon framing with natural wave SFX and strict negative constraints.",
  },
];

const FAQS = [
  {
    q: "Why use JSON prompts instead of plain text for Veo 3.1?",
    a: "Structured JSON separates subject, timeline action beats, camera motion, native audio, and negative constraints into unambiguous keys. That reduces character drift, stops unwanted background music, and keeps 8-second shots tightly paced.",
  },
  {
    q: "How do I control native audio and dialogue in a Veo 3.1 JSON prompt?",
    a: "Place spoken lines inside audio.dialogue with tone cues (e.g., 'Calm female voice: ...'), isolate physical sounds in audio.sfx, and set audio.music to 'none' when you want pure realism without AI-added background tracks.",
  },
  {
    q: "How do Start Frame, End Frame, and Ingredients work in Veo 3.1?",
    a: "Use controls.start_frame_note and controls.end_frame_note to anchor visual continuity across cuts, and list labeled reference assets in controls.ingredients (such as character_1 or product_bottle) when pairing with reference-to-video workflows.",
  },
  {
    q: "Is this Veo 3.1 JSON prompt generator completely free?",
    a: "Yes — 100% free, unlimited, and no sign-up required. You can copy or download your JSON immediately, or click the button to run it directly inside NanoVideo's Veo 3.1 generator.",
  },
  {
    q: "What is the difference between Veo 3.1 Lite, Fast, and Quality?",
    a: "Veo 3.1 Lite is optimized for fast, low-cost ideation and prompt testing (6 credits on NanoVideo), while Veo 3.1 Fast / Quality prioritizes maximum lighting realism, physics weight, and synchronized native audio for final renders.",
  },
  {
    q: "Can I run my generated JSON prompt without setting up Google Cloud API?",
    a: "Yes. Click 'Generate This Video in Veo 3.1' to prefill your prompt straight into NanoVideo with one-time credit packs available — no Vertex AI billing setup or forced monthly subscription required.",
  },
];

const PREFILL_STORAGE_KEY = "nanovideo_prefill_prompt";

export function VeoJsonPromptBuilder() {
  const router = useRouter();
  const locale = useLocale();
  const [form, setForm] = useState<VeoPromptFormState>({
    presetId: PRESETS[0].id,
    ...PRESETS[0].state,
  });
  const [activeTab, setActiveTab] = useState<"json" | "text">("json");
  const [showAdvanced, setShowAdvanced] = useState(true);
  const [copied, setCopied] = useState(false);
  const [playingId, setPlayingId] = useState<string | null>(null);

  const structuredJson = useMemo(() => {
    const beats = form.actionBeats
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);
    const ingredients = form.ingredients
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    const negatives = form.negativeConstraints
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    return {
      model: "veo-3.1",
      meta: {
        aspect_ratio: form.aspectRatio,
        duration_seconds: form.durationSeconds,
        style_preset: form.presetId,
      },
      scene: {
        subject: form.subject.trim(),
        environment: form.environment.trim(),
        action_beats: beats,
      },
      cinematography: {
        shot_type: form.shotType.trim(),
        camera_movement: form.cameraMovement.trim(),
        lens_and_lighting: form.lightingStyle.trim(),
      },
      audio: {
        dialogue: form.dialogue.trim(),
        sfx: form.sfx.trim(),
        ambient: form.ambient.trim(),
        music: form.noMusic ? "none" : form.musicStyle.trim() || "subtle cinematic underscore",
      },
      controls: {
        start_frame_note: form.startFrameNote.trim(),
        end_frame_note: form.endFrameNote.trim(),
        ingredients,
        negative_constraints: negatives,
      },
    };
  }, [form]);

  const jsonString = useMemo(
    () => JSON.stringify(structuredJson, null, 2),
    [structuredJson]
  );

  const naturalLanguagePrompt = useMemo(() => {
    const parts: string[] = [];
    if (form.shotType || form.cameraMovement) {
      parts.push(`${form.shotType}, ${form.cameraMovement}.`);
    }
    if (form.subject) parts.push(`Subject: ${form.subject}.`);
    if (form.environment) parts.push(`Environment: ${form.environment}.`);
    if (form.actionBeats) {
      parts.push(`Action: ${form.actionBeats.replace(/\n+/g, " ")}`);
    }
    if (form.lightingStyle) parts.push(`Lighting & Lens: ${form.lightingStyle}.`);
    if (form.dialogue) parts.push(`Dialogue: ${form.dialogue}.`);
    if (form.sfx) parts.push(`Sound effects: ${form.sfx}.`);
    if (form.ambient) parts.push(`Ambient audio: ${form.ambient}.`);
    parts.push(
      form.noMusic
        ? "Audio rule: No background music."
        : `Music: ${form.musicStyle || "subtle cinematic underscore"}.`
    );
    if (form.startFrameNote) parts.push(`Start frame: ${form.startFrameNote}.`);
    if (form.endFrameNote) parts.push(`End frame: ${form.endFrameNote}.`);
    if (form.negativeConstraints) parts.push(`Avoid: ${form.negativeConstraints}.`);
    return parts.join(" ").replace(/\s+/g, " ").trim();
  }, [form]);

  const applyPreset = (preset: PresetItem) => {
    setForm({ presetId: preset.id, ...preset.state });
    toast.success(`Loaded "${preset.label}" preset`);
  };

  const handleCopy = async () => {
    const text = activeTab === "json" ? jsonString : naturalLanguagePrompt;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      toast.success(activeTab === "json" ? "Veo 3.1 JSON copied!" : "Natural language prompt copied!");
      setTimeout(() => setCopied(false), 1800);
    } catch {
      toast.error("Failed to copy to clipboard");
    }
  };

  const handleDownload = () => {
    const blob = new Blob([jsonString], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `veo-3-1-prompt-${form.presetId}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleGenerateOnNanoVideo = () => {
    try {
      localStorage.setItem(
        PREFILL_STORAGE_KEY,
        JSON.stringify({
          model: "veo-3.1",
          promptText: naturalLanguagePrompt,
          promptJson: jsonString,
          aspectRatio: form.aspectRatio,
          duration: `${form.durationSeconds}s`,
          source: "veo31-json-tool",
          timestamp: Date.now(),
        })
      );
      // Also write videofly_pending_prompt for maximum compatibility with existing generator flow
      sessionStorage.setItem("videofly_pending_prompt", naturalLanguagePrompt);
    } catch {
      // ignore storage errors
    }
    router.push(`/${locale}/text-to-video?model=veo-3.1&from=veo31-json-tool`);
  };

  return (
    <div className="min-h-screen bg-[#07070B] text-white">
      {/* Subtle Apple-minimal ambient aura */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden -z-10">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 h-[420px] w-[760px] rounded-full bg-gradient-to-r from-violet-600/20 via-fuchsia-500/15 to-cyan-500/20 blur-3xl" />
      </div>

      {/* Section 1: Minimal Hero + 6 Presets */}
      <section className="container mx-auto px-4 pt-12 pb-8 md:pt-16">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.06] border border-white/10 text-xs font-medium text-violet-200">
            <Sparkles className="h-3.5 w-3.5 text-violet-400" />
            100% Free · No Login Required · Native Audio & Keyframes
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight bg-gradient-to-b from-white via-white to-white/70 bg-clip-text text-transparent">
            Free Veo 3.1 JSON Prompt Generator
          </h1>
          <p className="text-base sm:text-lg text-zinc-400 max-w-2xl mx-auto leading-relaxed">
            Build director-grade structured JSON prompts with synchronized dialogue, SFX, and
            start/end frame controls — then run them directly in Veo 3.1 on NanoVideo.
          </p>

          {/* 6 One-Click Presets */}
          <div className="pt-4">
            <p className="text-xs uppercase tracking-wider text-zinc-500 mb-3 font-medium">
              Quick-Start Veo 3.1 Presets
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2">
              {PRESETS.map((preset) => {
                const isSelected = form.presetId === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => applyPreset(preset)}
                    className={cn(
                      "inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs sm:text-sm font-medium border transition-all duration-200",
                      isSelected
                        ? `bg-gradient-to-r ${preset.accent} shadow-sm`
                        : "bg-white/[0.04] border-white/10 text-zinc-300 hover:bg-white/[0.08] hover:border-white/20"
                    )}
                  >
                    <span>{preset.label}</span>
                    <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-black/30 text-zinc-300">
                      {preset.tag}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Dual-Column Builder Workbench */}
      <section className="container mx-auto px-4 pb-16">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Structured Form */}
          <div className="lg:col-span-7 space-y-5">
            {/* Group 1: Scene & Subject */}
            <div className="rounded-2xl border border-white/10 bg-[#101018]/90 p-5 sm:p-6 space-y-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-white">
                <Film className="h-4 w-4 text-violet-400" />
                <span>1. Scene & Subject</span>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-zinc-300">Main Subject</label>
                <input
                  type="text"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="Describe the primary subject, material, wardrobe, or product..."
                  className="w-full rounded-xl bg-black/40 border border-white/10 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-violet-400/60"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-zinc-300">Environment & Atmosphere</label>
                <input
                  type="text"
                  value={form.environment}
                  onChange={(e) => setForm({ ...form, environment: e.target.value })}
                  placeholder="Location, time of day, weather, depth details..."
                  className="w-full rounded-xl bg-black/40 border border-white/10 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-violet-400/60"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-zinc-300">
                  Timeline Action Beats (one beat per line)
                </label>
                <textarea
                  rows={3}
                  value={form.actionBeats}
                  onChange={(e) => setForm({ ...form, actionBeats: e.target.value })}
                  placeholder="0-3s: ...&#10;3-6s: ...&#10;6-8s: ..."
                  className="w-full rounded-xl bg-black/40 border border-white/10 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-violet-400/60 leading-relaxed"
                />
              </div>
            </div>

            {/* Group 2: Cinematography */}
            <div className="rounded-2xl border border-white/10 bg-[#101018]/90 p-5 sm:p-6 space-y-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-white">
                <Wand2 className="h-4 w-4 text-cyan-400" />
                <span>2. Cinematography & Lighting</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-zinc-300">Shot Type</label>
                  <select
                    value={form.shotType}
                    onChange={(e) => setForm({ ...form, shotType: e.target.value })}
                    className="w-full rounded-xl bg-black/60 border border-white/10 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-400/60"
                  >
                    <option value="Macro Close-up">Macro Close-up</option>
                    <option value="Extreme Macro">Extreme Macro</option>
                    <option value="Close-up Portrait">Close-up Portrait</option>
                    <option value="Medium Two-Shot">Medium Two-Shot</option>
                    <option value="Medium Wide">Medium Wide</option>
                    <option value="Wide Establishing Shot">Wide Establishing Shot</option>
                    <option value="First-Person POV">First-Person POV</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-zinc-300">Camera Movement</label>
                  <select
                    value={form.cameraMovement}
                    onChange={(e) => setForm({ ...form, cameraMovement: e.target.value })}
                    className="w-full rounded-xl bg-black/60 border border-white/10 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-400/60"
                  >
                    <option value="Slow Orbit Right">Slow Orbit Right</option>
                    <option value="Slow Dolly In">Slow Dolly In</option>
                    <option value="Slow Push-In">Slow Push-In</option>
                    <option value="Handheld Subtle Tracking">Handheld Subtle Tracking</option>
                    <option value="Smooth Gimbal Walk">Smooth Gimbal Walk</option>
                    <option value="Static Locked-off">Static Locked-off</option>
                    <option value="Crane Up Reveal">Crane Up Reveal</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-zinc-300">Lens & Lighting Style</label>
                <input
                  type="text"
                  value={form.lightingStyle}
                  onChange={(e) => setForm({ ...form, lightingStyle: e.target.value })}
                  className="w-full rounded-xl bg-black/40 border border-white/10 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-400/60"
                />
              </div>
            </div>

            {/* Group 3: Veo 3.1 Native Audio */}
            <div className="rounded-2xl border border-white/10 bg-[#101018]/90 p-5 sm:p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm font-semibold text-white">
                  <Volume2 className="h-4 w-4 text-emerald-400" />
                  <span>3. Veo 3.1 Native Audio</span>
                </div>
                <label className="inline-flex items-center gap-2 text-xs text-zinc-300 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={form.noMusic}
                    onChange={(e) => setForm({ ...form, noMusic: e.target.checked })}
                    className="rounded border-white/20 bg-black/50 accent-emerald-500"
                  />
                  No background music
                </label>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-zinc-300">
                  Spoken Dialogue (optional, include voice tone)
                </label>
                <input
                  type="text"
                  value={form.dialogue}
                  onChange={(e) => setForm({ ...form, dialogue: e.target.value })}
                  placeholder='e.g. Warm female narrator: "Crafted for every morning ritual."'
                  className="w-full rounded-xl bg-black/40 border border-white/10 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-emerald-400/60"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-zinc-300">Sound Effects (SFX)</label>
                  <input
                    type="text"
                    value={form.sfx}
                    onChange={(e) => setForm({ ...form, sfx: e.target.value })}
                    placeholder="crisp glass clink, footsteps..."
                    className="w-full rounded-xl bg-black/40 border border-white/10 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-emerald-400/60"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-zinc-300">Ambient Room Tone</label>
                  <input
                    type="text"
                    value={form.ambient}
                    onChange={(e) => setForm({ ...form, ambient: e.target.value })}
                    placeholder="quiet sunlit kitchen, distant city hum..."
                    className="w-full rounded-xl bg-black/40 border border-white/10 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-emerald-400/60"
                  />
                </div>
              </div>

              {!form.noMusic && (
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-zinc-300">Music Direction</label>
                  <input
                    type="text"
                    value={form.musicStyle}
                    onChange={(e) => setForm({ ...form, musicStyle: e.target.value })}
                    placeholder="minimalist cello drone, upbeat lo-fi synth..."
                    className="w-full rounded-xl bg-black/40 border border-white/10 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-400/60"
                  />
                </div>
              )}
            </div>

            {/* Group 4: Keyframes, Ingredients & Constraints */}
            <div className="rounded-2xl border border-white/10 bg-[#101018]/90 p-5 sm:p-6 space-y-4">
              <button
                type="button"
                onClick={() => setShowAdvanced((v) => !v)}
                className="w-full flex items-center justify-between text-sm font-semibold text-white"
              >
                <span className="flex items-center gap-2">
                  <Layers className="h-4 w-4 text-pink-400" />
                  4. Start/End Frames, Ingredients & Output Controls
                </span>
                {showAdvanced ? (
                  <ChevronUp className="h-4 w-4 text-zinc-400" />
                ) : (
                  <ChevronDown className="h-4 w-4 text-zinc-400" />
                )}
              </button>

              {showAdvanced && (
                <div className="space-y-4 pt-1">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-zinc-300">Aspect Ratio</label>
                      <div className="flex gap-2">
                        {(["16:9", "9:16"] as const).map((ratio) => (
                          <button
                            key={ratio}
                            type="button"
                            onClick={() => setForm({ ...form, aspectRatio: ratio })}
                            className={cn(
                              "flex-1 py-2 rounded-xl text-xs font-medium border transition-colors",
                              form.aspectRatio === ratio
                                ? "bg-violet-500/20 border-violet-400/50 text-white"
                                : "bg-black/40 border-white/10 text-zinc-400 hover:text-white"
                            )}
                          >
                            {ratio}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-zinc-300">Duration</label>
                      <div className="flex gap-2">
                        {([4, 6, 8] as const).map((sec) => (
                          <button
                            key={sec}
                            type="button"
                            onClick={() => setForm({ ...form, durationSeconds: sec })}
                            className={cn(
                              "flex-1 py-2 rounded-xl text-xs font-medium border transition-colors",
                              form.durationSeconds === sec
                                ? "bg-violet-500/20 border-violet-400/50 text-white"
                                : "bg-black/40 border-white/10 text-zinc-400 hover:text-white"
                            )}
                          >
                            {sec}s
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-zinc-300">Start Frame Anchor</label>
                      <input
                        type="text"
                        value={form.startFrameNote}
                        onChange={(e) => setForm({ ...form, startFrameNote: e.target.value })}
                        className="w-full rounded-xl bg-black/40 border border-white/10 px-3.5 py-2 text-sm text-white focus:outline-none focus:border-pink-400/60"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-zinc-300">End Frame Anchor</label>
                      <input
                        type="text"
                        value={form.endFrameNote}
                        onChange={(e) => setForm({ ...form, endFrameNote: e.target.value })}
                        className="w-full rounded-xl bg-black/40 border border-white/10 px-3.5 py-2 text-sm text-white focus:outline-none focus:border-pink-400/60"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-zinc-300">
                        Ingredients / Reference Tags (comma-separated)
                      </label>
                      <input
                        type="text"
                        value={form.ingredients}
                        onChange={(e) => setForm({ ...form, ingredients: e.target.value })}
                        className="w-full rounded-xl bg-black/40 border border-white/10 px-3.5 py-2 text-sm text-white focus:outline-none focus:border-pink-400/60"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-zinc-300">Negative Constraints</label>
                      <input
                        type="text"
                        value={form.negativeConstraints}
                        onChange={(e) => setForm({ ...form, negativeConstraints: e.target.value })}
                        className="w-full rounded-xl bg-black/40 border border-white/10 px-3.5 py-2 text-sm text-white focus:outline-none focus:border-pink-400/60"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Sticky Live Preview + Direct Conversion CTA */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-4">
            <div className="rounded-2xl border border-white/10 bg-[#101018]/95 overflow-hidden shadow-2xl shadow-violet-950/20">
              {/* Top Tabs + Utility Actions */}
              <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-white/[0.02]">
                <div className="inline-flex rounded-lg bg-black/50 p-1 border border-white/10">
                  <button
                    type="button"
                    onClick={() => setActiveTab("json")}
                    className={cn(
                      "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors",
                      activeTab === "json"
                        ? "bg-violet-500/25 text-white"
                        : "text-zinc-400 hover:text-white"
                    )}
                  >
                    <Code2 className="h-3.5 w-3.5" />
                    Veo 3.1 JSON
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab("text")}
                    className={cn(
                      "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors",
                      activeTab === "text"
                        ? "bg-violet-500/25 text-white"
                        : "text-zinc-400 hover:text-white"
                    )}
                  >
                    <FileText className="h-3.5 w-3.5" />
                    Natural Text
                  </button>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-xs font-medium text-zinc-200 transition-colors"
                  >
                    {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                    {copied ? "Copied" : "Copy"}
                  </button>
                  <button
                    type="button"
                    onClick={handleDownload}
                    title="Download .json"
                    className="inline-flex items-center justify-center p-1.5 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-zinc-200 transition-colors"
                  >
                    <Download className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {/* Code / Text Output */}
              <div className="p-4 max-h-[420px] overflow-auto bg-[#0A0A10]">
                {activeTab === "json" ? (
                  <pre className="text-xs leading-relaxed text-violet-100/90 font-mono whitespace-pre-wrap break-words">
                    {jsonString}
                  </pre>
                ) : (
                  <p className="text-sm leading-relaxed text-zinc-200 whitespace-pre-wrap">
                    {naturalLanguagePrompt}
                  </p>
                )}
              </div>

              {/* Direct Conversion CTA */}
              <div className="p-4 border-t border-white/10 bg-gradient-to-b from-white/[0.02] to-violet-950/20 space-y-2.5">
                <button
                  type="button"
                  onClick={handleGenerateOnNanoVideo}
                  className="w-full py-3 px-4 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-violet-600 via-fuchsia-600 to-pink-600 hover:brightness-110 transition-all shadow-lg shadow-violet-600/25 flex items-center justify-center gap-2"
                >
                  <Play className="h-4 w-4 fill-current" />
                  Generate This Video in Veo 3.1 →
                </button>
                <p className="text-center text-[11px] text-zinc-400">
                  Prefills your prompt automatically · One-time credit packs available · No forced subscription
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: 3 Real Showcase Examples (preload="none" lazy) */}
      <section className="container mx-auto px-4 py-14 border-t border-white/10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">
              Structured Prompts in Action
            </h2>
            <p className="text-sm sm:text-base text-zinc-400">
              Click any example to preview or load its JSON structure into the builder above.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SHOWCASE_EXAMPLES.map((ex) => {
              const isPlaying = playingId === ex.id;
              return (
                <div
                  key={ex.id}
                  className="rounded-2xl border border-white/10 bg-[#101018]/90 overflow-hidden flex flex-col"
                >
                  <div className="relative aspect-video bg-black">
                    {isPlaying ? (
                      <video
                        src={ex.videoUrl}
                        poster={ex.poster}
                        controls
                        autoPlay
                        muted
                        loop
                        playsInline
                        preload="none"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <button
                        type="button"
                        onClick={() => setPlayingId(ex.id)}
                        className="group relative w-full h-full block text-left"
                      >
                        <img
                          src={ex.poster}
                          alt={ex.title}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-black/35 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                          <span className="h-11 w-11 rounded-full bg-white/15 backdrop-blur-md border border-white/25 flex items-center justify-center text-white">
                            <Play className="h-4 w-4 fill-current ml-0.5" />
                          </span>
                        </div>
                        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-sm text-[11px] font-medium text-zinc-200 border border-white/10">
                          {ex.badge}
                        </span>
                      </button>
                    )}
                  </div>

                  <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                    <div>
                      <h3 className="text-base font-semibold text-white mb-1">{ex.title}</h3>
                      <p className="text-xs text-zinc-400 leading-relaxed">{ex.summary}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        const target = PRESETS.find((p) => p.id === ex.presetId);
                        if (target) {
                          applyPreset(target);
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        }
                      }}
                      className="w-full py-2 rounded-xl text-xs font-medium bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-zinc-200 transition-colors"
                    >
                      Load into Builder
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 4: FAQ */}
      <section className="container mx-auto px-4 py-14 border-t border-white/10">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-white text-center mb-8">
            Veo 3.1 JSON Prompting FAQ
          </h2>
          <div className="space-y-3">
            {FAQS.map((item) => (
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

      {/* Section 5: Compliance Disclaimer */}
      <section className="container mx-auto px-4 pb-12">
        <div className="max-w-4xl mx-auto rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3 text-center text-xs text-zinc-500">
          NanoVideo is an independent multi-model AI video platform and is not affiliated with,
          endorsed by, or sponsored by Google or DeepMind. All trademarks belong to their
          respective owners. Generated videos are subject to our Acceptable Use Policy.
        </div>
      </section>
    </div>
  );
}
