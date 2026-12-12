import type { Metadata } from "next";
import { LocaleLink } from "@/i18n/navigation";
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/config/i18n-config";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "About NanoVideo - Independent AI Video Platform",
  description:
    "Learn about NanoVideo, an independent AI video platform integrating multiple third-party models (Sora 2, Veo 3.1, Seedance, Wan). Our mission, and vision for the future of video creation.",
  alternates: {
    canonical: "/about",
  },
};

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const t = await getTranslations("About");
  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="border-b border-border">
        <div className="container mx-auto px-4 py-16 md:py-24">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
              {t("title")}
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {t("subtitle")}
            </p>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-3xl mx-auto space-y-8">
          <div>
            <h2 className="text-2xl font-bold mb-4">{t("mission.title")}</h2>
            <p className="text-muted-foreground leading-relaxed">
              {t("mission.paragraph1")}
            </p>
            <p className="text-muted-foreground leading-relaxed mt-4">
              {t("mission.paragraph2")}
            </p>
          </div>

          <hr className="border-border" />

          {/* What Makes Us Different */}
          <div>
            <h2 className="text-2xl font-bold mb-4">
              {t("differentiators.title")}
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="p-6 rounded-xl border border-border">
                <h3 className="font-semibold mb-2">🎬 {t("differentiators.videoArena.title")}</h3>
                <p className="text-sm text-muted-foreground">
                  {t("differentiators.videoArena.description")}
                </p>
              </div>
              <div className="p-6 rounded-xl border border-border">
                <h3 className="font-semibold mb-2">🔊 {t("differentiators.nativeAudio.title")}</h3>
                <p className="text-sm text-muted-foreground">
                  {t("differentiators.nativeAudio.description")}
                </p>
              </div>
              <div className="p-6 rounded-xl border border-border">
                <h3 className="font-semibold mb-2">🎥 {t("differentiators.multiShot.title")}</h3>
                <p className="text-sm text-muted-foreground">
                  {t("differentiators.multiShot.description")}
                </p>
              </div>
              <div className="p-6 rounded-xl border border-border">
                <h3 className="font-semibold mb-2">💰 {t("differentiators.pricing.title")}</h3>
                <p className="text-sm text-muted-foreground">
                  {t("differentiators.pricing.description")}
                </p>
              </div>
            </div>
          </div>

          <hr className="border-border" />

          {/* Stats */}
          <div>
            <h2 className="text-2xl font-bold mb-6">{t("stats.title")}</h2>
            <div className="grid grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-3xl font-bold text-primary">24</div>
                <div className="text-sm text-muted-foreground mt-1">
                  {t("stats.credits")}
                </div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary">1080p</div>
                <div className="text-sm text-muted-foreground mt-1">
                  {t("stats.resolution")}
                </div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary">4+</div>
                <div className="text-sm text-muted-foreground mt-1">
                  {t("stats.ranking")}
                </div>
              </div>
            </div>
          </div>

          <hr className="border-border" />

          {/* CTA */}
          <div className="text-center py-8">
            <h2 className="text-2xl font-bold mb-4">{t("cta.title")}</h2>
            <p className="text-muted-foreground mb-6">
              {t("cta.description")}
            </p>
            <div className="flex items-center justify-center gap-4">
              <LocaleLink
                href="/"
                className="px-6 py-3 rounded-lg bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors"
              >
                {t("cta.startButton")}
              </LocaleLink>
              <LocaleLink
                href="/pricing"
                className="px-6 py-3 rounded-lg border border-border font-medium hover:bg-muted/50 transition-colors"
              >
                {t("cta.pricingButton")}
              </LocaleLink>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
