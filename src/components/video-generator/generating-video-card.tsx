/**
 * 生成中的视频卡片
 * 显示实时进度和状态
 */

"use client";

import { Clock, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

interface GeneratingVideoCardProps {
  videoId: string;
  status?: string;
  progress?: number;
  model?: string;
}

export function GeneratingVideoCard({
  videoId,
  status = "GENERATING",
  progress = 50,
  model,
}: GeneratingVideoCardProps) {
  // 根据状态确定配置
  const getStatusConfig = () => {
    switch (status) {
      case "PENDING":
        return {
          label: "排队中",
          color: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
          progress: 10,
        };
      case "GENERATING":
        return {
          label: "生成中",
          color: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20",
          progress: 50,
        };
      case "UPLOADING":
        return {
          label: "上传中",
          color: "bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20",
          progress: 90,
        };
      default:
        return {
          label: "处理中",
          color: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20",
          progress: 50,
        };
    }
  };

  const config = getStatusConfig();
  const displayProgress = progress || config.progress;

  return (
    <div className="rounded-xl border border-border bg-muted/30 p-4 flex flex-col justify-between min-h-[220px]">
      {/* 顶部：状态和模型 */}
      <div className="flex items-center justify-between mb-4">
        <Badge className={config.color} variant="outline">
          <Clock className="h-3 w-3 mr-1" />
          {config.label}
        </Badge>
        {model && (
          <div className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded">
            {model}
          </div>
        )}
      </div>

      {/* 中部：进度条 */}
      <div className="flex-1 flex flex-col justify-center space-y-3">
        <div className="space-y-2">
          <div className="flex justify-between text-xs">
            <span className="text-muted-foreground">生成进度</span>
            <span className="font-medium">{displayProgress}%</span>
          </div>
          <Progress value={displayProgress} className="h-2" />
        </div>

        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Loader2 className="h-3 w-3 animate-spin" />
          <span>AI 正在创作您的视频...</span>
        </div>
      </div>

      {/* 底部：视频 ID */}
      <div className="text-xs text-muted-foreground font-mono truncate mt-2 pt-2 border-t border-border/50">
        ID: {videoId.slice(0, 8)}...
      </div>
    </div>
  );
}
