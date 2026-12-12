"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Sparkles, Zap, Play } from "lucide-react";
import { motion } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";
import { toast } from "sonner";

import { VideoGeneratorInput, type SubmitData } from "@/components/video-generator";
import { BlurFade } from "@/components/magicui/blur-fade";
import { Meteors } from "@/components/magicui/meteors";
import { cn } from "@/components/ui";
import { authClient } from "@/lib/auth/client";
import { useSigninModal } from "@/hooks/use-signin-modal";
import { videoTaskStorage } from "@/lib/video-task-storage";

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

// 背景视频组件
interface HeroVideoBackgroundProps {
  videoSrc?: string;
  posterImage?: string;
  fallbackColor?: string;
}

function HeroVideoBackground({
  videoSrc = "/videos/hero-bg.mp4",
  posterImage = "/videos/examples/cinematic-mountain-poster.jpg",
  fallbackColor = "#07070B",
}: HeroVideoBackgroundProps) {
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Defer 12MB hero video until after initial paint; skip on Save-Data or reduced motion
  useEffect(() => {
    if (typeof window === "undefined") return;
    const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
      ?.saveData;
    if (reducedMotion || saveData) return;

    const timer = window.setTimeout(() => {
      setShouldLoadVideo(true);
    }, 800);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !shouldLoadVideo) return;
    video.play().catch(() => {});
  }, [shouldLoadVideo]);

  return (
    <div
      className="absolute inset-0 overflow-hidden -z-10"
      style={{ backgroundColor: fallbackColor }}
    >
      {/* Instant lightweight poster + subtle Apple-minimal radial glow */}
      <img
        src={posterImage}
        alt=""
        aria-hidden="true"
        fetchPriority="high"
        className={cn(
          "absolute inset-0 h-full w-full object-cover transition-opacity duration-700",
          isLoaded ? "opacity-0" : "opacity-60"
        )}
      />

      {/* Deferred background video (preload="none" so LCP is instant) */}
      {shouldLoadVideo && (
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="none"
          disablePictureInPicture
          poster={posterImage}
          className={cn(
            "absolute inset-0 h-full w-full object-cover transition-opacity duration-700",
            isLoaded ? "opacity-100" : "opacity-0"
          )}
          onLoadedData={() => setIsLoaded(true)}
          onCanPlay={() => setIsLoaded(true)}
        >
          <source src={videoSrc} type="video/mp4" />
        </video>
      )}

      {/* Refined dark vignette + subtle violet/cyan aura for high contrast */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#07070B]/75 via-[#07070B]/55 to-[#07070B]" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#07070B]/60 via-transparent to-[#07070B]/60" />
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 h-[360px] w-[720px] rounded-full bg-gradient-to-r from-violet-600/20 via-fuchsia-500/15 to-cyan-500/20 blur-3xl pointer-events-none" />
    </div>
  );
}

const PENDING_PROMPT_KEY = "videofly_pending_prompt";
const PENDING_IMAGE_KEY = "videofly_pending_image";
const NOTIFICATION_ASKED_KEY = "videofly_notification_asked";

/**
 * Hero Section - 视频生成器优先设计
 *
 * 设计模式: Video-First Hero with Glassmorphism
 * - Hero 区域直接集成视频生成组件
 * - Glassmorphism 风格: 背景模糊、透明层、微妙边框
 * - Magic UI 动画组件增强交互体验
 */
export function HeroSection() {
  const t = useTranslations("Hero");
  const tNotify = useTranslations("Notifications");
  const locale = useLocale();
  const router = useRouter();
  const signInModal = useSigninModal();
  const { data: session } = authClient.useSession();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showNotifyDialog, setShowNotifyDialog] = useState(false);
  const [pendingSubmitData, setPendingSubmitData] = useState<SubmitData | null>(null);

  const getToolRouteByMode = (mode: string) => {
    switch (mode) {
      case "image-to-video":
      case "i2v":
        return "image-to-video";
      case "reference-to-video":
      case "r2v":
        return "reference-to-video";
      case "text-to-video":
      case "t2v":
      default:
        return "text-to-video";
    }
  };

  const toDuration = (duration?: string | number) => {
    if (typeof duration === "number") return duration;
    if (!duration) return undefined;
    // Remove 's' suffix and parse
    const parsed = Number.parseInt(duration.replace('s', ''), 10);
    return Number.isNaN(parsed) ? undefined : parsed;
  };

  const toQuality = (resolution?: string) => {
    if (!resolution) return undefined;
    const normalized = resolution.toLowerCase();
    if (normalized.includes("1080")) return "1080p";
    if (normalized.includes("480")) return "480p";
    return "720p";
  };

  const processSubmission = async (data: SubmitData) => {
    setIsSubmitting(true);
    try {
      const response = await fetch("/api/v1/video/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: data.prompt,
          model: data.model,
          mode: data.mode,
          duration: toDuration(data.duration),
          aspectRatio: data.aspectRatio,
          quality: toQuality(data.resolution),
          outputNumber: data.outputNumber,
          generateAudio: data.generateAudio,
          // Pass the first image URL if available (for image-to-video)
          imageUrl: data.imageUrls?.[0],
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error?.error?.message || "Failed to generate video");
      }

      const result = await response.json();
      const toolRoute = getToolRouteByMode(data.mode);
      if (session?.user?.id) {
        videoTaskStorage.addTask({
          userId: session.user.id,
          videoId: result.data.videoUuid,
          taskId: result.data.taskId,
          prompt: data.prompt,
          model: data.model,
          mode: data.mode,
          status: "generating",
          createdAt: Date.now(),
          notified: false,
        });
      }
      router.push(`/${locale}/${toolRoute}?id=${result.data.videoUuid}`);
    } catch (error) {
      console.error("Generation error:", error);
      const message = error instanceof Error ? error.message : "Failed to generate video. Please try again.";
      // Check for common errors and provide helpful messages
      if (message.includes("credits") || message.includes("Credit")) {
        toast.error("Insufficient credits. Please top up and try again.");
      } else if (message.includes("database") || message.includes("DATABASE_URL")) {
        toast.error("Service temporarily unavailable. Please try again later.");
      } else {
        toast.error(message || "Failed to generate video. Please try again.");
      }
    } finally {
      setIsSubmitting(false);
      setPendingSubmitData(null);
    }
  };

  const handleAllowNotify = () => {
    setShowNotifyDialog(false);
    Notification.requestPermission().then(() => {
      localStorage.setItem(NOTIFICATION_ASKED_KEY, "1");
      if (pendingSubmitData) {
        processSubmission(pendingSubmitData);
      }
    });
  };

  const handleSkipNotify = () => {
    setShowNotifyDialog(false);
    localStorage.setItem(NOTIFICATION_ASKED_KEY, "1");
    if (pendingSubmitData) {
      processSubmission(pendingSubmitData);
    }
  };

  const handleSubmit = async (data: SubmitData) => {
    if (!session?.user) {
      try {
        sessionStorage.setItem(PENDING_PROMPT_KEY, data.prompt);
        if (data.images?.[0]) {
          const reader = new FileReader();
          reader.onloadend = () => {
            sessionStorage.setItem(PENDING_IMAGE_KEY, reader.result as string);
          };
          reader.readAsDataURL(data.images[0]);
        }
      } catch (error) {
        console.warn("Failed to store pending input:", error);
      }
      signInModal.onOpen();
      return;
    }

    if (data.images?.length) {
      toast.error("Image upload is not available yet.");
      return;
    }

    // Check for notification permission
    if (typeof window !== "undefined" && "Notification" in window) {
      const asked = localStorage.getItem(NOTIFICATION_ASKED_KEY);
      if (!asked && Notification.permission === "default") {
        setPendingSubmitData(data);
        setShowNotifyDialog(true);
        return;
      }
    }

    processSubmission(data);
  };

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* 视频背景 - 延迟加载，首屏秒开 */}
      <HeroVideoBackground
        videoSrc="/videos/hero-bg.mp4"
        posterImage="/videos/examples/cinematic-mountain-poster.jpg"
        fallbackColor="#07070B"
      />

      {/* 动画流星效果 */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <Meteors number={10} minDelay={0.5} maxDelay={2} minDuration={3} maxDuration={8} />
      </div>

      <div className="container mx-auto px-4 py-16 md:py-24 relative z-10">
        <div className="flex flex-col items-center gap-8 md:gap-12">
          {/* 标题与说明区域 - Fast3D 风格：更简洁、居中 */}
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-center space-y-6 max-w-4xl mx-auto"
          >
            {/* 主标题 - 更大、更简洁 */}
            <BlurFade delay={0.1} inView>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white">
                {t("title")}
              </h1>
            </BlurFade>

            {/* 描述 - 更简洁的样式 */}
            <BlurFade delay={0.2} inView>
              <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
                {t("description")}
              </p>
            </BlurFade>

            {/* 特性标签 - Fast3D 风格：简洁的徽章样式 */}
            <BlurFade delay={0.3} inView className="flex flex-wrap justify-center gap-3">
              {[
                { icon: Zap, label: t("features.fast"), color: "text-[#F472B6]" },
                { icon: Play, label: t("features.easy"), color: "text-[#22D3EE]" },
                { icon: Sparkles, label: t("features.ai"), color: "text-[#A78BFA]" },
              ].map((feature, idx) => {
                const Icon = feature.icon;
                return (
                  <motion.div
                    key={feature.label}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.4 + idx * 0.1 }}
                    className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-sm border border-white/10"
                  >
                    <Icon className={cn("h-4 w-4", feature.color)} />
                    <span className="text-sm font-medium text-gray-200">{feature.label}</span>
                  </motion.div>
                );
              })}
            </BlurFade>
          </motion.div>

          {/* 视频生成器 - 核心组件 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
            className="w-full max-w-4xl mx-auto relative"
          >
            {/* Fast3D 风格：更简洁的装饰效果 */}
            <div className="absolute -inset-1 bg-gradient-to-r from-[#8B5CF6]/30 via-[#A78BFA]/30 to-[#EC4899]/30 rounded-2xl blur-2xl -z-10" />

            {/* 视频生成器 - 保持不变 */}
            <VideoGeneratorInput
              isLoading={isSubmitting}
              disabled={isSubmitting}
              onSubmit={handleSubmit}
            />

            {/* 底部提示 + 热门模型与免费工具直达胶囊 */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="text-center text-xs text-gray-400 mt-4"
            >
              {t("creditsHint")}
            </motion.p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
              {[
                { label: "Happy Wan 1.0 · Hot", href: `/${locale}/happy-wan`, highlight: true },
                { label: "Gemini Omni 1.2 Flash · New", href: `/${locale}/gemini-omni-flash`, highlight: true },
                { label: "Veo 3.1", href: `/${locale}/veo-3-1` },
                { label: "Wan 3.0", href: `/${locale}/wan-3` },
                { label: "Seedance 2.5", href: `/${locale}/seedance-2-5` },
                { label: "Free JSON Prompt Builder", href: `/${locale}/tools/veo-3-1-json-prompt-generator` },
                { label: "All 10 Models →", href: `/${locale}/models` },
              ].map((pill) => (
                <a
                  key={pill.href}
                  href={pill.href}
                  className={cn(
                    "px-3.5 py-1.5 rounded-full text-xs font-medium border transition-all duration-200 backdrop-blur-sm",
                    pill.highlight
                      ? "bg-violet-500/15 border-violet-400/35 text-violet-200 hover:bg-violet-500/25"
                      : "bg-white/[0.04] border-white/10 text-zinc-300 hover:bg-white/[0.1] hover:text-white"
                  )}
                >
                  {pill.label}
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      <AlertDialog open={showNotifyDialog} onOpenChange={setShowNotifyDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{tNotify("enableNotifications")}</AlertDialogTitle>
            <AlertDialogDescription>
              {tNotify("notificationDescription")}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={handleSkipNotify}>{tNotify("maybeLater")}</AlertDialogCancel>
            <AlertDialogAction onClick={handleAllowNotify}>{tNotify("allow")}</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </section>
  );
}
