import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DESIGN_STYLES } from "@/config/room-presets";

export const metadata: Metadata = {
  title: "12+ AI Interior & Landscape Design Styles | AI Room Design Pro",
  description:
    "Explore 12 curated AI room and landscape design styles including Modern Minimalist, Japandi, Scandinavian, Mid-Century Modern, Modern Patio, Tropical Resort, and Xeriscape.",
  alternates: { canonical: "https://airoomdesign.pro/room-styles" },
};

export default function RoomStylesPage() {
  return (
    <div className="container mx-auto px-4 py-14">
      <div className="mx-auto mb-12 max-w-2xl text-center">
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
          12+ AI Interior &amp; Landscape Design Styles
        </h1>
        <p className="mt-3 text-muted-foreground">
          Every preset is engineered for realistic architectural lighting, material texture, and
          structure preservation across indoor rooms and outdoor yards.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {DESIGN_STYLES.map((st) => (
          <div
            key={st.id}
            className="flex flex-col justify-between rounded-2xl border border-border/70 bg-card p-5"
          >
            <div>
              <div className={`mb-4 h-28 w-full rounded-xl bg-gradient-to-br ${st.swatch}`} />
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-foreground">{st.name}</h2>
                <span className="rounded-full bg-muted px-2.5 py-0.5 text-[11px] font-medium capitalize text-muted-foreground">
                  {st.modes.join(" · ")}
                </span>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">{st.tagline}</p>
            </div>
            <Link
              href={st.modes.includes("landscape") && !st.modes.includes("room") ? "/ai-landscape-design" : "/"}
              className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-emerald-500 hover:underline"
            >
              Try {st.name} now <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
