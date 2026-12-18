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
    <span className={`inline-flex items-center gap-2.5 font-bold tracking-tight ${className}`}>
      {variant !== "text-only" && (
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-sm ring-2 ring-primary/15">
          <Home className="h-4 w-4" />
        </span>
      )}
      {variant !== "icon-only" && (
        <span className="text-[17px] font-extrabold tracking-tight text-foreground">
          AI Room <span className="text-primary">Design</span>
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
