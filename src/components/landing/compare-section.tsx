"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Check, X, Zap } from "lucide-react";

import { BlurFade } from "@/components/magicui/blur-fade";
import { cn } from "@/components/ui";

/**
 * Compare Section - 功能对比
 *
 * 设计目标：突出NanoVideo的核心优势
 */

interface CompareItem {
  feature: string;
  seedance: string | boolean;
  others: string | boolean;
  highlight?: boolean;
}

const compareData: CompareItem[] = [
  {
    feature: "AI Model",
    seedance: "NanoVideo",
    others: "Legacy models",
    highlight: true,
  },
  {
    feature: "Video Quality",
    seedance: "Up to 1080P",
    others: "720P limited",
    highlight: true,
  },
  {
    feature: "Audio Generation",
    seedance: true,
    others: false,
    highlight: true,
  },
  {
    feature: "Aspect Ratios",
    seedance: "16:9, 9:16, 1:1, 4:3, 21:9",
    others: "Limited formats",
    highlight: true,
  },
  {
    feature: "Video Length",
    seedance: "Up to 12 seconds",
    others: "5-8 seconds",
  },
  {
    feature: "Learning Curve",
    seedance: "Zero - Chat with AI",
    others: "Complex editing",
  },
  {
    feature: "Pricing",
    seedance: "Free to try • No card required",
    others: "Paid subscription",
    highlight: false,
  },
];

export function CompareSection() {
  const t = useTranslations("Compare");

  return (
    <section className="relative py-24 md:py-32 bg-muted/30">
      {/* 背景装饰 */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-muted/30 via-muted/10 to-muted/30" />
      </div>

      <div className="container mx-auto px-4">
        <BlurFade inView>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-6xl mx-auto"
          >
            {/* 标题 */}
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
                {t("title")}
              </h2>
              <p className="text-lg text-gray-400 max-w-2xl mx-auto">
                {t("description")}
              </p>
            </div>

            {/* 对比表格 */}
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-4 px-6 text-sm font-semibold text-gray-400">
                      Feature
                    </th>
                    <th className="py-4 px-6 text-center text-lg font-bold bg-gradient-to-r from-purple-500 to-pink-500 text-white">
                      {t("seedance")}
                    </th>
                    <th className="text-center py-4 px-6 text-sm font-semibold text-gray-400">
                      {t("others")}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {compareData.map((item, index) => (
                    <tr
                      key={item.feature}
                      className={cn(
                        "border-b border-border hover:bg-muted/50 transition-colors",
                        item.highlight && "bg-purple-500/5 hover:bg-purple-500/10"
                      )}
                    >
                      <td className="py-4 px-6 font-medium text-gray-200">
                        <div className="flex items-center gap-2">
                          {item.highlight && <Zap className="h-4 w-4 text-purple-400" />}
                          {item.feature}
                        </div>
                      </td>
                      <td className={cn(
                        "py-4 px-6 text-center font-medium",
                        item.highlight ? "text-purple-300" : "text-gray-400"
                      )}>
                        {typeof item.seedance === "boolean" ? (
                          <Check className="inline-block h-5 w-5 text-green-500 mx-auto" />
                        ) : (
                          <span className="text-sm">{item.seedance as string}</span>
                        )}
                      </td>
                      <td className="py-4 px-6 text-center text-gray-400">
                        {typeof item.others === "boolean" ? (
                          <X className="inline-block h-5 w-5 text-red-500 mx-auto" />
                        ) : (
                          <span className="text-sm">{item.others as string}</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* 底部说明 */}
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="text-center text-sm text-gray-500 mt-8"
            >
              {t("note")}
            </motion.p>
          </motion.div>
        </BlurFade>
      </div>
    </section>
  );
}
