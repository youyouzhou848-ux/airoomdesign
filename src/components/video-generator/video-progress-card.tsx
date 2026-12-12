/**
 * 视频生成进度卡片
 * 显示实时进度、预计时间、状态图标
 */

"use client";

import { cn } from "@/lib/utils";
import { Loader2, CheckCircle2, XCircle, Clock } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { useEffect, useState } from "react";

interface VideoProgressCardProps {
  status: "PENDING" | "GENERATING" | "UPLOADING" | "COMPLETED" | "FAILED";
  progress?: number;
  estimatedTime?: number; // 预计剩余秒数
  errorMessage?: string;
  model?: string;
  className?: string;
}

/**
 * 状态配置
 */
const STATUS_CONFIG = {
  PENDING: {
    icon: Loader2,
    color: "text-blue-500",
    bgColor: "bg-blue-500/10",
    title: "排队中",
    description: "您的任务已加入队列",
  },
  GENERATING: {
    icon: Loader2,
    color: "text-purple-500",
    bgColor: "bg-purple-500/10",
    title: "生成中",
    description: "AI 正在创作您的视频",
  },
  UPLOADING: {
    icon: Loader2,
    color: "text-cyan-500",
    bgColor: "bg-cyan-500/10",
    title: "上传中",
    description: "正在上传到云存储",
  },
  COMPLETED: {
    icon: CheckCircle2,
    color: "text-green-500",
    bgColor: "bg-green-500/10",
    title: "已完成",
    description: "视频生成成功！",
  },
  FAILED: {
    icon: XCircle,
    color: "text-red-500",
    bgColor: "bg-red-500/10",
    title: "生成失败",
    description: "抱歉，生成过程中出现错误",
  },
} as const;

/**
 * 格式化剩余时间
 */
function formatTime(seconds: number): string {
  if (seconds < 60) {
    return `约 ${seconds} 秒`;
  }
  const minutes = Math.ceil(seconds / 60);
  return `约 ${minutes} 分钟`;
}

/**
 * 获取进度百分比
 */
function getProgressPercentage(
  status: VideoProgressCardProps["status"],
  progress?: number
): number {
  switch (status) {
    case "PENDING":
      return 5;
    case "GENERATING":
      return progress || 50;
    case "UPLOADING":
      return 95;
    case "COMPLETED":
      return 100;
    case "FAILED":
      return 0;
    default:
      return 0;
  }
}

export function VideoProgressCard({
  status,
  progress,
  estimatedTime,
  errorMessage,
  model,
  className,
}: VideoProgressCardProps) {
  const config = STATUS_CONFIG[status];
  const Icon = config.icon;
  const [animate, setAnimate] = useState(true);

  // 生成中图标旋转动画
  useEffect(() => {
    if (status === "COMPLETED" || status === "FAILED") {
      setAnimate(false);
    } else {
      setAnimate(true);
    }
  }, [status]);

  const progressPercent = getProgressPercentage(status, progress);

  return (
    <div
      className={cn(
        "rounded-xl border bg-card p-6 shadow-sm",
        config.bgColor,
        className
      )}
    >
      {/* 状态标题 */}
      <div className="flex items-center gap-3 mb-4">
        <div className={cn("flex-shrink-0", config.color)}>
          <Icon className={cn("h-6 w-6", animate && "animate-spin")} />
        </div>
        <div className="flex-1">
          <h3 className={cn("font-semibold text-lg", config.color)}>
            {config.title}
          </h3>
          <p className="text-sm text-muted-foreground">{config.description}</p>
        </div>
        {model && (
          <div className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded">
            {model}
          </div>
        )}
      </div>

      {/* 进度条 */}
      {status !== "FAILED" && status !== "COMPLETED" && (
        <div className="space-y-2 mb-4">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">生成进度</span>
            <span className="font-medium">{progressPercent}%</span>
          </div>
          <Progress value={progressPercent} className="h-2" />
          {estimatedTime && estimatedTime > 0 && (
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Clock className="h-3 w-3" />
              <span>预计剩余: {formatTime(estimatedTime)}</span>
            </div>
          )}
        </div>
      )}

      {/* 错误信息 */}
      {status === "FAILED" && errorMessage && (
        <div className="mt-4 p-3 bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-800 rounded-lg">
          <p className="text-sm text-red-700 dark:text-red-300">
            💡 {errorMessage}
          </p>
        </div>
      )}

      {/* 完成提示 */}
      {status === "COMPLETED" && (
        <div className="mt-4 p-3 bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-800 rounded-lg">
          <p className="text-sm text-green-700 dark:text-green-300">
            ✨ 视频已准备就绪！您可以下载或分享。
          </p>
        </div>
      )}
    </div>
  );
}
