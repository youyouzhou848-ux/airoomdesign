"use client";

import {
  RENDER_COST,
  ROOM_RENDER_CREDITS,
  ROOM_TRIAL,
  TRIAL_RENDERS,
  TRIAL_TERMS,
  STARTER_OFFER,
  ROOM_PACK_DAYS,
} from "@/config/room-billing";
import { useState, useRef, useMemo, useEffect, useId } from "react";
import Link from "next/link";
import {
  Upload,
  Sparkles,
  Download,
  RefreshCw,
  SlidersHorizontal,
  Home,
  Trees,
  Sofa,
  Building2,
  ArrowRight,
  Lock,
  ImagePlus,
} from "lucide-react";
import {
  DESIGN_MODES,
  DESIGN_STYLES,
  SAMPLE_PHOTOS,
  type DesignMode,
} from "@/config/room-presets";
import { trackFunnelEvent } from "@/lib/analytics/funnel";
import { useCreditsStore } from "@/stores/credits-store";

interface StudioProps {
  initialMode?: DesignMode;
  initialSpaceType?: string;
  initialCustomPrompt?: string;
  previewSubject?: string;
}

interface GeneratedResultSnapshot {
  url: string;
  sourceUrl: string;
  mode: DesignMode;
  spaceType: string;
  styleId: string;
  styleName: string;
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

function refreshCurrentUserCredits(): void {
  const store = useCreditsStore.getState();
  const uid = store.userId;
  store.invalidate();
  if (uid) {
    void store.fetchBalance(true, uid);
  }
}

export function RoomDesignerStudio({
  initialMode = "room",
  initialSpaceType,
  initialCustomPrompt = "",
  previewSubject,
}: StudioProps) {
  const studioPanelId = useId();
  const spaceTypeSelectId = useId();
  const fidelitySelectId = useId();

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

  const spaceTypeOptions = useMemo(() => {
    const base = currentModeConfig.spaceTypes;
    if (initialSpaceType && !base.includes(initialSpaceType) && mode === initialMode) {
      return [initialSpaceType, ...base];
    }
    return base;
  }, [currentModeConfig.spaceTypes, initialMode, initialSpaceType, mode]);

  const [spaceType, setSpaceType] = useState(
    initialSpaceType || currentModeConfig.spaceTypes[0]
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
    (initialMode === "exterior"
      ? SAMPLE_PHOTOS.find((p) => p.mode === "landscape")
      : undefined) ??
    SAMPLE_PHOTOS[0];

  const [sourceImage, setSourceImage] = useState<string>(defaultSample.url);
  const [isCustomUpload, setIsCustomUpload] = useState(false);
  const [preparingImage, setPreparingImage] = useState(false);
  const [result, setResult] = useState<GeneratedResultSnapshot | null>(null);
  const [sliderPos, setSliderPos] = useState(50);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<React.ReactNode>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const requestSeqRef = useRef(0);
  const uploadSeqRef = useRef(0);
  const tabRefs = useRef<Partial<Record<DesignMode, HTMLButtonElement | null>>>({});

  // Bounded credit balance sync when returning from Waffo payment (?payment=success).
  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    if (params.get("payment") !== "success") return;

    let attempts = 0;
    const triggerRefresh = () => {
      attempts += 1;
      refreshCurrentUserCredits();
    };
    triggerRefresh();
    const timer = window.setInterval(() => {
      if (attempts >= 3) {
        window.clearInterval(timer);
        return;
      }
      triggerRefresh();
    }, 2500);
    return () => window.clearInterval(timer);
  }, []);

  const isSamplePhoto = (url: string) =>
    SAMPLE_PHOTOS.some((p) => p.url === url);

  const handleModeChange = (nextMode: DesignMode) => {
    if (loading) return;
    setMode(nextMode);
    const cfg = DESIGN_MODES.find((m) => m.id === nextMode) ?? DESIGN_MODES[0];
    setSpaceType(cfg.spaceTypes[0]);
    const firstStyle = DESIGN_STYLES.find((s) => s.modes.includes(nextMode));
    if (firstStyle) setStyleId(firstStyle.id);
    const sample =
      SAMPLE_PHOTOS.find((p) => p.mode === nextMode) ??
      (nextMode === "exterior"
        ? SAMPLE_PHOTOS.find((p) => p.mode === "landscape")
        : undefined);
    if (sample && isSamplePhoto(sourceImage)) {
      uploadSeqRef.current += 1;
      setPreparingImage(false);
      setSourceImage(sample.url);
      setIsCustomUpload(false);
    }
    setResult(null);
    setErrorMsg(null);
    trackFunnelEvent("mode_select", { mode: nextMode, source: "tab" });
  };

  const handleSampleSelect = (sample: (typeof SAMPLE_PHOTOS)[number]) => {
    if (loading) return;
    // Invalidate any in-flight file read so a stale upload never overwrites the chosen sample.
    uploadSeqRef.current += 1;
    setPreparingImage(false);
    const modeChanged = sample.mode !== mode;
    if (modeChanged) {
      setMode(sample.mode);
    }
    setSpaceType(sample.spaceType);
    const currentStyle = DESIGN_STYLES.find((st) => st.id === styleId);
    if (!currentStyle || !currentStyle.modes.includes(sample.mode)) {
      const firstStyle = DESIGN_STYLES.find((st) => st.modes.includes(sample.mode));
      if (firstStyle) setStyleId(firstStyle.id);
    }
    setSourceImage(sample.url);
    setIsCustomUpload(false);
    setResult(null);
    setErrorMsg(null);
    trackFunnelEvent("sample_select", {
      mode: sample.mode,
      sample_id: sample.id,
      space_type: sample.spaceType,
      mode_auto_switched: modeChanged,
    });
  };

  const openFilePicker = () => {
    if (loading) return;
    trackFunnelEvent("upload_click", { mode, space_type: spaceType });
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    const uploadSeq = ++uploadSeqRef.current;
    setPreparingImage(true);
    setErrorMsg(null);
    try {
      const dataUrl = await resizeImageToDataUrl(file);
      if (uploadSeqRef.current !== uploadSeq) return;
      setSourceImage(dataUrl);
      setIsCustomUpload(true);
      setResult(null);
      trackFunnelEvent("image_prepared", {
        mode,
        space_type: spaceType,
        file_kb: Math.round(file.size / 1024),
      });
    } catch {
      if (uploadSeqRef.current !== uploadSeq) return;
      setErrorMsg("Could not read that image. Please try a JPG, PNG, or WebP file.");
    } finally {
      if (uploadSeqRef.current === uploadSeq) {
        setPreparingImage(false);
      }
    }
  };

  const handleStyleSelect = (nextStyleId: string) => {
    if (loading) return;
    setStyleId(nextStyleId);
    trackFunnelEvent("style_select", { mode, style_id: nextStyleId });
  };

  const handleToggleStrictLock = () => {
    if (loading) return;
    setCreativity((prev) => (prev === "faithful" ? "balanced" : "faithful"));
  };

  const handleGenerate = async () => {
    if (loading || preparingImage) return;
    const currentSeq = ++requestSeqRef.current;
    const snapMode = mode;
    const snapSpaceType = spaceType;
    const snapStyleId = styleId;
    const snapStyleName =
      DESIGN_STYLES.find((s) => s.id === snapStyleId)?.name ?? "Modern Minimalist";
    const snapCreativity = creativity;
    const snapPrompt = customPrompt;
    const snapSource = sourceImage;
    const snapCustomUpload = isCustomUpload;

    setLoading(true);
    setErrorMsg(null);

    try {
      trackFunnelEvent("generate_click", {
        mode: snapMode,
        space_type: snapSpaceType,
        style_id: snapStyleId,
        creativity: snapCreativity,
        custom_upload: snapCustomUpload,
      });

      const res = await fetch("/api/v1/room/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: snapMode,
          spaceType: snapSpaceType,
          styleId: snapStyleId,
          creativity: snapCreativity,
          customPrompt: snapPrompt,
          imageDataUrl: snapSource,
        }),
      });
      const data = await res.json();

      if (requestSeqRef.current !== currentSeq) return;

      if (!res.ok || !data.resultImageUrl) {
        if (data.code === "UNAUTHORIZED") {
          trackFunnelEvent("generate_auth_gate", {
            mode: snapMode,
            style_id: snapStyleId,
            custom_upload: snapCustomUpload,
          });
          const from = encodeURIComponent(window.location.pathname);
          setErrorMsg(
            <Link className="font-semibold underline underline-offset-2" href={`/login?from=${from}`}>
              Sign in to generate your design
              {ROOM_TRIAL.enabled
                ? ` (${TRIAL_RENDERS} free trial render granted on your first request)`
                : ""}{" "}
              →
            </Link>
          );
        } else if (data.code === "INSUFFICIENT_CREDITS") {
          refreshCurrentUserCredits();
          trackFunnelEvent("generate_credits_gate", {
            mode: snapMode,
            style_id: snapStyleId,
            custom_upload: snapCustomUpload,
          });
          setErrorMsg(
            <>
              {data.error}{" "}
              <Link className="font-semibold underline underline-offset-2" href="/pricing">
                View one-time credit packs →
              </Link>
            </>
          );
        } else {
          trackFunnelEvent("generate_error", {
            mode: snapMode,
            status: res.status,
          });
          setErrorMsg(data.error || "Redesign failed. Please try again.");
        }
      } else {
        refreshCurrentUserCredits();
        trackFunnelEvent("generate_success", {
          mode: snapMode,
          space_type: snapSpaceType,
          style_id: snapStyleId,
          custom_upload: snapCustomUpload,
        });
        setResult({
          url: data.resultImageUrl,
          sourceUrl: snapSource,
          mode: snapMode,
          spaceType: snapSpaceType,
          styleId: snapStyleId,
          styleName: snapStyleName,
        });
        setSliderPos(50);
      }
    } catch {
      if (requestSeqRef.current !== currentSeq) return;
      trackFunnelEvent("generate_error", { mode: snapMode, reason: "network" });
      setErrorMsg("Network error while contacting AI design engine.");
    } finally {
      if (requestSeqRef.current === currentSeq) {
        setLoading(false);
      }
    }
  };

  const handleDownload = () => {
    if (!result) return;
    trackFunnelEvent("download_click", {
      mode: result.mode,
      space_type: result.spaceType,
      style_id: result.styleId,
    });
    const a = document.createElement("a");
    a.href = result.url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.download = `airoomdesign-${result.mode}-${result.styleId}`;
    a.click();
  };

  const selectedStyleName =
    DESIGN_STYLES.find((s) => s.id === styleId)?.name ?? "Modern Minimalist";

  return (
    <div className="mx-auto max-w-6xl overflow-hidden rounded-3xl border border-border bg-card shadow-[0_18px_52px_-20px_rgba(18,15,16,0.14)] dark:shadow-none">
      {/* Raphael-style Top Tab Bar with Underline Indicator & Structure-Preserving Switch */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-4 pt-3 sm:px-6">
        <div
          role="tablist"
          aria-label="Design mode"
          className="flex flex-wrap items-center gap-1 sm:gap-2"
          onKeyDown={(e) => {
            if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
            e.preventDefault();
            const idx = DESIGN_MODES.findIndex((m) => m.id === mode);
            const nextIdx =
              e.key === "ArrowRight"
                ? (idx + 1) % DESIGN_MODES.length
                : (idx - 1 + DESIGN_MODES.length) % DESIGN_MODES.length;
            const nextMode = DESIGN_MODES[nextIdx].id;
            handleModeChange(nextMode);
            tabRefs.current[nextMode]?.focus();
          }}
        >
          {DESIGN_MODES.map((m) => {
            const Icon = MODE_ICONS[m.id];
            const active = m.id === mode;
            return (
              <button
                key={m.id}
                ref={(el) => {
                  tabRefs.current[m.id] = el;
                }}
                id={`${studioPanelId}-tab-${m.id}`}
                type="button"
                role="tab"
                aria-selected={active}
                aria-controls={studioPanelId}
                tabIndex={active ? 0 : -1}
                disabled={loading}
                onClick={() => handleModeChange(m.id)}
                className={`relative inline-flex items-center gap-2 px-3 pb-3 pt-1.5 text-sm font-semibold transition-colors disabled:opacity-60 ${
                  active
                    ? "text-primary"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{m.shortLabel}</span>
                {m.id === "staging" && (
                  <span className="rounded-full bg-amber-500/15 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-amber-700 dark:text-amber-300">
                    MLS
                  </span>
                )}
                {active && (
                  <span className="absolute inset-x-2 bottom-0 h-[2.5px] rounded-full bg-primary" />
                )}
              </button>
            );
          })}
        </div>

        {/* Right Quick Toggle: Structure-Preserving Mode */}
        <button
          type="button"
          role="switch"
          aria-checked={creativity === "faithful"}
          disabled={loading}
          onClick={handleToggleStrictLock}
          className="mb-2.5 inline-flex items-center gap-2 rounded-full border border-border bg-muted/60 px-3 py-1 text-xs font-medium text-foreground transition-colors hover:bg-muted disabled:opacity-60"
          title="Structure-preserving mode — designed to retain walls, windows and camera perspective"
        >
          <Lock className="h-3.5 w-3.5 text-primary" />
          <span>Preserve Structure</span>
          <span
            className={`inline-flex h-4 w-7 items-center rounded-full p-0.5 transition-colors ${
              creativity === "faithful" ? "bg-primary" : "bg-border"
            }`}
          >
            <span
              className={`h-3 w-3 rounded-full bg-white shadow-xs transition-transform ${
                creativity === "faithful" ? "translate-x-3" : "translate-x-0"
              }`}
            />
          </span>
        </button>
      </div>

      {/* Main 2-Column Studio Body */}
      <div
        id={studioPanelId}
        role="tabpanel"
        aria-labelledby={`${studioPanelId}-tab-${mode}`}
        className="grid grid-cols-1 gap-5 p-4 sm:p-5 lg:grid-cols-12"
      >
        {/* Left Controls */}
        <div className="flex flex-col justify-between space-y-3 lg:col-span-5">
          <div className="space-y-3">
            {/* Reference Photo Upload Box + Quick Samples */}
            <div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleFileChange}
                className="hidden"
              />
              <div className="flex gap-2.5">
                <button
                  type="button"
                  disabled={loading}
                  onClick={openFilePicker}
                  className="group flex h-20 w-24 shrink-0 flex-col items-center justify-center gap-1 rounded-2xl border-2 border-dashed border-border bg-muted/40 p-2 text-center transition-all hover:border-primary hover:bg-primary/5 disabled:opacity-60"
                >
                  <ImagePlus className="h-4 w-4 text-muted-foreground transition-colors group-hover:text-primary" />
                  <span className="text-[11px] font-semibold leading-tight text-foreground">
                    Upload Photo
                  </span>
                  <span className="text-[10px] text-muted-foreground">JPG / PNG</span>
                </button>

                <div className="flex min-w-0 flex-1 flex-col justify-between">
                  <textarea
                    rows={2}
                    aria-label="Optional custom design request"
                    disabled={loading}
                    value={customPrompt}
                    onChange={(e) => setCustomPrompt(e.target.value)}
                    placeholder={
                      mode === "landscape"
                        ? "Optional: cedar pergola, limestone pavers, drought-tolerant plants..."
                        : mode === "staging"
                          ? "Optional: warm oak sofa, linen rug, bright editorial MLS lighting..."
                          : "Optional: warm oak floors, sage accent wall, brass pendant lighting..."
                    }
                    className="h-20 w-full resize-none rounded-2xl border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15 disabled:opacity-60"
                  />
                </div>
              </div>

              {/* Sample Quick Picks */}
              <div className="mt-2 flex items-center gap-2">
                <span className="shrink-0 text-[11px] font-medium text-muted-foreground">
                  Or try:
                </span>
                <div className="grid flex-1 grid-cols-5 gap-1.5">
                  {SAMPLE_PHOTOS.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      disabled={loading}
                      aria-pressed={sourceImage === s.url}
                      onClick={() => handleSampleSelect(s)}
                      className={`group overflow-hidden rounded-lg border text-left transition-all disabled:opacity-60 ${
                        sourceImage === s.url
                          ? "border-primary ring-2 ring-primary/25"
                          : "border-border opacity-85 hover:opacity-100"
                      }`}
                    >
                      <img
                        src={s.url}
                        alt={`${s.label} sample photo for ${subject} (${s.spaceType})`}
                        title={`Preview ${s.label} sample — ${subject} (${s.spaceType})`}
                        className="h-8 w-full object-cover"
                      />
                      <div className="truncate bg-card px-1 py-0.5 text-[9px] font-semibold text-foreground">
                        {s.label}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Compact Parameter Row (Space Type + Structure Fidelity) */}
            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label
                  htmlFor={spaceTypeSelectId}
                  className="mb-1 block text-[11px] font-semibold text-muted-foreground"
                >
                  Space Type
                </label>
                <select
                  id={spaceTypeSelectId}
                  disabled={loading}
                  value={spaceType}
                  onChange={(e) => setSpaceType(e.target.value)}
                  className="w-full rounded-xl border border-border bg-muted/35 px-3 py-2 text-xs font-semibold text-foreground focus:border-primary focus:outline-none disabled:opacity-60"
                >
                  {spaceTypeOptions.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label
                  htmlFor={fidelitySelectId}
                  className="mb-1 block text-[11px] font-semibold text-muted-foreground"
                >
                  Structure Fidelity
                </label>
                <select
                  id={fidelitySelectId}
                  disabled={loading}
                  value={creativity}
                  onChange={(e) =>
                    setCreativity(e.target.value as "faithful" | "balanced" | "bold")
                  }
                  className="w-full rounded-xl border border-border bg-muted/35 px-3 py-2 text-xs font-semibold text-foreground focus:border-primary focus:outline-none disabled:opacity-60"
                >
                  <option value="faithful">Structure-Preserving (Strict)</option>
                  <option value="balanced">Balanced (Recommended)</option>
                  <option value="bold">Bold Remodel</option>
                </select>
              </div>
            </div>

            {/* Curated Style Selector */}
            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <span className="text-[11px] font-semibold text-muted-foreground">
                  Design Style · <span className="text-foreground">{selectedStyleName}</span>
                </span>
                <span className="text-[10px] text-muted-foreground">
                  {filteredStyles.length} presets
                </span>
              </div>
              <div className="grid max-h-32 grid-cols-2 gap-1.5 overflow-y-auto pr-1">
                {filteredStyles.map((st) => {
                  const selected = st.id === styleId;
                  return (
                    <button
                      key={st.id}
                      type="button"
                      disabled={loading}
                      aria-pressed={selected}
                      onClick={() => handleStyleSelect(st.id)}
                      className={`flex items-center gap-2 rounded-xl border px-2.5 py-2 text-left transition-all disabled:opacity-60 ${
                        selected
                          ? "border-primary bg-primary/8 text-foreground shadow-2xs"
                          : "border-border bg-background text-muted-foreground hover:border-foreground/25 hover:text-foreground"
                      }`}
                    >
                      <span
                        className={`h-6 w-6 shrink-0 rounded-md bg-gradient-to-br ${st.swatch} ring-1 ring-black/10`}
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
          </div>

          {/* Primary Generate Action Bar */}
          <div className="space-y-2.5 pt-1">
            <button
              type="button"
              disabled={loading || preparingImage}
              onClick={handleGenerate}
              className="flex w-full items-center justify-between rounded-2xl bg-primary px-5 py-3.5 text-sm font-bold text-primary-foreground shadow-md transition-all hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <span className="inline-flex items-center gap-2">
                {preparingImage ? (
                  <>
                    <RefreshCw className="h-4 w-4 animate-spin" />
                    Preparing your photo...
                  </>
                ) : loading ? (
                  <>
                    <RefreshCw className="h-4 w-4 animate-spin" />
                    Redesigning your {spaceType.toLowerCase()}...
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4" />
                    Generate {currentModeConfig.shortLabel}
                  </>
                )}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-primary-foreground/15 px-2.5 py-0.5 text-[11px] font-semibold text-primary-foreground">
                {ROOM_RENDER_CREDITS} credits
              </span>
            </button>

            <p className="text-center text-[11px] text-muted-foreground">
              <strong className="text-foreground">{RENDER_COST}.</strong>{" "}
              {ROOM_TRIAL.enabled
                ? `${TRIAL_RENDERS} free trial render on your first generation · `
                : ""}
              {ROOM_PACK_DAYS}-day one-time packs.
            </p>

            {errorMsg && (
              <div
                role="alert"
                className="rounded-xl border border-amber-500/40 bg-amber-50 p-3 text-xs leading-relaxed text-amber-950 dark:bg-amber-950/40 dark:text-amber-200"
              >
                {errorMsg}
              </div>
            )}
          </div>
        </div>

        {/* Right Interactive Gallery Preview / Before-After Canvas */}
        <div className="flex flex-col justify-between lg:col-span-7">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-border bg-muted">
            <img
              src={result ? result.url : sourceImage}
              alt={
                result
                  ? `${subject} after AI redesign preview — ${result.spaceType}`
                  : `${subject} before and after preview — ${spaceType}`
              }
              title={
                result
                  ? `${subject} after AI redesign preview — ${result.spaceType}`
                  : `${subject} before and after preview — ${spaceType}`
              }
              className="h-full w-full object-cover"
            />

            {/* Pixel-aligned Before/After Split Overlay using clipPath */}
            {result && (
              <>
                <img
                  src={result.sourceUrl}
                  alt={`${subject} before photo — ${result.spaceType}`}
                  title={`${subject} before photo — ${result.spaceType}`}
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover"
                  style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
                />
                <div
                  className="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow-[0_0_12px_rgba(0,0,0,0.8)]"
                  style={{ left: `${sliderPos}%` }}
                >
                  <div className="absolute left-1/2 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-primary text-primary-foreground shadow-lg">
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
                  className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0 focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-primary"
                />
                <span className="absolute left-3 top-3 rounded-full bg-black/75 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-xs">
                  Before
                </span>
                <span className="absolute right-3 top-3 rounded-full bg-primary px-2.5 py-1 text-xs font-semibold text-primary-foreground backdrop-blur-xs">
                  After · {result.styleName}
                </span>
              </>
            )}

            {!result && (
              <>
                <span className="absolute left-3 top-3 rounded-full bg-black/70 px-3 py-1 text-xs font-semibold text-white backdrop-blur-xs">
                  {isCustomUpload ? `Your Photo · ${spaceType}` : `Sample Photo · ${spaceType}`}
                </span>
                <button
                  type="button"
                  disabled={loading}
                  onClick={openFilePicker}
                  className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-neutral-900 shadow-md transition-transform hover:scale-[1.02] disabled:opacity-60"
                >
                  <Upload className="h-3.5 w-3.5" />
                  Use Your Own Photo
                </button>
              </>
            )}
          </div>

          {/* Bottom Bar: Download & One-Time Credit Pack CTA */}
          <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-muted/45 px-4 py-2.5">
            <div className="text-xs text-muted-foreground">
              <span className="font-semibold text-foreground">No subscription:</span>{" "}
              One-time packs from{" "}
              <span className="font-bold text-primary">{STARTER_OFFER.summary}</span>
            </div>
            <div className="flex items-center gap-2">
              {result && (
                <button
                  type="button"
                  onClick={handleDownload}
                  className="inline-flex items-center gap-1.5 rounded-full border border-primary/40 bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary hover:bg-primary/15"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download Image
                </button>
              )}
              <Link
                href="#pricing"
                className="inline-flex items-center gap-1 rounded-full bg-foreground px-3.5 py-1.5 text-xs font-semibold text-background transition-opacity hover:opacity-90"
              >
                See Credit Packs
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {TRIAL_TERMS && (
            <p className="mt-2 px-1 text-[11px] text-muted-foreground">
              {TRIAL_TERMS}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
