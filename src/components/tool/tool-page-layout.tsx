/**
 * Tool Page Layout Component
 *
 * 工具页面统一布局组件
 *
 * 根据工具页面配置动态渲染：
 * - 左侧：生成器面板
 * - 右侧：落地页（未登录）或结果面板（已登录）
 *
 * SEO 友好，支持服务端渲染
 */

"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { authClient } from "@/lib/auth/client";
import { useCredits, useCreditsStore } from "@/stores/credits-store";
import { useVideoPolling } from "@/hooks/use-video-polling";
import { videoTaskStorage } from "@/lib/video-task-storage";
import type { Video } from "@/db";
import type { ToolPageConfig } from "@/config/tool-pages";
import { GeneratorPanel } from "@/components/tool/generator-panel";
import { ToolLandingPage } from "@/components/tool/tool-landing-page";
import { ResultPanelWrapper } from "@/components/tool/result-panel-wrapper";
import { toast } from "sonner";
import { formatErrorForToast } from "@/lib/friendly-error";
import { Check, Copy, Sparkles, ArrowRight, Play } from "lucide-react";
import { LocaleLink } from "@/i18n/navigation";

const STUDIO_SHOWCASE_DEMOS = [
  {
    id: "mountain",
    title: "Alpine Sunrise Drone",
    modelTag: "Veo 3.1 · 16:9",
    video: "/videos/examples/cinematic-mountain.mp4",
    poster: "/videos/examples/cinematic-mountain-poster.jpg",
    prompt:
      "Sweeping aerial drone flyover across snow-dusted alpine peaks at sunrise, golden sunbeams piercing low valley clouds, crisp 24fps cinematic wide shot. Sound: subtle high-altitude wind.",
  },
  {
    id: "urban",
    title: "Tokyo Neon Rain",
    modelTag: "Happy Wan 1.0 · 16:9",
    video: "/videos/examples/urban-night.mp4",
    poster: "/videos/examples/urban-night-poster.jpg",
    prompt:
      "Slow tracking shot down a rain-slicked Tokyo alleyway at midnight, glowing neon signs reflecting across wet asphalt, umbrellas passing in bokeh, 35mm cinema look. Sound: gentle rain and distant city ambiance.",
  },
  {
    id: "ocean",
    title: "Ocean Golden Hour",
    modelTag: "Gemini Omni 1.2 Flash · 16:9",
    video: "/videos/examples/ocean-sunset.mp4",
    poster: "/videos/examples/ocean-sunset-poster.jpg",
    prompt:
      "Low-angle gliding shot over calm golden-hour ocean waves rolling gently onto wet sand, warm amber reflections shimmering across the water surface. Sound: rhythmic surf and coastal breeze.",
  },
  {
    id: "cyberpunk",
    title: "Cyberpunk Portrait",
    modelTag: "Kling 4.0 · 16:9",
    video: "/videos/showcase/cyberpunk-girl.mp4",
    poster: "/videos/showcase/cyberpunk-girl-poster.jpg",
    prompt:
      "Cinematic slow push-in on a futuristic character in a neon-lit rain street at night, holographic reflections, moody rim light, shallow depth of field.",
  },
];

// ============================================================================
// Types
// ============================================================================

export interface ToolPageLayoutProps {
  /**
   * 工具页面配置
   */
  config: ToolPageConfig;

  /**
   * 工具路由（用于 SEO 和导航）
   */
  toolRoute: string;

  /**
   * 当前语言
   */
  locale: string;
}

// ============================================================================
// ToolPageLayout Component
// ============================================================================

/**
 * ToolPageLayout - 工具页面布局
 *
 * 处理：
 * - 用户登录状态检测
 * - 视频生成流程
 * - 积分检查
 * - 左右面板布局切换
 *
 * @example
 * ```tsx
 * import { getToolPageConfig } from "@/config/tool-pages";
 *
 * export default function ImageToVideoPage({ params }) {
 *   const config = getToolPageConfig("image-to-video");
 *   return <ToolPageLayout config={config} locale={params.locale} toolRoute="image-to-video" />;
 * }
 * ```
 */
export function ToolPageLayout({
  config,
  toolRoute,
  locale,
}: ToolPageLayoutProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [mounted, setMounted] = useState(false);
  const {
    data: session,
    isPending: isSessionPending,
    error: sessionError,
    refetch: refetchSession,
  } = authClient.useSession();
  const isSessionUncertain = !mounted || isSessionPending || !!sessionError;
  const user = isSessionUncertain ? null : (session?.user ?? null);
  const { balance } = useCredits(isSessionUncertain ? undefined : (user?.id ?? null));
  const videoIdFromQuery = searchParams.get("id");
  const NOTIFICATION_ASKED_KEY = "videofly_notification_asked";
  const tNotify = useTranslations("Notifications");

  useEffect(() => {
    setMounted(true);
  }, []);

  // 状态
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [currentVideos, setCurrentVideos] = useState<Video[]>([]);
  const [generatingIds, setGeneratingIds] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState<"generator" | "result">("generator");
  const [activeDemoIndex, setActiveDemoIndex] = useState(0);
  const [copiedDemoPrompt, setCopiedDemoPrompt] = useState(false);

  const addGeneratingId = useCallback((videoId: string) => {
    setGeneratingIds((prev) => (prev.includes(videoId) ? prev : [videoId, ...prev]));
  }, []);

  const removeGeneratingId = useCallback((videoId: string) => {
    setGeneratingIds((prev) => prev.filter((id) => id !== videoId));
  }, []);

  const { startPolling, isPolling } = useVideoPolling({
    onCompleted: useCallback(
      (video) => {
        setCurrentVideos((prev) => {
          const exists = prev.find((v) => v.uuid === video.uuid);
          if (exists) {
            return prev.map((v) => (v.uuid === video.uuid ? video : v));
          }
          return [video, ...prev];
        });
        removeGeneratingId(video.uuid);
        if (user?.id) {
          videoTaskStorage.updateTask(
            video.uuid,
            { status: "completed" },
            user.id
          );
        }
      },
      [removeGeneratingId, user?.id]
    ),
    onFailed: useCallback(
      ({ videoId, error }) => {
        removeGeneratingId(videoId);

        // 显示友好的错误提示
        const friendlyError = formatErrorForToast(error || "Video generation failed");
        toast.error(friendlyError.title, {
          description: friendlyError.description,
        });

        if (user?.id) {
          videoTaskStorage.updateTask(
            videoId,
            { status: "failed" },
            user.id
          );
        }
      },
      [removeGeneratingId, user?.id]
    ),
  });

  // Session is resolved via mount-guarded authClient.useSession() above.

  useEffect(() => {
    if (!user?.id) return;
    const localTasks = videoTaskStorage.getGeneratingTasks(user.id);
    localTasks.forEach((task) => {
      addGeneratingId(task.videoId);
      if (!isPolling(task.videoId)) {
        startPolling(task.videoId);
      }
    });
  }, [user?.id, isPolling, startPolling, addGeneratingId]);

  useEffect(() => {
    if (!user?.id) return;
    if (!videoIdFromQuery) return;
    setActiveTab("result");
    addGeneratingId(videoIdFromQuery);
    if (!isPolling(videoIdFromQuery)) {
      startPolling(videoIdFromQuery);
    }
  }, [videoIdFromQuery, user?.id, isPolling, startPolling, addGeneratingId]);

  // 处理生成提交
  const handleSubmit = useCallback(async (data: any) => {
    // Wait for session hydration so signed-in users are never bounced to /login
    if (!mounted || isSessionPending) {
      return;
    }

    let activeUser = user;
    if (!activeUser && sessionError) {
      refetchSession?.();
      try {
        const freshSession = await authClient.getSession();
        if (freshSession?.error) {
          toast.error("Unable to verify your session. Please try again.");
          return;
        }
        activeUser = freshSession?.data?.user ?? null;
      } catch {
        toast.error("Unable to verify your session. Please try again.");
        return;
      }
    }

    // 检查登录
    if (!activeUser) {
      router.push(`/${locale}/login`);
      return;
    }

    // 检查积分：若当前 store 尚未同步该用户余额（如会话错误复验后刚恢复），先强制拉取一次
    let latestBalance = balance;
    if (activeUser.id) {
      const storeState = useCreditsStore.getState();
      if (storeState.userId !== activeUser.id || storeState.balance === null) {
        await storeState.fetchBalance(true, activeUser.id);
        const updatedState = useCreditsStore.getState();
        latestBalance =
          updatedState.userId === activeUser.id ? updatedState.balance : null;
      } else {
        latestBalance = storeState.balance;
      }
    }

    const requiredCredits = data.estimatedCredits || 0;
    if (latestBalance !== null) {
      const availableCredits = latestBalance.availableCredits ?? 0;

      if (availableCredits < requiredCredits) {
        // 显示友好的积分不足提示
        toast.error("积分不足", {
          description: `需要 ${requiredCredits} 积分，当前只有 ${availableCredits} 积分。请充值后再试。`,
          action: {
            label: "去充值",
            onClick: () => router.push(`/${locale}/pricing`),
          },
        });
        return;
      }
    }

    // 开始提交
    setIsSubmitting(true);

    try {
      if (typeof window !== "undefined" && "Notification" in window) {
        const asked = localStorage.getItem(NOTIFICATION_ASKED_KEY);
        if (!asked && Notification.permission === "default") {
          toast.info(tNotify("generationWillNotify"));
          Notification.requestPermission().finally(() => {
            localStorage.setItem(NOTIFICATION_ASKED_KEY, "1");
          });
        }
      }
    } catch (error) {
      console.warn("Notification permission request failed:", error);
    }

    try {
      const selectedMode = data.mode || config.generator.mode;
      const response = await fetch("/api/v1/video/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: data.prompt,
          model: data.model,
          mode: selectedMode,
          duration: data.duration,
          aspectRatio: data.aspectRatio,
          quality: data.quality,
          outputNumber: data.outputNumber,
          generateAudio: data.generateAudio,
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Failed to generate video");
      }

      const result = await response.json();
      const videoUuid = result.data.videoUuid as string;

      setActiveTab("result");
      addGeneratingId(videoUuid);
      startPolling(videoUuid);

      if (activeUser?.id) {
        videoTaskStorage.addTask({
          userId: activeUser.id,
          videoId: videoUuid,
          taskId: result.data.taskId,
          prompt: data.prompt,
          model: data.model,
          mode: selectedMode,
          status: "generating",
          createdAt: Date.now(),
          notified: false,
        });
      }
    } catch (error) {
      console.error("Generation error:", error);

      // 显示友好的错误提示
      const friendlyError = formatErrorForToast(error);
      toast.error(friendlyError.title, {
        description: friendlyError.description,
      });
    }
    setIsSubmitting(false);
  }, [mounted, isSessionPending, sessionError, refetchSession, user, locale, router, balance, config, startPolling, addGeneratingId]);

  // 处理重新生成
  const handleRegenerate = useCallback(() => {
    setActiveTab("generator");
  }, []);

  // 处理删除视频
  const handleDelete = useCallback(async (uuid: string) => {
    try {
      const response = await fetch(`/api/v1/video/${uuid}`, {
        method: "DELETE",
      });
      if (!response.ok) {
        throw new Error("Failed to delete video");
      }
      setCurrentVideos((prev) => prev.filter((v) => v.uuid !== uuid));
      toast.success("Video deleted successfully");
    } catch (error) {
      console.error("Delete error:", error);
      toast.error("Failed to delete video");
    }
  }, []);

  // 处理重试失败的视频
  const handleRetry = useCallback(async (uuid: string) => {
    try {
      const response = await fetch(`/api/v1/video/${uuid}/retry`, {
        method: "POST",
      });
      if (!response.ok) {
        throw new Error("Failed to retry video");
      }
      const result = await response.json();
      addGeneratingId(uuid);
      startPolling(uuid);
      setCurrentVideos((prev) =>
        prev.map((v) =>
          v.uuid === uuid ? { ...v, status: "generating", errorMessage: null } : v
        )
      );
      toast.success("Video retry started");
    } catch (error) {
      console.error("Retry error:", error);
      toast.error("Failed to retry video");
    }
  }, [addGeneratingId, startPolling]);

  // 移动端：显示标签导航
  const showMobileTabs = true;

  // Unauthenticated Layout: Scrollable, Tool Area + Landing Page
  if (!user) {
    return (
      <div className="flex flex-1 flex-col lg:flex-row h-full overflow-hidden">
        {/* Mobile Tabs */}
        {showMobileTabs && (
          <div className="lg:hidden flex border-b border-border shrink-0">
            <button
              onClick={() => setActiveTab("generator")}
              className={`flex-1 py-3 text-sm font-medium transition-colors ${activeTab === "generator"
                ? "text-foreground border-b-2 border-primary"
                : "text-muted-foreground hover:text-foreground"
                }`}
            >
              Generator
            </button>
            <button
              onClick={() => setActiveTab("result")}
              className={`flex-1 py-3 text-sm font-medium transition-colors ${activeTab === "result"
                ? "text-foreground border-b-2 border-primary"
                : "text-muted-foreground hover:text-foreground"
                }`}
            >
              Result
            </button>
          </div>
        )}

        {/* Desktop Sidebar (Left) is handled by the parent layout wrapper, 
            but here we control the content area to be scrollable */}
        <div className="flex-1 overflow-y-auto custom-scrollbar">
          {/* Tool Area Container */}
          <div className="container mx-auto max-w-[1600px] p-6 lg:p-8">
            <div className={`flex flex-col lg:flex-row gap-6 ${activeTab === "generator" ? "" : "lg:flex"}`}>

              {/* Generator Panel Side */}
              <div className={`${activeTab === "generator" ? "block" : "hidden"} lg:block w-full lg:w-[380px] shrink-0`}>
                <GeneratorPanel
                  toolType={toolRoute as "image-to-video" | "text-to-video" | "reference-to-video"}
                  isLoading={isSubmitting}
                  onSubmit={handleSubmit}
                />
              </div>

              {/* Result/Preview Side — Pollo-style Interactive Studio Showcase Stage */}
              <div className={`${activeTab === "result" ? "block" : "hidden"} lg:block flex-1 min-h-[540px] rounded-2xl border border-white/10 bg-[#0D0D14] overflow-hidden flex flex-col shadow-2xl`}>
                {/* Top Studio Status Bar */}
                <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 border-b border-white/10 bg-white/[0.02]">
                  <div className="flex items-center gap-2 text-xs font-semibold text-white">
                    <span className="inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                    <span>NanoVideo Studio</span>
                    <span className="text-zinc-500">·</span>
                    <span className="text-violet-300">10 Frontier Models Live</span>
                  </div>
                  <div className="flex items-center gap-3 text-xs">
                    <LocaleLink href="/models" className="text-zinc-400 hover:text-white transition-colors">
                      All Models
                    </LocaleLink>
                    <LocaleLink href="/pricing" className="text-violet-300 hover:text-violet-200 font-medium transition-colors">
                      Credit Packs →
                    </LocaleLink>
                  </div>
                </div>

                {/* Main Showcase Video Stage */}
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  {(() => {
                    const activeDemo = STUDIO_SHOWCASE_DEMOS[activeDemoIndex] ?? STUDIO_SHOWCASE_DEMOS[0];
                    return (
                      <>
                        <div className="relative rounded-xl overflow-hidden border border-white/10 bg-black aspect-video">
                          <video
                            key={activeDemo.id}
                            src={activeDemo.video}
                            poster={activeDemo.poster}
                            autoPlay
                            muted
                            loop
                            playsInline
                            controls
                            className="w-full h-full object-cover"
                          />
                          <div className="pointer-events-none absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-black/70 backdrop-blur-md border border-white/15 px-3 py-1 text-[11px] font-medium text-white">
                            <Sparkles className="h-3 w-3 text-violet-400" />
                            {activeDemo.modelTag}
                          </div>
                        </div>

                        {/* Prompt Card + Actions */}
                        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 space-y-3">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-semibold text-white">
                              {activeDemo.title} — Sample Prompt
                            </span>
                            <button
                              type="button"
                              onClick={async () => {
                                try {
                                  await navigator.clipboard.writeText(activeDemo.prompt);
                                  setCopiedDemoPrompt(true);
                                  setTimeout(() => setCopiedDemoPrompt(false), 1800);
                                } catch {
                                  // ignore
                                }
                              }}
                              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.05] hover:bg-white/[0.12] px-2.5 py-1 text-[11px] font-medium text-zinc-200 transition-colors"
                            >
                              {copiedDemoPrompt ? (
                                <Check className="h-3 w-3 text-emerald-400" />
                              ) : (
                                <Copy className="h-3 w-3" />
                              )}
                              {copiedDemoPrompt ? "Copied" : "Copy Prompt"}
                            </button>
                          </div>
                          <p className="text-xs text-zinc-400 leading-relaxed line-clamp-2">
                            {activeDemo.prompt}
                          </p>
                          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                            {/* Thumbnail Switcher */}
                            <div className="flex items-center gap-2">
                              {STUDIO_SHOWCASE_DEMOS.map((demo, idx) => (
                                <button
                                  key={demo.id}
                                  type="button"
                                  onClick={() => setActiveDemoIndex(idx)}
                                  className={`relative h-10 w-16 rounded-lg overflow-hidden border transition-all ${
                                    idx === activeDemoIndex
                                      ? "border-violet-400 ring-2 ring-violet-500/40"
                                      : "border-white/10 opacity-60 hover:opacity-100"
                                  }`}
                                  title={demo.title}
                                >
                                  <img
                                    src={demo.poster}
                                    alt={demo.title}
                                    className="h-full w-full object-cover"
                                  />
                                </button>
                              ))}
                            </div>

                            <LocaleLink
                              href="/login"
                              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-500 hover:brightness-110 px-4 py-2 text-xs font-semibold text-white transition-all shadow-lg shadow-violet-950/40"
                            >
                              <Play className="h-3.5 w-3.5 fill-current" />
                              Sign in &amp; Generate Free
                              <ArrowRight className="h-3.5 w-3.5" />
                            </LocaleLink>
                          </div>
                        </div>
                      </>
                    );
                  })()}
                </div>
              </div>
            </div>
          </div>

          {/* Landing Page Content */}
          <ToolLandingPage
            config={config}
            locale={locale}
          />
        </div>
      </div>
    );
  }

  // Authenticated Layout: Three-column application mode
  return (
    <div className="flex flex-1 flex-col h-full overflow-hidden p-4 lg:p-6 gap-6 bg-background">
      {/* Mobile Tabs */}
      {showMobileTabs && (
        <div className="lg:hidden flex border-b border-border mb-4 shrink-0">
          <button
            onClick={() => setActiveTab("generator")}
            className={`flex-1 py-3 text-sm font-medium transition-colors ${activeTab === "generator"
              ? "text-foreground border-b-2 border-primary"
              : "text-muted-foreground hover:text-foreground"
              }`}
          >
            Generator
          </button>
          <button
            onClick={() => setActiveTab("result")}
            className={`flex-1 py-3 text-sm font-medium transition-colors ${activeTab === "result"
              ? "text-foreground border-b-2 border-primary"
              : "text-muted-foreground hover:text-foreground"
              }`}
          >
            Result
          </button>
        </div>
      )}

      <div className="grid h-full min-h-0 grid-cols-1 lg:grid-cols-[360px_minmax(0,1fr)] gap-5">
        {/* Generator Panel */}
        <div
          className={`${activeTab === "generator" ? "flex" : "hidden"
            } lg:flex flex-col h-full min-h-0`}
        >
          <div className="h-full min-h-0 rounded-2xl border border-border bg-card/70 p-3 shadow-md">
            <GeneratorPanel
              toolType={toolRoute as "image-to-video" | "text-to-video" | "reference-to-video"}
              isLoading={isSubmitting}
              onSubmit={handleSubmit}
            />
          </div>
        </div>

        {/* Result Panel */}
        <div
          className={`${activeTab === "result" ? "flex" : "hidden"
            } lg:flex flex-1 h-full min-h-0`}
        >
          <ResultPanelWrapper
            currentVideos={currentVideos}
            generatingIds={generatingIds}
            onRegenerate={handleRegenerate}
            onDelete={handleDelete}
            onRetry={handleRetry}
            className="h-full min-h-0"
          />
        </div>

      </div>
    </div>
  );
}

export default ToolPageLayout;
