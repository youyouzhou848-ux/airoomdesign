import Link from "next/link";
import { Home } from "lucide-react";

interface LogoProps {
  variant?: "icon-only" | "text-only" | "icon-text";
  width?: number;
  height?: number;
  href?: string;
  className?: string;
}

export function NanoVideoLogo({
  variant = "icon-text",
  href,
  className = "",
}: LogoProps) {
  const inner = (
    <span className={`inline-flex items-center gap-2 font-bold tracking-tight ${className}`}>
      {variant !== "text-only" && (
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-sm">
          <Home className="h-4 w-4" />
        </span>
      )}
      {variant !== "icon-only" && (
        <span className="text-lg font-extrabold tracking-tight text-foreground">
          AI<span className="text-emerald-500">RoomDesign</span>
          <span className="ml-1 rounded bg-emerald-500/15 px-1.5 py-0.5 text-[10px] font-semibold uppercase text-emerald-500">
            Pro
          </span>
        </span>
      )}
    </span>
  );

  if (href) {
    return (
      <Link href={href} className="inline-flex items-center no-underline">
        {inner}
      </Link>
    );
  }
  return inner;
}
