import type { Metadata } from "next";
import { DesignLandingPage } from "@/components/room/design-landing-page";
import { TOOL_LANDINGS } from "@/config/tool-landings";

export function buildToolLandingMetadata(slug: string): Metadata {
  const cfg = TOOL_LANDINGS[slug];
  return {
    title: cfg.seoTitle,
    description: cfg.seoDescription,
    alternates: {
      canonical: `https://www.airoomdesign.pro/${cfg.slug}`,
    },
  };
}

export function ConfiguredToolLandingPage({ slug }: { slug: string }) {
  const cfg = TOOL_LANDINGS[slug];
  return (
    <DesignLandingPage
      mode={cfg.mode}
      initialSpaceType={cfg.initialSpaceType}
      initialCustomPrompt={cfg.initialCustomPrompt}
      pageUrl={`https://www.airoomdesign.pro/${cfg.slug}`}
      breadcrumbLabel={cfg.breadcrumbLabel}
      badge={cfg.badge}
      h1={cfg.h1}
      lead={cfg.lead}
      directAnswer={cfg.directAnswer}
      useCases={cfg.useCases}
      faqs={cfg.faqs}
    />
  );
}
