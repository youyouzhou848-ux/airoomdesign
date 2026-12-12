"use client";

import { useState } from "react";
import { Play, Download, RefreshCw, Sparkles, Trash2, AlertCircle, CheckCircle2, Clock, Copy, Check, Wand2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { cn } from "@/components/ui";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { GeneratingVideoCard } from "@/components/video-generator/generating-video-card";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import type { Video } from "@/db";

interface ResultPanelProps {
  currentVideos?: Video[];
  generatingIds?: string[];
  onRegenerate?: () => void;
  onDelete?: (uuid: string) => void;
  onRetry?: (uuid: string) => void;
  className?: string;
}

const statusConfig = {
  completed: {
    icon: CheckCircle2,
    labelKey: "status.completed",
    labelColor: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
  },
  pending: {
    icon: Clock,
    labelKey: "status.pending",
    labelColor: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
  },
  generating: {
    icon: Clock,
    labelKey: "status.generating",
    labelColor: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20",
  },
  uploading: {
    icon: Clock,
    labelKey: "status.uploading",
    labelColor: "bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20",
  },
  failed: {
    icon: AlertCircle,
    labelKey: "status.failed",
    labelColor: "bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20",
  },
};

export function ResultPanel({
  currentVideos = [],
  generatingIds = [],
  onRegenerate,
  onDelete,
  onRetry,
  className,
}: ResultPanelProps) {
  const tTool = useTranslations("ToolPage");
  const tStatus = useTranslations("dashboard.myCreations.status");
  const tActions = useTranslations("dashboard.myCreations.actions");

  const [deleteDialogOpen, setDeleteDialogOpen] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState<string | null>(null);
  const [isRetrying, setIsRetrying] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const hasItems = currentVideos.length > 0 || generatingIds.length > 0;

  const handleDelete = async (uuid: string) => {
    setIsDeleting(uuid);
    try {
      await onDelete?.(uuid);
    } finally {
      setIsDeleting(null);
      setDeleteDialogOpen(null);
    }
  };

  const handleRetry = async (uuid: string) => {
    setIsRetrying(uuid);
    try {
      await onRetry?.(uuid);
    } finally {
      setIsRetrying(null);
    }
  };

  if (!hasItems) {
    const starterSamples = [
      {
        id: "product",
        tag: "Product Ad",
        poster: "/videos/examples/abstract-art-poster.jpg",
        prompt:
          "Macro commercial shot of a matte-black mechanical watch rotating slowly on dark volcanic stone, crisp studio rim light, fine mist drifting in the air. Sound: soft ticking and deep ambient hum.",
      },
      {
        id: "tokyo",
        tag: "Urban Night",
        poster: "/videos/examples/urban-night-poster.jpg",
        prompt:
          "Slow tracking shot down a rain-slicked Tokyo alleyway at midnight, glowing neon signs reflecting across wet asphalt, umbrellas passing in bokeh. Sound: gentle rain and distant city ambiance.",
      },
      {
        id: "alpine",
        tag: "Cinematic Drone",
        poster: "/videos/examples/cinematic-mountain-poster.jpg",
        prompt:
          "Sweeping aerial drone flyover across snow-dusted alpine peaks at sunrise, golden sunbeams piercing low valley clouds, crisp 24fps cinema lens. Sound: subtle high-altitude wind.",
      },
    ];

    return (
      <div
        className={cn(
          "h-full w-full rounded-2xl border border-white/10 bg-[#0D0D14] shadow-xl overflow-y-auto flex flex-col",
          className
        )}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/10 bg-white/[0.02]">
          <div className="flex items-center gap-2 text-sm font-semibold text-white">
            <Sparkles className="h-4 w-4 text-violet-400" />
            <span>Studio Canvas</span>
          </div>
          <span className="text-xs text-zinc-400">
            Select a model on the left &amp; hit Generate — failed runs auto-refund
          </span>
        </div>

        <div className="grid flex-1 gap-5 p-6 lg:grid-cols-[minmax(0,1fr)_260px]">
          <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.02] p-6">
            <div>
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-500/15 border border-violet-500/30">
                  <Play className="h-5 w-5 text-violet-300" />
                </div>
                <div>
                  <div className="text-base font-semibold text-white">{tTool("emptyTitle")}</div>
                  <div className="text-xs text-zinc-400 mt-0.5">{tTool("emptySubtitle")}</div>
                </div>
              </div>

              <div className="mt-6 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                <Wand2 className="h-3.5 w-3.5 text-violet-400" />
                Click to copy a director-grade prompt
              </div>

              <div className="mt-3 grid grid-cols-1 gap-3">
                {starterSamples.map((sample) => (
                  <button
                    key={sample.id}
                    type="button"
                    onClick={async () => {
                      try {
                        await navigator.clipboard.writeText(sample.prompt);
                        setCopiedId(sample.id);
                        setTimeout(() => setCopiedId(null), 1800);
                      } catch {
                        // ignore
                      }
                    }}
                    className="group flex items-start gap-3.5 rounded-xl border border-white/10 bg-black/40 hover:border-violet-400/40 hover:bg-white/[0.04] p-3 text-left transition-all"
                  >
                    <img
                      src={sample.poster}
                      alt={sample.tag}
                      className="h-14 w-24 rounded-lg object-cover shrink-0 border border-white/10"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-violet-300">{sample.tag}</span>
                        <span className="inline-flex items-center gap-1 text-[11px] text-zinc-400 group-hover:text-white">
                          {copiedId === sample.id ? (
                            <>
                              <Check className="h-3 w-3 text-emerald-400" /> Copied
                            </>
                          ) : (
                            <>
                              <Copy className="h-3 w-3" /> Copy
                            </>
                          )}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-zinc-300 leading-relaxed line-clamp-2">
                        {sample.prompt}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 flex flex-col justify-between">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-violet-300">
                5-Part Prompt Formula
              </div>
              <ul className="mt-4 space-y-3 text-xs text-zinc-300 leading-relaxed">
                <li>
                  <span className="font-semibold text-white">1. Subject:</span> Be specific about
                  who/what is centered in frame.
                </li>
                <li>
                  <span className="font-semibold text-white">2. Action Beat:</span> Describe one
                  clear physical movement.
                </li>
                <li>
                  <span className="font-semibold text-white">3. Camera Move:</span> Specify slow
                  push-in, orbit, aerial drone, or handheld follow.
                </li>
                <li>
                  <span className="font-semibold text-white">4. Lighting:</span> Golden hour,
                  neon wet reflections, or studio rim light.
                </li>
                <li>
                  <span className="font-semibold text-white">5. Native Audio:</span> Add{" "}
                  <code className="text-violet-300">Sound: ...</code> for synced SFX &amp; ambience.
                </li>
              </ul>
            </div>
            <div className="mt-6 rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-3 text-[11px] text-emerald-200 leading-relaxed">
              Tip: Draft fast on Veo 3.1 Lite (6 cr) or Happy Wan Standard (7 cr/s), then render your
              winner on Prime or Veo 3.1 Fast.
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "h-full w-full rounded-2xl border border-border bg-card/70 shadow-md overflow-hidden flex flex-col",
        className
      )}
    >
      <div className="flex items-center justify-between px-5 py-4 border-b border-border shrink-0">
        <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
          <Sparkles className="h-4 w-4 text-primary" />
          {tTool("resultTitle")}
        </div>
        {onRegenerate && (
          <button
            onClick={onRegenerate}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium border border-border bg-muted/30 text-foreground hover:bg-muted/50 transition-all"
          >
            <RefreshCw className="h-3 w-3" />
            {tTool("newGeneration")}
          </button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto p-6">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {/* Generating videos */}
          {generatingIds.map((videoId) => (
            <GeneratingVideoCard
              key={`generating-${videoId}`}
              videoId={videoId}
            />
          ))}

          {/* Current videos */}
          {currentVideos.map((video) => {
            const videoSrc = video.videoUrl || "";
            const normalizedStatus = (video.status || "pending").toLowerCase() as keyof typeof statusConfig;
            const config = statusConfig[normalizedStatus] || statusConfig.pending;
            const StatusIcon = config.icon;

            const isCompleted = normalizedStatus === "completed";
            const isFailed = normalizedStatus === "failed";
            const isProcessing = normalizedStatus === "pending" || normalizedStatus === "generating" || normalizedStatus === "uploading";

            return (
              <div
                key={video.uuid}
                className="rounded-xl border border-border bg-background/80 overflow-hidden flex flex-col"
              >
                <div className="relative aspect-video bg-black">
                  {videoSrc ? (
                    <video
                      src={videoSrc}
                      controls
                      className="w-full h-full object-contain"
                      poster={video.thumbnailUrl || undefined}
                    />
                  ) : video.thumbnailUrl ? (
                    <img
                      src={video.thumbnailUrl}
                      alt={video.prompt}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <StatusIcon className={cn("h-10 w-10", isFailed ? "text-rose-500" : "text-muted-foreground")} />
                    </div>
                  )}

                  {/* Status badge overlay */}
                  <div className="absolute top-2 left-2">
                    <Badge className={config.labelColor} variant="outline">
                      <StatusIcon className="h-3 w-3 mr-1" />
                      {tStatus(config.labelKey as "status.completed")}
                    </Badge>
                  </div>
                </div>

                <div className="p-4 space-y-3">
                  {/* Model & metadata */}
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <span className="capitalize">{video.model || "N/A"}</span>
                    <span>•</span>
                    <span>{video.duration || 0}s</span>
                    {video.aspectRatio && (
                      <>
                        <span>•</span>
                        <span>{video.aspectRatio}</span>
                      </>
                    )}
                  </div>

                  {/* Prompt */}
                  <p className="text-sm text-foreground line-clamp-2">
                    "{video.prompt || ""}"
                  </p>

                  {/* Error message for failed videos */}
                  {isFailed && video.errorMessage && (
                    <div className="text-xs text-rose-600 dark:text-rose-400 line-clamp-2 bg-rose-500/10 px-2 py-1 rounded">
                      {(() => {
                        try {
                          const parsed = JSON.parse(video.errorMessage);
                          return parsed.error?.message || parsed.message || video.errorMessage;
                        } catch {
                          return video.errorMessage;
                        }
                      })()}
                    </div>
                  )}

                  {/* Actions */}
                  <div className="flex items-center gap-2">
                    {/* Download - completed only */}
                    {isCompleted && (
                      <a
                        href={videoSrc || "#"}
                        download
                        className={cn(
                          "flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex-1 justify-center",
                          videoSrc
                            ? "bg-primary text-primary-foreground hover:bg-primary/90"
                            : "bg-muted/30 text-muted-foreground cursor-not-allowed"
                        )}
                      >
                        <Download className="h-3.5 w-3.5" />
                        {tActions("download")}
                      </a>
                    )}

                    {/* Retry - failed only */}
                    {isFailed && onRetry && (
                      <Button
                        size="sm"
                        variant="ghost"
                        className="flex-1 h-8 bg-blue-500/10 text-blue-600 dark:text-blue-400 hover:bg-blue-500/20"
                        onClick={() => handleRetry(video.uuid)}
                        disabled={isRetrying === video.uuid}
                      >
                        <RefreshCw className={cn("h-3.5 w-3.5 mr-1", isRetrying === video.uuid && "animate-spin")} />
                        {tActions("retry")}
                      </Button>
                    )}

                    {/* Delete - completed or failed */}
                    {(isCompleted || isFailed) && onDelete && (
                      <Button
                        size="sm"
                        variant="ghost"
                        className="h-8 px-3 text-rose-600 dark:text-rose-400 hover:bg-rose-500/10 hover:text-rose-700 dark:hover:text-rose-300"
                        onClick={() => setDeleteDialogOpen(video.uuid)}
                        disabled={isDeleting === video.uuid}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    )}

                    {/* Processing indicator */}
                    {isProcessing && (
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <Clock className="h-3.5 w-3.5 animate-pulse" />
                        {tStatus("processing")}
                      </div>
                    )}
                  </div>
                </div>

                {/* Delete confirmation dialog */}
                <AlertDialog open={deleteDialogOpen === video.uuid} onOpenChange={(open) => !open && setDeleteDialogOpen(null)}>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>{tActions("deleteConfirm.title")}</AlertDialogTitle>
                      <AlertDialogDescription>
                        {tActions("deleteConfirm.message")}
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>{tActions("deleteConfirm.cancel")}</AlertDialogCancel>
                      <AlertDialogAction
                        onClick={() => handleDelete(video.uuid)}
                        className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                      >
                        {tActions("deleteConfirm.confirm")}
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
