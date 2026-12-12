"use client";

// ============================================
// Creation Empty State Component
// ============================================

import { useEffect, useRef } from "react";
import { useTranslations } from "next-intl";
import { Film } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { cn } from "@/components/ui";

interface CreationEmptyProps {
  className?: string;
}

export function CreationEmpty({ className }: CreationEmptyProps) {
  const t = useTranslations("dashboard.myCreations.empty");
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const playPromise = video.play();

    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          console.log("✅ Empty state demo video playing");
        })
        .catch((error) => {
          console.error("❌ Auto-play failed:", error);
        });
    }

    video.addEventListener("loadeddata", () => {
      console.log("✅ Empty state video loaded, duration:", video.duration);
    });

    video.addEventListener("error", () => {
      console.error("❌ Video error:", video.error?.message);
    });

    return () => {
      video.pause();
    };
  }, []);

  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center py-16 px-4",
        className
      )}
    >
      {/* 演示视频 */}
      <div className="w-full max-w-2xl aspect-video rounded-xl overflow-hidden bg-zinc-900 border border-zinc-800 mb-6">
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
      </div>

      {/* 图标 */}
      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-muted">
        <Film className="h-10 w-10 text-muted-foreground" />
      </div>

      <h3 className="mt-4 text-lg font-semibold">{t("title")}</h3>
      <p className="mt-2 text-center text-sm text-muted-foreground max-w-sm">
        {t("description")}
      </p>

      {/* Optional CTA button */}
      {/* <Link href="/image-to-video">
        <Button className="mt-4">
          Start Creating
        </Button>
      </Link> */}
    </div>
  );
}
