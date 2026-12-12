import { getCurrentUser } from "@/lib/auth";
import { getTranslations } from "next-intl/server";

import { EnhancedPricing } from "@/components/price/enhanced-pricing";
import { PricingFaq } from "@/components/price/pricing-faq";
import type { CreditsDictionary } from "@/hooks/use-credit-packages";

export const metadata = {
  title: "Pricing & Credit Packs — Plans from $9.90/mo or $14.90 One-Time",
  description:
    "Transparent pricing for Happy Wan 1.0, Gemini Omni 1.2 Flash, Veo 3.1, Wan 3.0, Seedance 2.5 and Kling 4.0. Subscribe monthly, save 2 months yearly, or buy one-time credit packs.",
};

export default async function PricingPage() {
  const user = await getCurrentUser();

  // Get translations
  const t = await getTranslations();
  const dictCredits = t.raw('Credits') as CreditsDictionary;

  return (
    <div className="min-h-screen w-full bg-[#07070B] text-white flex flex-col gap-12 py-12 md:py-20">
      <EnhancedPricing
        userId={user?.id}
        dictCredits={dictCredits}
      />
      <hr className="container mx-auto max-w-6xl border-white/10" />
      <PricingFaq />
    </div>
  );
}
