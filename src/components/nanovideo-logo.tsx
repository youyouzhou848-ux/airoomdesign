/**
 * NanoVideo Logo Component
 * 用于导航栏和页眉的品牌标识
 * 炫酷渐变文字设计
 */

import Image from "next/image";
import Link from "next/link";

interface LogoProps {
  className?: string;
  width?: number;
  height?: number;
  variant?: "full" | "icon-only" | "text-only";
  href?: string;
}

export function NanoVideoLogo({
  className,
  height = 40,
  variant = "full",
  href,
}: LogoProps) {
  // Note: The href parameter is deprecated and not used to avoid nested <a> tags.
  // Always wrap this component with your own <Link> component when needed.

  return (
    <div className={`flex items-center gap-3 ${className || ""}`}>
      {/* Decorative Dot */}
      <div className="relative flex-shrink-0">
        <div
          className="w-2 h-2 rounded-full animate-pulse"
          style={{
            background: "linear-gradient(135deg, #8A2BE2 0%, #FF69B4 100%)",
            boxShadow: "0 0 12px rgba(138, 43, 226, 0.6), 0 0 24px rgba(255, 105, 180, 0.4)",
          }}
        />
        <div
          className="absolute inset-0 w-2 h-2 rounded-full animate-ping"
          style={{
            background: "linear-gradient(135deg, #8A2BE2 0%, #FF69B4 100%)",
            opacity: "0.5",
          }}
        />
      </div>

      {/* Logo Text */}
      <div className="flex flex-col">
        {/* Main Brand Name - NanoVideo */}
        <div className="flex items-baseline gap-0.5">
          <span
            className="text-2xl font-black tracking-tight leading-none transition-all duration-300"
            style={{
              background: "linear-gradient(135deg, #7B2CBF 0%, #9D4EDD 50%, #C77DFF 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              filter: "drop-shadow(0 2px 8px rgba(123, 44, 191, 0.3))",
            }}
          >
            Nano
          </span>
          <span
            className="text-2xl font-black tracking-tight leading-none transition-all duration-300"
            style={{
              background: "linear-gradient(135deg, #FF1493 0%, #FF69B4 50%, #FFB6C1 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              filter: "drop-shadow(0 2px 8px rgba(255, 20, 147, 0.3))",
            }}
          >
            Video
          </span>
          {/* Sparkle Effect */}
          <span className="text-xs ml-1" style={{ animation: "sparkle 2s ease-in-out infinite" }}>✨</span>
        </div>

        {/* Tagline - AI VIDEO GENERATOR */}
        {variant === "full" && (
          <div className="flex items-center gap-1.5 mt-1">
            <div
              className="h-px w-4"
              style={{
                background: "linear-gradient(90deg, transparent, #C8A2C8)",
              }}
            />
            <span
              className="text-[9px] font-bold tracking-[0.2em] uppercase leading-none transition-all duration-300"
              style={{
                background: "linear-gradient(90deg, #C8A2C8 0%, #FF69B4 50%, #FFC0CB 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                letterSpacing: "0.15em",
              }}
            >
            AI POWERED
            </span>
            <div
              className="h-px w-4"
              style={{
                background: "linear-gradient(90deg, #FFC0CB, transparent)",
              }}
            />
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes sparkle {
          0%, 100% {
            opacity: 0.3;
            transform: scale(0.8);
          }
          50% {
            opacity: 1;
            transform: scale(1.2);
          }
        }
      `}</style>
    </div>
  );
}

/**
 * 简化版 Logo - 仅用于空间受限的地方
 */
export function NanoVideoLogoSimple({
  className,
  width = 120,
  height = 30,
}: Omit<LogoProps, "variant" | "href">) {
  return (
    <NanoVideoLogo
      className={className}
      width={width}
      height={height}
      variant="text-only"
    />
  );
}
