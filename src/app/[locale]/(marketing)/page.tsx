import dynamic from "next/dynamic";
import { HeroSection } from "@/components/landing/hero-section";
import { ModelHubSection } from "@/components/landing/model-hub-section";
import { Fast3DPricingWrapper } from "@/components/pricing/fast3d-pricing-wrapper";

import type { Locale } from "@/config/i18n-config";
import { getTranslations } from "next-intl/server";
import { getCurrentUser } from "@/lib/auth";
import type { CreditsDictionary } from "@/hooks/use-credit-packages";
import { siteConfig } from "@/config/site";

// Lazy-load below-the-fold client sections to speed up initial LCP & hydration
const ShowcaseSection = dynamic(
  () => import("@/components/landing/ShowcaseSection").then((m) => m.ShowcaseSection),
  { ssr: true }
);
const FeaturesSection = dynamic(
  () => import("@/components/landing/features-section").then((m) => m.FeaturesSection),
  { ssr: true }
);
const HowItWorks = dynamic(
  () => import("@/components/landing/how-it-works-section").then((m) => m.HowItWorks),
  { ssr: true }
);
const CTASection = dynamic(
  () => import("@/components/landing/cta-section").then((m) => m.CTASection),
  { ssr: true }
);
const FAQSection = dynamic(
  () => import("@/components/landing/faq-section").then((m) => m.FAQSection),
  { ssr: true }
);

interface HomePageProps {
  params: Promise<{
    locale: Locale;
  }>;
}

export default async function HomePage({ params }: HomePageProps) {
  await params;
  const user = await getCurrentUser();

  // Get translations
  const t = await getTranslations();
  const dictCredits = t.raw("Credits") as CreditsDictionary;

  const homepageJsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
      logo: `${siteConfig.url}/logo.svg`,
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: "NanoVideo AI Video Generator",
      applicationCategory: "MultimediaApplication",
      operatingSystem: "Web",
      url: siteConfig.url,
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
      description:
        "All-in-one AI video generator supporting Happy Wan 1.0, Gemini Omni 1.2 Flash, Veo 3.1, Wan 3.0, Seedance 2.5, Kling 4.0 and Sora 2 from one credit balance.",
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homepageJsonLd) }}
      />
      <HeroSection />
      <ModelHubSection />
      <ShowcaseSection />
      <FeaturesSection />
      <HowItWorks />
      <Fast3DPricingWrapper userId={user?.id} dictCredits={dictCredits} />
      <CTASection />
      <FAQSection />
    </>
  );
}
