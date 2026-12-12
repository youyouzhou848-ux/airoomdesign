/**
 * 视频生成页面集成示例
 * 演示如何使用 usePollVideoStatus 和 VideoProgressCard
 */

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useToast } from "@/hooks/use-toast";
import { VideoGeneratorInput } from "@/components/video-generator/video-generator-input";
import { VideoProgressCard } from "@/components/video-generator/video-progress-card";
import { usePollVideoStatus } from "@/hooks/use-poll-video-status";
import { Confetti } from "@/components/magicui/confetti";

/**
 * 视频生成页面
 */
export default function VideoGenerationPage() {
  const router = useRouter();
  const { toast } = useToast();

  // 状态管理
  const [currentVideoId, setCurrentVideoId] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  // 轮询视频状态
  const { status } = usePollVideoStatus({
    videoUuid: currentVideoId,
    interval: 5000, // 每 5 秒检查一次
    enabled: isGenerating && !!currentVideoId,
    onStatusChange: (newStatus) => {
      console.log("Status changed:", newStatus.status);
    },
    onComplete: (videoUrl) => {
      setIsGenerating(false);
      toast({
        title: "🎉 视频生成完成！",
        description: "您的视频已准备就绪",
        variant: "default",
      });
      // 触发庆祝动画
      Confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
      });
      // 跳转到视频详情页
      setTimeout(() => {
        router.push(`/my-creations?video=${currentVideoId}`);
      }, 1500);
    },
    onFailed: (errorMessage) => {
      setIsGenerating(false);
      toast({
        title: "生成失败",
        description: errorMessage,
        variant: "destructive",
      });
    },
  });

  /**
   * 处理视频生成提交
   */
  const handleGenerate = async (data: any) => {
    try {
      setIsGenerating(true);
      setCurrentVideoId(null);

      // 调用生成 API
      const response = await fetch("/api/v1/video/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "生成失败");
      }

      const result = await response.json();

      // 设置当前视频 ID，开始轮询
      setCurrentVideoId(result.data.videoUuid);

      toast({
        title: "任务已创建",
        description: "您的视频正在生成中...",
      });
    } catch (error) {
      setIsGenerating(false);
      toast({
        title: "提交失败",
        description: error instanceof Error ? error.message : "未知错误",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="container max-w-6xl mx-auto py-8 px-4">
      <div className="grid gap-8 lg:grid-cols-[1fr_400px]">
        {/* 左侧：生成器 */}
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold mb-2">AI 视频生成</h1>
            <p className="text-muted-foreground">
              输入提示词，让 AI 为您创作精彩视频
            </p>
          </div>

          <VideoGeneratorInput
            config={{
              // ... 配置
            }}
            credits={100}
            isPro={false}
            isLoading={isGenerating}
            onSubmit={handleGenerate}
          />
        </div>

        {/* 右侧：进度显示 */}
        <div className="space-y-6">
          {isGenerating && status ? (
            <VideoProgressCard
              status={status.status}
              progress={status.progress}
              model={status.model}
              errorMessage={status.errorMessage || undefined}
            />
          ) : (
            <div className="rounded-xl border border-dashed p-8 text-center">
              <p className="text-muted-foreground">
                提交任务后，这里将显示生成进度
              </p>
            </div>
          )}

          {/* 提示卡片 */}
          {!isGenerating && (
            <div className="rounded-lg bg-muted/50 p-4 text-sm">
              <h3 className="font-semibold mb-2">💡 小贴士</h3>
              <ul className="space-y-1 text-muted-foreground">
                <li>• 描述越详细，效果越好</li>
                <li>• 支持中英文提示词</li>
                <li>• 生成时间约 3-8 分钟</li>
                <li>• 生成完成后会自动通知您</li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
