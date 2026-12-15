"use client";

import { RENDER_COST, TRIAL_TERMS, STARTER_OFFER, ROOM_PACK_DAYS } from "@/config/room-billing";
import { useState, useRef, useMemo } from "react";
import Link from "next/link";
import {
  Upload,
  Sparkles,
  Download,
  RefreshCw,
  SlidersHorizontal,
  CheckCircle2,
  Home,
  Trees,
  Sofa,
  Building2,
  ArrowRight,
} from "lucide-react";
import {
  DESIGN_MODES,
  DESIGN_STYLES,
  SAMPLE_PHOTOS,
  type DesignMode,
} from "@/config/room-presets";

interface StudioProps {
  initialMode?: DesignMode;
  initialSpaceType?: string;
  initialCustomPrompt?: string;
  previewSubject?: string;
}

const MODE_ICONS: Record<DesignMode, React.ComponentType<{ className?: string }>> = {
  room: Home,
  landscape: Trees,
  staging: Sofa,
  exterior: Building2,
};

async function resizeImageToDataUrl(file: File, maxDim = 1024): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const w = Math.round(img.width * scale);
        const h = Math.round(img.height * scale);
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        if (!ctx) return reject(new Error("Canvas unavailable"));
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL("image/jpeg", 0.88));
      };
      img.onerror = reject;
      img.src = reader.result as string;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export function RoomDesignerStudio({
  initialMode = "room",
  initialSpaceType,
  initialCustomPrompt = "",
  previewSubject,
}: StudioProps) {
  const [mode, setMode] = useState<DesignMode>(initialMode);
  const currentModeConfig = useMemo(
    () => DESIGN_MODES.find((m) => m.id === mode) ?? DESIGN_MODES[0],
    [mode]
  );
  const subject = previewSubject || currentModeConfig.label;

  const filteredStyles = useMemo(
    () => DESIGN_STYLES.filter((s) => s.modes.includes(mode)),
    [mode]
  );

  const [spaceType, setSpaceType] = useState(
    initialSpaceType && currentModeConfig.spaceTypes.includes(initialSpaceType)
      ? initialSpaceType
      : initialSpaceType || currentModeConfig.spaceTypes[0]
  );
  const [styleId, setStyleId] = useState(
    DESIGN_STYLES.find((s) => s.modes.includes(initialMode))?.id ?? "modern-minimalist"
  );
  const [creativity, setCreativity] = useState<"faithful" | "balanced" | "bold">("balanced");
  const [customPrompt, setCustomPrompt] = useState(initialCustomPrompt);

  const defaultSample =
    (initialSpaceType
      ? SAMPLE_PHOTOS.find(
          (p) => p.mode === initialMode && p.spaceType === initialSpaceType
        )
      : undefined) ??
    SAMPLE_PHOTOS.find((p) => p.mode === initialMode) ??
    SAMPLE_PHOTOS[0];
  const [sourceImage, setSourceImage] = useState<string>(defaultSample.url);
  const [resultImage, setResultImage] = useState<string | null>(null);
  const [sliderPos, setSliderPos] = useState(50);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<React.ReactNode>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const isSamplePhoto = (url: string) =>
    SAMPLE_PHOTOS.some((p) => p.url === url);

  const handleModeChange = (nextMode: DesignMode) => {
    setMode(nextMode);
    const cfg = DESIGN_MODES.find((m) => m.id === nextMode) ?? DESIGN_MODES[0];
    setSpaceType(cfg.spaceTypes[0]);
    const firstStyle = DESIGN_STYLES.find((s) => s.modes.includes(nextMode));
    if (firstStyle) setStyleId(firstStyle.id);
    const sample = SAMPLE_PHOTOS.find((p) => p.mode === nextMode);
    if (sample && isSamplePhoto(sourceImage)) {
      setSourceImage(sample.url);
    }
    setResultImage(null);
    setErrorMsg(null);
  };

  const handleSampleSelect = (sample: (typeof SAMPLE_PHOTOS)[number]) => {
    if (sample.mode !== mode) {
      setMode(sample.mode);
    }
    setSpaceType(sample.spaceType);
    const currentStyle = DESIGN_STYLES.find((st) => st.id === styleId);
    if (!currentStyle || !currentStyle.modes.includes(sample.mode)) {
      const firstStyle = DESIGN_STYLES.find((st) => st.modes.includes(sample.mode));
      if (firstStyle) setStyleId(firstStyle.id);
    }
    setSourceImage(sample.url);
    setResultImage(null);
    setErrorMsg(null);
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      setErrorMsg(null);
      const dataUrl = await resizeImageToDataUrl(file);
      setSourceImage(dataUrl);
      setResultImage(null);
    } catch {
      setErrorMsg("Could not read that image. Please try a JPG or PNG file.");
    }
  };

  const handleGenerate = async () => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const res = await fetch("/api/v1/room/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode,
          spaceType,
          styleId,
          creativity,
          customPrompt,
          imageDataUrl: sourceImage,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.resultImageUrl) {
        if (data.code === "UNAUTHORIZED") {
          const from = encodeURIComponent(window.location.pathname);
          setErrorMsg(<Link className="underline" href={`/login?from=${from}`}>Sign in to generate your design</Link>);
        } else if (data.code === "INSUFFICIENT_CREDITS") {
          setErrorMsg(<>{data.error} <Link className="underline" href="/pricing">View credit packs</Link></>);
        } else {
          setErrorMsg(data.error || "Redesign failed. Please try again.");
        }
      } else {
        setResultImage(data.resultImageUrl);
        setSliderPos(50);
      }
    } catch {
      setErrorMsg("Network error while contacting AI design engine.");
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = () => {
    if (!resultImage) return;
    const a = document.createElement("a");
    a.href = resultImage;
    a.download = `airoomdesign-${mode}-${styleId}.png`;
    a.click();
  };

  return (
    <div className="mx-auto max-w-6xl rounded-2xl border border-border/70 bg-card/95 p-4 shadow-2xl shadow-emerald-500/5 backdrop-blur sm:p-6">
      {/* Mode Switcher Tabs */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-border/60 pb-4">
        <div className="flex flex-wrap gap-2">
          {DESIGN_MODES.map((m) => {
            const Icon = MODE_ICONS[m.id];
            const active = m.id === mode;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => handleModeChange(m.id)}
                className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-semibold transition-all ${
                  active
                    ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/25"
                    : "bg-muted/70 text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                <Icon className="h-4 w-4" />
                {m.shortLabel}
              </button>
            );
          })}
        </div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <CheckCircle2 className="h-4 w-4 text-emerald-500" />
          <span>No subscription · Purchased credits last {ROOM_PACK_DAYS} days</span>
        </div>
      </div>

      {/* Main 2-Column Studio Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left Controls */}
        <div className="space-y-5 lg:col-span-5">
          {/* Upload Dropzone */}
          <div>
            <div className="mb-2 flex items-center justify-between">
              <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                1. Upload Photo (or pick sample)
              </label>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="text-xs font-medium text-emerald-500 hover:underline"
              >
                Browse file
              </button>
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleFileChange}
              className="hidden"
            />
            <div
              onClick={() => fileInputRef.current?.click()}
              className="group flex cursor-pointer items-center gap-3 rounded-xl border-2 border-dashed border-border/80 bg-muted/30 p-3 transition-colors hover:border-emerald-500/70 hover:bg-emerald-500/5"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-500">
                <Upload className="h-5 w-5" />
              </div>
              <div className="min-w-0 flex-1 text-left">
                <p className="text-sm font-semibold text-foreground">
                  Drop your room or yard photo here
                </p>
                <p className="text-xs text-muted-foreground">
                  JPG, PNG, WebP · Exact walls, windows & layout preserved
                </p>
              </div>
            </div>

            {/* Sample Quick Picks */}
            <div className="mt-2.5 grid grid-cols-3 gap-2 sm:grid-cols-5">
              {SAMPLE_PHOTOS.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => handleSampleSelect(s)}
                  className={`overflow-hidden rounded-lg border text-left transition-all ${
                    sourceImage === s.url
                      ? "border-emerald-500 ring-2 ring-emerald-500/30"
                      : "border-border/70 opacity-80 hover:opacity-100"
                  }`}
                >
                  <img
                    src={s.url}
                    alt={`${s.label} sample photo for ${subject} (${s.spaceType})`}
                    title={`Preview ${s.label} sample — ${subject} (${s.spaceType})`}
                    className="h-12 w-full object-cover"
                  />
                  <div className="truncate bg-background/90 px-1.5 py-0.5 text-[10px] font-medium">
                    {s.label}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Space Type + Fidelity */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                2. Space Type
              </label>
              <select
                value={spaceType}
                onChange={(e) => setSpaceType(e.target.value)}
                className="w-full rounded-xl border border-border bg-background px-3 py-2.5 text-sm font-medium text-foreground focus:border-emerald-500 focus:outline-none"
              >
                {currentModeConfig.spaceTypes.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Structure Lock
              </label>
              <select
                value={creativity}
                onChange={(e) =>
                  setCreativity(e.target.value as "faithful" | "balanced" | "bold")
                }
                className="w-full rounded-xl border border-border bg-background px-3 py-2.5 text-sm font-medium text-foreground focus:border-emerald-500 focus:outline-none"
              >
                <option value="faithful">Strict (Keep Layout)</option>
                <option value="balanced">Balanced (Recommended)</option>
                <option value="bold">Bold Remodel</option>
              </select>
            </div>
          </div>

          {/* Style Picker */}
          <div>
            <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              3. Choose Design Style
            </label>
            <div className="grid max-h-48 grid-cols-2 gap-2 overflow-y-auto pr-1">
              {filteredStyles.map((st) => {
                const selected = st.id === styleId;
                return (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => setStyleId(st.id)}
                    className={`flex items-center gap-2.5 rounded-xl border p-2.5 text-left transition-all ${
                      selected
                        ? "border-emerald-500 bg-emerald-500/10 text-foreground"
                        : "border-border/70 bg-background/60 text-muted-foreground hover:border-border hover:text-foreground"
                    }`}
                  >
                    <span
                      className={`h-7 w-7 shrink-0 rounded-lg bg-gradient-to-br ${st.swatch}`}
                    />
                    <div className="min-w-0">
                      <div className="truncate text-xs font-semibold text-foreground">
                        {st.name}
                      </div>
                      <div className="truncate text-[10px] text-muted-foreground">
                        {st.tagline}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Optional Custom Prompt */}
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              4. Custom Request (Optional)
            </label>
            <input
              type="text"
              value={customPrompt}
              onChange={(e) => setCustomPrompt(e.target.value)}
              placeholder={
                mode === "landscape"
                  ? "e.g., Add a cedar pergola, stone fire pit, and drought-tolerant plants..."
                  : "e.g., Warm oak floors, sage green accent wall, brass pendant light..."
              }
              className="w-full rounded-xl border border-border bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-emerald-500 focus:outline-none"
            />
          </div>

          <p className="text-center text-xs text-muted-foreground">
            <strong className="text-foreground">{RENDER_COST}.</strong> {TRIAL_TERMS}
          </p>
          <button
            type="button"
            disabled={loading}
            onClick={handleGenerate}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 px-5 py-3.5 text-base font-bold text-white shadow-lg shadow-emerald-600/25 transition-all hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? (
              <>
                <RefreshCw className="h-5 w-5 animate-spin" />
                Redesigning your {spaceType.toLowerCase()}...
              </>
            ) : (
              <>
                <Sparkles className="h-5 w-5" />
                Generate {currentModeConfig.shortLabel} Redesign
              </>
            )}
          </button>

          {errorMsg && (
            <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-3 text-xs leading-relaxed text-amber-200">
              {errorMsg}
            </div>
          )}
        </div>

        {/* Right Interactive Preview / Before-After Canvas */}
        <div className="flex flex-col justify-between lg:col-span-7">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-border/70 bg-zinc-950">
            {/* Base (Original or After) */}
            <img
              src={resultImage || sourceImage}
              alt={
                resultImage
                  ? `${subject} after AI redesign preview — ${spaceType}`
                  : `${subject} before and after preview — ${spaceType}`
              }
              title={
                resultImage
                  ? `${subject} after AI redesign preview — ${spaceType}`
                  : `${subject} before and after preview — ${spaceType}`
              }
              className="h-full w-full object-cover"
            />

            {/* Before/After Split Overlay when result exists */}
            {resultImage && (
              <>
                <div
                  className="absolute inset-0 overflow-hidden"
                  style={{ width: `${sliderPos}%` }}
                >
                  <img
                    src={sourceImage}
                    alt={`${subject} before photo — ${spaceType}`}
                    title={`${subject} before photo — ${spaceType}`}
                    className="h-full w-full max-w-none object-cover"
                    style={{ width: "100%", minWidth: "100%" }}
                  />
                </div>
                <div
                  className="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow-[0_0_12px_rgba(0,0,0,0.8)]"
                  style={{ left: `${sliderPos}%` }}
                >
                  <div className="absolute left-1/2 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-emerald-600 text-white shadow-lg">
                    <SlidersHorizontal className="h-4 w-4" />
                  </div>
                </div>
                <input
                  type="range"
                  min={5}
                  max={95}
                  value={sliderPos}
                  onChange={(e) => setSliderPos(Number(e.target.value))}
                  aria-label="Before and After comparison slider"
                  className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
                />
                <span className="absolute left-3 top-3 rounded-full bg-black/70 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur">
                  Before
                </span>
                <span className="absolute right-3 top-3 rounded-full bg-emerald-600/90 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur">
                  After · AI Redesign
                </span>
              </>
            )}

            {!resultImage && (
              <span className="absolute left-3 top-3 rounded-full bg-black/70 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
                Original Photo · Ready to Redesign
              </span>
            )}
          </div>

          {/* Bottom Bar: Download & One-Time Credit Pack CTA */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border/60 bg-muted/40 px-4 py-3">
            <div className="text-xs text-muted-foreground">
              <span className="font-semibold text-foreground">
                One-Time Credit Packs:
              </span>{" "}
              From <span className="font-bold text-emerald-500">{STARTER_OFFER.summary}</span>
            </div>
            <div className="flex items-center gap-2">
              {resultImage && (
                <button
                  type="button"
                  onClick={handleDownload}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/50 bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-400 hover:bg-emerald-500/20"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download PNG
                </button>
              )}
              <Link
                href="/pricing"
                className="inline-flex items-center gap-1 rounded-lg bg-foreground px-3.5 py-1.5 text-xs font-semibold text-background hover:opacity-90"
              >
                Get HD Credits
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
