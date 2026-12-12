"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { cn } from "@/components/ui";
import { motion } from "framer-motion";
import Link from "next/link";

interface PricingPlan {
  id: string;
  name: string;
  description: string;
  monthlyPrice: number;
  yearlyPrice: number;
  currency: string;
  period: "month" | "year";
  credits: string;
  features: string[];
  highlighted?: boolean;
  ctaText: string;
  ctaHref: string;
  disabled?: boolean;
}

interface Fast3DPricingProps {
  plans: PricingPlan[];
  title?: string;
  subtitle?: string;
  yearlyDiscount?: number;
}

export function Fast3DPricing({
  plans,
  title = "Plans for Every Need",
  subtitle = "Choose the plan that fits your creative workflow, from hobbyists to professional studios.",
  yearlyDiscount = 20,
}: Fast3DPricingProps) {
  const [isYearly, setIsYearly] = useState(false);

  return (
    <section className="relative w-full py-20 md:py-32 overflow-hidden bg-[#0A0A0F]">
      {/* Background gradient - Fast3D style */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0F] via-[#0F0F1A] to-[#0A0A0F]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Header - Fast3D style */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
            {title}
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            {subtitle}
          </p>
        </motion.div>

        {/* Toggle - Fast3D style */}
        <div className="flex justify-center items-center gap-4 mb-12">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsYearly(false)}
            className={cn(
              "text-sm font-semibold transition-all duration-300 px-6 py-2.5 rounded-full border",
              !isYearly
                ? "text-white bg-[#8B5CF6] border-[#8B5CF6] shadow-lg shadow-[#8B5CF6]/25"
                : "text-gray-400 bg-[#12121A] border-white/10 hover:border-white/20 hover:text-white"
            )}
          >
            Monthly
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsYearly(true)}
            className={cn(
              "text-sm font-semibold transition-all duration-300 px-6 py-2.5 rounded-full border relative",
              isYearly
                ? "text-white bg-[#8B5CF6] border-[#8B5CF6] shadow-lg shadow-[#8B5CF6]/25"
                : "text-gray-400 bg-[#12121A] border-white/10 hover:border-white/20 hover:text-white"
            )}
          >
            Yearly
            <span className="absolute -top-2 -right-2 bg-gradient-to-r from-[#8B5CF6] to-[#EC4899] text-white text-xs px-2 py-0.5 rounded-full font-bold shadow-lg shadow-[#8B5CF6]/30">
              -{yearlyDiscount}%
            </span>
          </motion.button>
        </div>

        {/* Pricing Cards - Fast3D style */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {plans.map((plan, index) => {
            const price = isYearly ? plan.yearlyPrice : plan.monthlyPrice;
            const period = isYearly ? "year" : "month";

            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{
                  scale: 1.03,
                  y: -5,
                  transition: { duration: 0.2 }
                }}
                className={cn(
                  "relative rounded-2xl border p-6 flex flex-col transition-all duration-300 group",
                  plan.highlighted
                    ? "border-[#8B5CF6]/50 bg-[#12121A]/80 backdrop-blur-xl shadow-lg shadow-[#8B5CF6]/20 hover:shadow-2xl hover:shadow-[#8B5CF6]/30 hover:border-[#8B5CF6]"
                    : "border-white/10 bg-[#12121A]/50 backdrop-blur-sm hover:shadow-2xl hover:shadow-black/40 hover:border-white/20",
                  plan.disabled && "opacity-50"
                )}
              >
                {plan.highlighted && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <motion.span
                      initial={{ scale: 0.9 }}
                      animate={{ scale: 1 }}
                      className="bg-gradient-to-r from-[#8B5CF6] to-[#EC4899] text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-lg shadow-[#8B5CF6]/30"
                    >
                      MOST POPULAR
                    </motion.span>
                  </div>
 )}

                {/* Plan Name & Description */}
                <div className="mb-6">
                  <h3 className="text-xl font-bold text-white mb-2">
                    {plan.name}
                  </h3>
                  <p className="text-sm text-gray-400">
                    {plan.description}
                  </p>
                </div>

                {/* Price */}
                <div className="mb-6">
                  <div className="flex items-baseline gap-2">
                    <span className="text-5xl font-bold text-white">
                      {plan.currency}
                      {price}
                    </span>
                    <span className="text-gray-400">/ {period}</span>
                  </div>
                  {isYearly && (
                    <p className="text-sm text-gray-500 mt-1">
                      Billed annually (${plan.monthlyPrice * 12}/year)
                    </p>
                  )}
                </div>

                {/* Credits */}
                <div className="mb-6 p-4 rounded-xl bg-gradient-to-br from-[#8B5CF6]/10 to-[#EC4899]/10 border border-white/10">
                  <p className="text-sm text-gray-400">Monthly credits</p>
                  <p className="text-3xl font-bold bg-gradient-to-r from-[#8B5CF6] via-[#EC4899] to-[#06B6D4] bg-clip-text text-transparent">
                    {plan.credits}
                  </p>
                </div>

                {/* Features */}
                <ul className="flex-1 space-y-3 mb-6">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-[#8B5CF6] mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Link
                    href={plan.ctaHref}
                    className={cn(
                      "w-full py-3 px-6 rounded-lg font-semibold text-center transition-all duration-300 block",
                      plan.highlighted
                        ? "bg-gradient-to-r from-[#8B5CF6] to-[#EC4899] text-white shadow-lg shadow-[#8B5CF6]/25 hover:shadow-xl hover:shadow-[#8B5CF6]/40"
                        : plan.disabled
                        ? "bg-white/5 text-gray-500 cursor-not-allowed"
                        : "bg-white/10 text-white border border-white/20 hover:bg-white/15 hover:border-white/30"
                    )}
                  >
                    {plan.ctaText}
                  </Link>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
