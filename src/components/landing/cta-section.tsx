"use client";

import { ArrowRight, Check, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";

import { BlurFade } from "@/components/magicui/blur-fade";
import { ShimmerButton } from "@/components/magicui/shimmer-button";
import { BorderBeam } from "@/components/magicui/border-beam";
import { LocaleLink } from "@/i18n/navigation";
import { cn } from "@/components/ui";

/**
 * CTA Section - 行动号召区域
 */

// 优势列表
const benefits = [
  { icon: Check, text: "Free starter credits on signup — no card required" },
  { icon: Check, text: "One-time credit packs from $14.90 — no forced subscription" },
  { icon: Check, text: "Failed generations automatically refunded in full" },
];

export function CTASection() {
  const t = useTranslations("CTA");

  return (
    <section className="relative py-24 md:py-32 overflow-hidden bg-[#0A0A0F]">
      {/* 背景装饰 - Fast3D 深色风格 */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0F] via-[#0F0F1A] to-[#0A0A0F]" />
      </div>

      <div className="container mx-auto px-4">
        <div className="relative max-w-6xl mx-auto">
          {/* 主要 CTA 卡片 - Fast3D 风格 */}
          <BlurFade inView>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative rounded-3xl border border-white/10 bg-[#12121A]/50 backdrop-blur-xl overflow-hidden"
            >
              {/* 边框光效 */}
              <BorderBeam
                size={400}
                duration={12}
                anchor={90}
                borderWidth={1}
                colorFrom="#8B5CF6"
                colorTo="#EC4899"
              />

              {/* 顶部渐变装饰 */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#8B5CF6] via-[#EC4899] to-[#06B6D4]" />

              <div className="grid md:grid-cols-2 gap-8 p-8 md:p-12">
                {/* 左侧: 内容 */}
                <div className="space-y-6">
                  {/* 徽章 - Fast3D 风格 */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#8B5CF6]/10 border border-[#8B5CF6]/20"
                  >
                    <Sparkles className="h-4 w-4 text-[#A78BFA]" />
                    <span className="text-sm font-medium text-[#A78BFA]">
                      {t("badge")}
                    </span>
                  </motion.div>

                  {/* 标题 */}
                  <h2 className="text-3xl md:text-4xl font-bold text-white">
                    {t("title")}
                    <span className="block bg-gradient-to-r from-[#8B5CF6] via-[#EC4899] to-[#06B6D4] bg-clip-text text-transparent mt-2">
                      {t("subtitle")}
                    </span>
                  </h2>

                  {/* 描述 */}
                  <p className="text-lg text-gray-400">
                    {t("description")}
                  </p>

                  {/* 优势列表 */}
                  <ul className="space-y-3">
                    {benefits.map((benefit, index) => {
                      const Icon = benefit.icon;
                      return (
                        <motion.li
                          key={benefit.text}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: index * 0.1 }}
                          className="flex items-center gap-3 text-gray-300 text-sm sm:text-base"
                        >
                          <Icon className={cn("h-5 w-5 shrink-0", "text-[#8B5CF6]")} />
                          <span>{benefit.text}</span>
                        </motion.li>
                      );
                    })}
                  </ul>

                  {/* CTA 按钮组 (Real navigation links — fixed dead buttons) */}
                  <div className="flex flex-wrap gap-4 pt-4">
                    <LocaleLink href="/text-to-video">
                      <ShimmerButton
                        shimmerColor="#ffffff"
                        shimmerSize="0.05em"
                        shimmerDuration="3s"
                        borderRadius="100px"
                        background="linear-gradient(135deg, #8B5CF6 0%, #EC4899 100%)"
                        className="px-8 py-3 text-base font-medium shadow-lg shadow-[#8B5CF6]/25"
                      >
                        {t("getStarted")}
                        <ArrowRight className="ml-2 h-5 w-5" />
                      </ShimmerButton>
                    </LocaleLink>

                    <LocaleLink
                      href="/models"
                      className="inline-flex items-center px-6 py-3 text-base font-medium rounded-full border border-white/20 bg-white/5 backdrop-blur-sm hover:bg-white/10 transition-all text-white"
                    >
                      Explore All 10 Models
                    </LocaleLink>
                  </div>
                </div>

                {/* 右侧: 真实 AI 样本视频预览卡片 */}
                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="relative flex items-center"
                >
                  <div className="absolute -top-8 -right-8 w-48 h-48 bg-gradient-to-br from-[#8B5CF6]/20 via-[#EC4899]/20 to-[#06B6D4]/20 rounded-full blur-3xl -z-10" />
                  <div className="relative w-full rounded-2xl border border-white/10 bg-[#0A0A0F] overflow-hidden shadow-2xl">
                    <video
                      src="/videos/examples/cinematic-mountain.mp4"
                      poster="/videos/examples/cinematic-mountain-poster.jpg"
                      controls
                      muted
                      loop
                      playsInline
                      preload="none"
                      className="w-full aspect-video object-cover bg-black"
                    />
                    <div className="p-4 flex items-center justify-between gap-3 bg-[#0A0A0F]/90 border-t border-white/10">
                      <div className="text-xs text-zinc-400">
                        <span className="font-semibold text-white">One Balance</span> · Happy Wan,
                        Gemini Omni, Veo 3.1, Wan 3.0 &amp; more
                      </div>
                      <LocaleLink
                        href="/pricing"
                        className="text-xs font-semibold text-violet-300 hover:text-violet-200 shrink-0"
                      >
                        Pricing →
                      </LocaleLink>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </BlurFade>
        </div>
      </div>
    </section>
  );
}
