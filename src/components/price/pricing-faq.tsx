"use client";

import Balancer from "react-wrap-balancer";
import { useTranslations, useLocale } from "next-intl";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

import { priceFaqDataMap } from "@/config/price/price-faq-data";

export function PricingFaq() {
  const t = useTranslations("PricingFaq");
  const locale = useLocale();
  const pricingFaqData = priceFaqDataMap[locale] ?? priceFaqDataMap.en ?? [];

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: pricingFaqData.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <section className="w-full py-10 md:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <div className="container mx-auto max-w-3xl px-4">
        <div className="mb-10 space-y-3 text-center">
          <h2 className="font-heading text-center text-3xl md:text-4xl font-bold tracking-tight text-white">
            <Balancer>{t("faq")}</Balancer>
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 max-w-xl mx-auto">
            <Balancer>{t("faq_detail")}</Balancer>
          </p>
        </div>

        <Accordion type="single" collapsible className="w-full space-y-3">
          {pricingFaqData.map((faqItem, idx) => (
            <AccordionItem
              key={faqItem.id}
              value={faqItem.id}
              className="rounded-2xl border border-white/10 bg-[#101018]/85 px-6 hover:border-violet-400/35 transition-colors"
            >
              <AccordionTrigger className="text-left text-sm sm:text-base font-medium text-white hover:no-underline py-4">
                <span className="flex items-center gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-violet-500/15 text-xs font-semibold text-violet-300">
                    {idx + 1}
                  </span>
                  <span>{faqItem.question}</span>
                </span>
              </AccordionTrigger>
              <AccordionContent className="pl-9 pb-4 text-sm text-zinc-400 leading-relaxed">
                {faqItem.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
