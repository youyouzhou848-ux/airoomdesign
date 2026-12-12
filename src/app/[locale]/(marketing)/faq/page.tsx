import type { Metadata } from "next";
import { ChevronDown, ChevronRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/config/i18n-config";
import { LocaleLink } from "@/i18n/navigation";
import { siteConfig } from "@/config/site";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "FAQ — Frequently Asked Questions",
  description:
    "Find answers to common questions about NanoVideo AI video generator — Happy Wan 1.0, Gemini Omni 1.2 Flash, Veo 3.1, credits, pricing, refunds, and commercial rights.",
  keywords: [
    "NanoVideo FAQ",
    "AI video generator questions",
    "NanoVideo pricing FAQ",
    "AI video credits refund",
  ],
  alternates: {
    canonical: "/faq",
  },
};

export default async function FAQPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const t = await getTranslations("Faq");

  const faqCategories = [
    {
      title: t("categories.0.title"),
      items: [
        {
          q: t("categories.0.items.0.q"),
          a: t("categories.0.items.0.a"),
        },
        {
          q: t("categories.0.items.1.q"),
          a: t("categories.0.items.1.a"),
        },
        {
          q: t("categories.0.items.2.q"),
          a: t("categories.0.items.2.a"),
        },
        {
          q: t("categories.0.items.3.q"),
          a: t("categories.0.items.3.a"),
        },
      ],
    },
    {
      title: t("categories.1.title"),
      items: [
        {
          q: t("categories.1.items.0.q"),
          a: t("categories.1.items.0.a"),
        },
        {
          q: t("categories.1.items.1.q"),
          a: t("categories.1.items.1.a"),
        },
        {
          q: t("categories.1.items.2.q"),
          a: t("categories.1.items.2.a"),
        },
        {
          q: t("categories.1.items.3.q"),
          a: t("categories.1.items.3.a"),
        },
        {
          q: t("categories.1.items.4.q"),
          a: t("categories.1.items.4.a"),
        },
      ],
    },
    {
      title: t("categories.2.title"),
      items: [
        {
          q: t("categories.2.items.0.q"),
          a: t("categories.2.items.0.a"),
        },
        {
          q: t("categories.2.items.1.q"),
          a: t("categories.2.items.1.a"),
        },
        {
          q: t("categories.2.items.2.q"),
          a: t("categories.2.items.2.a"),
        },
        {
          q: t("categories.2.items.3.q"),
          a: t("categories.2.items.3.a"),
        },
        {
          q: t("categories.2.items.4.q"),
          a: t("categories.2.items.4.a"),
        },
      ],
    },
    {
      title: t("categories.3.title"),
      items: [
        {
          q: t("categories.3.items.0.q"),
          a: t("categories.3.items.0.a"),
        },
        {
          q: t("categories.3.items.1.q"),
          a: t("categories.3.items.1.a"),
        },
        {
          q: t("categories.3.items.2.q"),
          a: t("categories.3.items.2.a"),
        },
        {
          q: t("categories.3.items.3.q"),
          a: t("categories.3.items.3.a"),
        },
      ],
    },
  ];

  // JSON-LD structured data for FAQ
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqCategories.flatMap((cat) =>
      cat.items.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.a,
        },
      }))
    ),
  };
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
      { "@type": "ListItem", position: 2, name: "FAQ", item: `${siteConfig.url}/faq` },
    ],
  };

  return (
    <div className="min-h-screen bg-[#07070B] text-white">
      {/* JSON-LD for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([breadcrumbJsonLd, faqJsonLd]) }}
      />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-[260px] w-[620px] rounded-full bg-gradient-to-r from-violet-600/20 via-fuchsia-500/15 to-cyan-500/20 blur-3xl -z-10" />
        <div className="container mx-auto px-4 py-14 md:py-20">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center justify-center gap-1.5 text-xs text-zinc-400"
            >
              <LocaleLink href="/" className="hover:text-white transition-colors">
                Home
              </LocaleLink>
              <ChevronRight className="h-3.5 w-3.5 text-zinc-600" />
              <span className="text-zinc-200 font-medium">FAQ</span>
            </nav>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white">
              {t("title")}
            </h1>
            <p className="text-base md:text-lg text-zinc-400">
              {t("subtitle")}
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Sections */}
      <section className="container mx-auto px-4 py-14">
        <div className="max-w-3xl mx-auto space-y-12">
          {faqCategories.map((category) => (
            <div key={category.title}>
              <h2 className="text-2xl font-bold text-white mb-5">{category.title}</h2>
              <div className="space-y-3">
                {category.items.map((item, idx) => (
                  <details
                    key={idx}
                    className="group rounded-2xl border border-white/10 bg-[#101018]/85 hover:border-violet-400/35 transition-colors"
                  >
                    <summary className="flex items-center justify-between cursor-pointer px-5 py-4 list-none">
                      <span className="font-medium text-sm sm:text-base text-white pr-4">
                        {item.q}
                      </span>
                      <ChevronDown className="h-4 w-4 text-zinc-400 shrink-0 transition-transform group-open:rotate-180" />
                    </summary>
                    <div className="px-5 pb-5 text-sm text-zinc-400 leading-relaxed border-t border-white/10 pt-4">
                      {item.a}
                    </div>
                  </details>
                ))}
              </div>
            </div>
          ))}

          {/* CTA */}
          <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-violet-600/15 via-[#101018] to-fuchsia-600/15 p-8 text-center">
            <h3 className="text-xl font-bold text-white mb-2">
              {t("cta.title")}
            </h3>
            <p className="text-sm text-zinc-400 mb-5 max-w-md mx-auto">
              {t("cta.description")}
            </p>
            <a
              href="mailto:support@nanovideo.ai"
              className="inline-flex items-center px-6 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-500 text-white text-sm font-semibold hover:brightness-110 transition-all"
            >
              {t("cta.button")}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
