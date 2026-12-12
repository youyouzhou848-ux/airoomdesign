"use client";

import { EnhancedPricing } from "@/components/price/enhanced-pricing";
import type { CreditsDictionary } from "@/hooks/use-credit-packages";

interface Fast3DPricingWrapperProps {
  userId?: string;
  dictCredits: CreditsDictionary;
}

/**
 * Homepage Pricing Section — unified with the redesigned dark SaaS EnhancedPricing
 * (monthly/yearly Waffo checkout + one-time credit packs + video clip estimates).
 */
export function Fast3DPricingWrapper({ userId, dictCredits }: Fast3DPricingWrapperProps) {
  return (
    <section
      id="pricing"
      className="relative py-20 md:py-28 bg-[#07070B] border-t border-white/10 overflow-hidden"
    >
      <EnhancedPricing userId={userId} dictCredits={dictCredits} embedded />
    </section>
  );
}
