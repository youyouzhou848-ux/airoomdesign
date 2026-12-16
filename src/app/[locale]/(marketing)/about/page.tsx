import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { LocaleLink } from "@/i18n/navigation";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "About AI Room Design Pro — AI Interior & Landscape Redesign Studio",
  description:
    "Learn about AI Room Design Pro (airoomdesign.pro), an independent AI interior design, backyard landscape, and virtual staging platform powered by one-time credit packs.",
  alternates: {
    canonical: "https://www.airoomdesign.pro/about",
  },
};

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <div className="min-h-screen bg-background text-foreground">
      <section className="border-b border-border/60">
        <div className="container mx-auto px-4 py-16 md:py-24">
          <div className="mx-auto max-w-3xl space-y-4 text-center">
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
              About AI Room Design Pro
            </h1>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              An independent AI architectural visualization studio helping homeowners, real estate agents, and designers transform room and yard photos in seconds.
            </p>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-16">
        <div className="mx-auto max-w-3xl space-y-10">
          <div className="space-y-4">
            <h2 className="text-2xl font-bold">Our Mission</h2>
            <p className="leading-relaxed text-muted-foreground">
              Remodeling a living room, staging an empty MLS listing, or planning a backyard makeover should not require expensive $29/month auto-renewing subscriptions or weeks of waiting for 3D renders.
            </p>
            <p className="leading-relaxed text-muted-foreground">
              AI Room Design Pro (airoomdesign.pro) delivers studio-grade interior redesign, landscape &amp; backyard design, virtual staging, and exterior curb appeal previews using simple one-time credit packs ($14.90 Starter Pack / $39.90 Standard Pack / $99.90 Pro Studio Pack, valid for 365 days).
            </p>
          </div>

          <hr className="border-border" />

          <div className="space-y-4">
            <h2 className="text-2xl font-bold">AI Technology &amp; Independence</h2>
            <p className="leading-relaxed text-muted-foreground">
              AI Room Design Pro integrates leading third-party AI image generation models—including Nano Banana 2 (Gemini Image), GPT Image, and Flux Kontext Pro—via encrypted APIs. AI Room Design Pro is an independent software platform and is not affiliated with, endorsed by, or sponsored by Google, OpenAI, or Black Forest Labs.
            </p>
          </div>

          <hr className="border-border" />

          <div className="space-y-4">
            <h2 className="text-2xl font-bold">Contact &amp; Support</h2>
            <p className="leading-relaxed text-muted-foreground">
              Have questions about credit packs, commercial usage rights, or refunds? Reach us anytime at{" "}
              <a
                href="mailto:youyouzhou848@gmail.com"
                className="font-medium text-foreground underline underline-offset-4 hover:text-emerald-500"
              >
                youyouzhou848@gmail.com
              </a>
              .
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <LocaleLink
              href="/"
              className="rounded-xl bg-emerald-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-500"
            >
              Try AI Room Design Studio
            </LocaleLink>
            <LocaleLink
              href="/pricing"
              className="rounded-xl border border-border px-6 py-3 text-sm font-semibold transition-colors hover:bg-muted/50"
            >
              View Credit Packs
            </LocaleLink>
          </div>
        </div>
      </section>
    </div>
  );
}
