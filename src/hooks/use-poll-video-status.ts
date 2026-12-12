/**
 * 自动轮询视频状态的 Hook
 * 在用户提交视频生成任务后，自动定期检查状态
 */

import { useEffect, useRef, useState } from "react";

interface VideoStatus {
  uuid: string;
  status: "PENDING" | "GENERATING" | "UPLOADING" | "COMPLETED" | "FAILED";
  videoUrl?: string | null;
  thumbnailUrl?: string | null;
  errorMessage?: string | null;
  model?: string;
  progress?: number;
}

interface PollVideoStatusOptions {
  /**
   * 视频 UUID
   */
  videoUuid: string | null;

  /**
   * 轮询间隔（毫秒），默认 5 秒
   */
  interval?: number;

  /**
   * 是否启用轮询
   */
  enabled?: boolean;

  /**
   * 状态更新回调
   */
  onStatusChange?: (status: VideoStatus) => void;

  /**
   * 完成回调
   */
  onComplete?: (videoUrl: string, thumbnailUrl?: string) => void;

  /**
   * 失败回调
   */
  onFailed?: (errorMessage: string) => void;
}

/**
 * 轮询视频生成状态
 *
 * @example
 * ```tsx
 * const { status, progress } = usePollVideoStatus({
 *   videoUuid: currentVideoId,
 *   interval: 5000,
 *   enabled: isGenerating,
 *   onComplete: (url) => {
 *     toast.success("视频生成完成！");
 *     router.push(`/videos/${currentVideoId}`);
 *   },
 *   onFailed: (error) => {
 *     toast.error(`生成失败: ${error}`);
 *   }
 * });
 * ```
 */
export function usePollVideoStatus({
  videoUuid,
  interval = 5000,
  enabled = true,
  onStatusChange,
  onComplete,
  onFailed,
}: PollVideoStatusOptions) {
  const [status, setStatus] = useState<VideoStatus | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const hasCompletedRef = useRef(false);

  // 获取视频状态
  const fetchStatus = async () => {
    if (!videoUuid || hasCompletedRef.current) return;

    try {
      setIsLoading(true);
      setError(null);

      const response = await fetch(`/api/v1/video/${videoUuid}`);
      if (!response.ok) {
        throw new Error("Failed to fetch video status");
      }

      // API 返回格式: { success: true, data: { ...video } }
      const apiResponse = await response.json();
      const data: VideoStatus = apiResponse.data || apiResponse;

      setStatus(data);

      // 触发回调
      onStatusChange?.(data);

      // 检查是否完成
      if (data.status === "COMPLETED" && data.videoUrl) {
        hasCompletedRef.current = true;
        clearInterval(intervalRef.current!);
        onComplete?.(data.videoUrl, data.thumbnailUrl || undefined);
      }
      // 检查是否失败
      else if (data.status === "FAILED") {
        hasCompletedRef.current = true;
        clearInterval(intervalRef.current!);
        const errorMsg = data.errorMessage || "Video generation failed";
        onFailed?.(errorMsg);
      }

    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Unknown error";
      setError(errorMessage);
      console.error("Error polling video status:", err);
    } finally {
      setIsLoading(false);
    }
  };

  // 设置轮询
  useEffect(() => {
    if (!enabled || !videoUuid || hasCompletedRef.current) {
      return;
    }

    // 立即执行一次
    fetchStatus();

    // 设置定时轮询
    intervalRef.current = setInterval(fetchStatus, interval);

    // 清理
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [videoUuid, interval, enabled]);

  // 手动触发轮询
  const refetch = () => {
    fetchStatus();
  };

  // 停止轮询
  const stopPolling = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    hasCompletedRef.current = true;
  };

  return {
    status,
    progress: status?.progress ?? 0,
    isLoading,
    error,
    refetch,
    stopPolling,
    isCompleted: status?.status === "COMPLETED",
    isFailed: status?.status === "FAILED",
    isGenerating: status?.status === "GENERATING" || status?.status === "PENDING" || status?.status === "UPLOADING",
  };
}
