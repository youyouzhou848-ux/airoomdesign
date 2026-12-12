"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { BlurFade } from "@/components/magicui/blur-fade";

interface FAQItem {
  questionKey: string;
  answerKey: string;
}

const faqData: FAQItem[] = [
  {
    questionKey: "whatIs.question",
    answerKey: "whatIs.answer",
  },
  {
    questionKey: "howToUse.question",
    answerKey: "howToUse.answer",
  },
  {
    questionKey: "aiModels.question",
    answerKey: "aiModels.answer",
  },
  {
    questionKey: "pricing.question",
    answerKey: "pricing.answer",
  },
  {
    questionKey: "quality.question",
    answerKey: "quality.answer",
  },
  {
    questionKey: "commercial.question",
    answerKey: "commercial.answer",
  },
];

export function FAQSection() {
  const t = useTranslations("FAQ");

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqData.map((item) => ({
      "@type": "Question",
      name: t(item.questionKey),
      acceptedAnswer: {
        "@type": "Answer",
        text: t(item.answerKey),
      },
    })),
  };

  return (
    <section className="py-24 md:py-32 bg-muted/30">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          {/* 标题 */}
          <BlurFade inView>
            <div className="text-center mb-16">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-3xl md:text-4xl font-bold mb-4"
              >
                {t("title")}
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-lg text-muted-foreground"
              >
                {t("subtitle")}
              </motion.p>
            </div>
          </BlurFade>

          {/* FAQ 列表 */}
          <BlurFade delay={0.2} inView>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <Accordion type="single" collapsible className="space-y-4">
                {faqData.map((item, index) => (
                  <motion.div
                    key={item.questionKey}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 * index }}
                  >
                    <AccordionItem
                      value={`faq-${index}`}
                      className="px-6 rounded-2xl border border-border bg-background/50 backdrop-blur-sm hover:border-primary/30 transition-colors"
                    >
                      <AccordionTrigger className="text-left hover:no-underline cursor-pointer">
                        <span className="flex items-center gap-3">
                          <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary text-sm font-medium">
                            {index + 1}
                          </span>
                          <span>{t(item.questionKey)}</span>
                        </span>
                      </AccordionTrigger>
                      <AccordionContent className="pl-11 text-muted-foreground">
                        {t(item.answerKey)}
                      </AccordionContent>
                    </AccordionItem>
                  </motion.div>
                ))}
              </Accordion>
            </motion.div>
          </BlurFade>

          {/* 底部提示 - 极光紫幻风 */}
          <BlurFade delay={0.4} inView>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="text-center mt-12 p-6 rounded-2xl bg-gradient-to-r from-[#8B5CF6]/10 via-[#EC4899]/10 to-[#06B6D4]/10 border border-[#8B5CF6]/20"
            >
              <p className="text-muted-foreground">
                {t("contact")}
                <a
                  href="mailto:support@nanovideo.ai"
                  className="text-transparent bg-gradient-to-r from-[#7C3AED] to-[#EC4899] bg-clip-text hover:underline mx-1 font-medium"
                >
                  support@nanovideo.ai
                </a>
              </p>
            </motion.div>
          </BlurFade>
        </div>
      </div>
    </section>
  );
}
