/**
 * Demo Videos
 *
 * 空状态占位视频展示
 * - 单个示例视频
 */

import { useEffect, useRef } from "react";
import { cn } from "@/components/ui";

export function DemoVideos({ className }: { className?: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // 尝试自动播放
    const playPromise = video.play();

    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          console.log("✅ Demo video playing successfully");
        })
        .catch((error) => {
          console.error("❌ Auto-play failed:", error);
          console.log("Click to enable video playback");

          // 显示提示信息
          video.parentElement?.addEventListener("click", () => {
            video.play().catch((e) => console.error("Manual play failed:", e));
          }, { once: true });
        });
    }

    // 错误监听
    video.addEventListener("error", (e) => {
      console.error("❌ Video error:", e);
      console.error("Error code:", video.error?.code);
      console.error("Error message:", video.error?.message);
    });

    // 加载完成监听
    video.addEventListener("loadeddata", () => {
      console.log("✅ Video data loaded, duration:", video.duration);
    });

    return () => {
      video.pause();
    };
  }, []);

  return (
    <div className={cn("flex items-center justify-center", className)}>
      <div
        className="w-full max-w-2xl aspect-video rounded-xl overflow-hidden bg-zinc-900 border border-zinc-800 relative group cursor-pointer"
        onClick={() => {
          if (videoRef.current) {
            videoRef.current.play().catch((e) => console.error("Click play failed:", e));
          }
        }}
      >
        {/* 演示视频 - 循环自动播放 */}
        <video
          ref={videoRef}
          src="/videos/2.mp4"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="w-full h-full object-cover"
        />

        {/* 点击提示 */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
          <div className="bg-black/60 text-white px-4 py-2 rounded-lg text-sm">
            Click to play
          </div>
        </div>
      </div>
    </div>
  );
}
