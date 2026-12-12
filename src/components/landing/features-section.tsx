"use client";

import { Video, Image, Wand2, Zap, Shield, Clock } from "lucide-react";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";

import { BlurFade } from "@/components/magicui/blur-fade";
import { ShimmerButton } from "@/components/magicui/shimmer-button";
import { cn } from "@/components/ui";

/**
 * Features Section - 特性展示
 *
 * 设计模式: Alternating Feature Cards
 * - 交替布局（左右交替）
 * - 简洁的卡片设计
 * - 参考 Linear/Vercel 风格
 */

// 特性数据 - 极光紫幻风配色
const features = [
  {
    icon: Video,
    titleKey: "textToVideo.title",
    descKey: "textToVideo.description",
    gradient: "from-[#06B6D4] to-[#8B5CF6]",
    image: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=600&q=80",
  },
  {
    icon: Image,
    titleKey: "imageToVideo.title",
    descKey: "imageToVideo.description",
    gradient: "from-[#8B5CF6] to-[#EC4899]",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&q=80",
  },
  {
    icon: Wand2,
    titleKey: "enhancement.title",
    descKey: "enhancement.description",
    gradient: "from-[#EC4899] to-[#F472B6]",
    image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=600&q=80",
  },
];

// 核心优势数据 - 极光紫幻风配色
const benefits = [
  {
    icon: Zap,
    titleKey: "fast.title",
    descKey: "fast.description",
    color: "text-[#F472B6]",
    bgColor: "bg-[#EC4899]/10",
  },
  {
    icon: Shield,
    titleKey: "secure.title",
    descKey: "secure.description",
    color: "text-[#06B6D4]",
    bgColor: "bg-[#06B6D4]/10",
  },
  {
    icon: Clock,
    titleKey: "realtime.title",
    descKey: "realtime.description",
    color: "text-[#A78BFA]",
    bgColor: "bg-[#8B5CF6]/10",
  },
];

export function FeaturesSection() {
  const t = useTranslations("Features");

  return (
    <section className="relative py-24 md:py-32 overflow-hidden bg-[#0A0A0F]">
      {/* 背景装饰 - Fast3D 风格：深色渐变 */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0F] via-[#0F0F1A] to-[#0A0A0F]" />
      </div>

      <div className="container mx-auto px-4">
        {/* 区域标题 - Fast3D 风格：简洁、居中 */}
        <BlurFade inView>
          <div className="text-center max-w-3xl mx-auto mb-20">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-4xl md:text-5xl font-bold mb-4 text-white"
            >
              {t("title")}
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-lg text-gray-400 max-w-2xl mx-auto"
            >
              {t("description")}
            </motion.p>
          </div>
        </BlurFade>

        {/* 主要特性 - Fast3D 风格：卡片网格布局 */}
        <div className="grid md:grid-cols-3 gap-6 mb-24">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <BlurFade key={feature.titleKey} delay={index * 0.1} inView>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -8 }}
                  className="group relative p-6 rounded-2xl border border-white/10 bg-[#12121A] hover:bg-[#1A1A2E] backdrop-blur-sm hover:shadow-2xl transition-all duration-300 cursor-pointer"
                >
                  {/* 装饰渐变边框 */}
                  <div
                    className={cn(
                      "absolute inset-0 rounded-2xl bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-300",
                      feature.gradient
                    )}
                    style={{ backgroundClip: "padding-box", WebkitBackgroundClip: "padding-box" }}
                  />

                  {/* 图标背景 */}
                  <div
                    className={cn(
                      "w-14 h-14 rounded-2xl flex items-center justify-center mb-6 relative z-10",
                      "bg-gradient-to-br",
                      feature.gradient
                    )}
                  >
                    <Icon className="h-7 w-7 text-white" />
                  </div>

                  {/* 标题 */}
                  <h3 className="text-xl font-bold mb-3 text-white relative z-10">
                    {t(feature.titleKey)}
                  </h3>

                  {/* 描述 */}
                  <p className="text-gray-400 text-sm leading-relaxed relative z-10">
                    {t(feature.descKey)}
                  </p>

                  {/* 图片预览 */}
                  <div className="mt-6 rounded-xl overflow-hidden border border-white/10 relative z-10">
                    <img
                      src={feature.image}
                      alt={t(feature.titleKey)}
                      className="w-full aspect-video object-cover"
                    />
                    {/* 渐变遮罩 */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#12121A] to-transparent opacity-60" />
                  </div>
                </motion.div>
              </BlurFade>
            );
          })}
        </div>

        {/* 核心优势 - Fast3D 风格：简洁卡片 */}
        <BlurFade delay={0.4} inView>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-6"
          >
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <motion.div
                  key={benefit.titleKey}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="group p-6 rounded-2xl border border-white/10 bg-[#12121A]/50 backdrop-blur-sm hover:bg-[#1A1A2E] hover:shadow-xl hover:shadow-[#8B5CF6]/10 transition-all duration-300 cursor-pointer"
                >
                  {/* 图标 */}
                  <div
                    className={cn(
                      "w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110",
                      "bg-gradient-to-br",
                      benefit.bgColor.replace('/10', '/20')
                    )}
                  >
                    <Icon className={cn("h-6 w-6 text-white")} />
                  </div>

                  {/* 标题 */}
                  <h4 className="text-lg font-semibold mb-2 text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-[#8B5CF6] group-hover:to-[#EC4899] group-hover:bg-clip-text transition-all">
                    {t(benefit.titleKey)}
                  </h4>

                  {/* 描述 */}
                  <p className="text-sm text-gray-400 leading-relaxed">
                    {t(benefit.descKey)}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </BlurFade>

        {/* 底部 CTA - Fast3D 风格 */}
        <BlurFade delay={0.6} inView>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-20 text-center"
          >
            <p className="text-gray-400 mb-6 text-lg">
              {t("bottomCTA.text")}
            </p>
            <ShimmerButton
              shimmerColor="#ffffff"
              shimmerSize="0.05em"
              shimmerDuration="3s"
              borderRadius="100px"
              background="linear-gradient(135deg, #8B5CF6 0%, #EC4899 100%)"
              className="px-8 py-3 text-base font-medium shadow-lg shadow-[#8B5CF6]/25"
            >
              {t("bottomCTA.button")}
            </ShimmerButton>
          </motion.div>
        </BlurFade>
      </div>
    </section>
  );
}
