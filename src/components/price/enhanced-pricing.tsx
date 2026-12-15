"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Check,
  Coins,
  CreditCard,
  ShieldCheck,
  Sparkles,
  Zap,
  ArrowRight,
} from "lucide-react";
import { cn } from "@/components/ui";
import { LocaleLink } from "@/i18n/navigation";
import type { CreditsDictionary } from "@/hooks/use-credit-packages";
import {
  getLocalizedOnetimePackages,
  getLocalizedSubscriptionPackages,
} from "@/hooks/use-credit-packages";

interface EnhancedPricingProps {
  userId?: string;
  dictCredits: CreditsDictionary;
  /** When embedded on the homepage, renders H2 instead of H1 and omits redundant model rate card */
  embedded?: boolean;
}

// credits -> internal Waffo product key (mirrors src/config/waffo-products.ts)
const WAFFO_MONTHLY_KEYS: Record<number, string> = {
  280: "basic-monthly",
  960: "pro-monthly",
  2850: "ultimate-monthly",
};

const WAFFO_YEARLY_KEYS: Record<number, string> = {
  280: "basic-yearly",
  960: "pro-yearly",
  2850: "ultimate-yearly",
};

const WAFFO_PACK_KEYS: Record<number, string> = {
  280: "starter-pack",
  960: "standard-pack",
  2850: "pro-pack",
};

function getVideoEstimate(credits: number) {
  const veoClips = Math.floor(credits / 10);
  const omniClips = Math.floor(credits / 25);
  const happyWanClips = Math.floor(credits / 35);
  return `≈ ${veoClips} Veo 3.1 · ${omniClips} Gemini Omni · ${happyWanClips} Happy Wan (5s)`;
}

const MODEL_RATE_CARD = [
  { name: "Veo 3.1 Lite", rate: "6 cr / 8s clip", note: "Fast prompt drafts", href: "/veo-3-1-lite" },
  { name: "Veo 3.1 Fast", rate: "10 cr / 8s clip", note: "Native dialogue & SFX", href: "/veo-3-1" },
  { name: "Gemini Omni 1.2 Flash", rate: "5 cr/s (720p) · 7 cr/s (1080p)", note: "3–15s budget audio clips", href: "/gemini-omni-flash" },
  { name: "Happy Wan 1.0", rate: "4 / 7 / 13 cr/s", note: "Up to 45s Wan 4.0", href: "/happy-wan" },
  { name: "Happy Wan 1.0 Prime", rate: "5 / 9 / 17 cr/s", note: "Faster premium renders", href: "/compare/happy-wan-vs-prime" },
  { name: "Wan 3.0", rate: "25 cr / 5s (720p)", note: "Crisp 1080p motion", href: "/wan-3" },
  { name: "Seedance 2.5", rate: "3 / 5 / 9 cr/s", note: "Multi-shot storytelling", href: "/seedance-2-5" },
  { name: "Kling 4.0", rate: "30 cr / 5s (720p)", note: "Camera motion control", href: "/kling-4" },
];

export function EnhancedPricing({ userId, dictCredits, embedded = false }: EnhancedPricingProps) {
  const [billingCycle, setBillingCycle] = useState<"month" | "year">("month");
  const [waffoEnabledKeys, setWaffoEnabledKeys] = useState<string[]>([]);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/v1/checkout/waffo/products")
      .then((r) => (r.ok ? r.json() : { keys: [] }))
      .then((d) => {
        if (!cancelled) setWaffoEnabledKeys(d.keys || []);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  const subscriptionProducts = useMemo(
    () => getLocalizedSubscriptionPackages(dictCredits),
    [dictCredits]
  );

  const onetimeProducts = useMemo(
    () => getLocalizedOnetimePackages(dictCredits),
    [dictCredits]
  );

  const monthlyPlans = useMemo(
    () => subscriptionProducts.filter((p) => (p.billingPeriod ?? "month") === "month"),
    [subscriptionProducts]
  );

  const yearlyPlansByMonthlyCredits = useMemo(() => {
    const map: Record<number, { priceUsd: number; totalCredits: number }> = {};
    subscriptionProducts
      .filter((p) => p.billingPeriod === "year")
      .forEach((p) => {
        const monthlyCredits = Math.round(p.credits / 12);
        map[monthlyCredits] = {
          priceUsd: p.price.amount / 100,
          totalCredits: p.credits,
        };
      });
    return map;
  }, [subscriptionProducts]);

  return (
    <div className="w-full relative">
      {/* Ambient top glow */}
      <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-[320px] w-[720px] rounded-full bg-gradient-to-r from-violet-600/20 via-fuchsia-500/15 to-cyan-500/20 blur-3xl -z-10" />

      <div className="container mx-auto px-4 max-w-6xl">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-3.5 py-1 text-xs font-medium text-violet-300 mb-4">
            <Sparkles className="h-3.5 w-3.5" />
            One Credit Pool · 10 Frontier AI Video Models
          </div>
          {embedded ? (
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white">
              Simple, Transparent Pricing
            </h2>
          ) : (
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white">
              Simple, Transparent Pricing
            </h1>
          )}
          <p className="mt-3 text-base sm:text-lg text-zinc-400">
            Start with a flexible monthly plan, save 2 months on annual billing, or grab a one-time
            credit pack with zero commitment. Failed runs are always refunded.
          </p>

          {/* Segmented Billing Toggle */}
          <div className="mt-8 inline-flex items-center rounded-full border border-white/10 bg-[#101018] p-1">
            <button
              type="button"
              onClick={() => setBillingCycle("month")}
              className={cn(
                "px-5 py-2 rounded-full text-sm font-semibold transition-all",
                billingCycle === "month"
                  ? "bg-white text-black shadow-sm"
                  : "text-zinc-400 hover:text-white"
              )}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setBillingCycle("year")}
              className={cn(
                "px-5 py-2 rounded-full text-sm font-semibold transition-all inline-flex items-center gap-2",
                billingCycle === "year"
                  ? "bg-white text-black shadow-sm"
                  : "text-zinc-400 hover:text-white"
              )}
            >
              <span>Yearly</span>
              <span
                className={cn(
                  "rounded-full px-2 py-0.5 text-[11px] font-bold",
                  billingCycle === "year"
                    ? "bg-violet-600 text-white"
                    : "bg-violet-500/20 text-violet-300"
                )}
              >
                2 Months Free
              </span>
            </button>
          </div>
        </div>

        {/* Subscription Plans Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {monthlyPlans.map((product) => {
            const isPopular = Boolean(product.popular);
            const monthlyUsd = product.price.amount / 100;
            const yearlyInfo = yearlyPlansByMonthlyCredits[product.credits];
            const yearlyTotalUsd = yearlyInfo?.priceUsd ?? monthlyUsd * 10;
            const yearlyMonthlyEquiv = yearlyTotalUsd / 12;
            const displayedPrice = billingCycle === "month" ? monthlyUsd : yearlyMonthlyEquiv;
            const displayedCredits =
              billingCycle === "month" ? product.credits : product.credits * 12;
            const perCreditUsd =
              billingCycle === "month"
                ? monthlyUsd / product.credits
                : yearlyTotalUsd / (product.credits * 12);

            const waffoKey =
              billingCycle === "month"
                ? WAFFO_MONTHLY_KEYS[product.credits]
                : WAFFO_YEARLY_KEYS[product.credits];
            const checkoutAvailable =
              Boolean(waffoKey) && waffoEnabledKeys.includes(waffoKey);
            const ctaHref = !userId
              ? "/login"
              : checkoutAvailable
                ? `/api/v1/checkout/waffo?product=${waffoKey}`
                : undefined;

            return (
              <div
                key={product.id}
                className={cn(
                  "relative flex flex-col rounded-3xl border p-7 transition-all duration-300",
                  isPopular
                    ? "border-violet-500/60 bg-gradient-to-b from-[#161327] via-[#10101A] to-[#0D0D14] shadow-2xl shadow-violet-950/40 md:-translate-y-2"
                    : "border-white/10 bg-[#101018]/90 hover:border-white/20"
                )}
              >
                {isPopular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-500 px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white shadow-lg">
                      <Sparkles className="h-3 w-3" />
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-lg font-bold text-white">{product.displayName}</h2>
                  <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[11px] font-medium text-zinc-300">
                    ${perCreditUsd.toFixed(3)} / cr
                  </span>
                </div>

                <p className="mt-1.5 text-xs text-zinc-400 min-h-[32px]">
                  {product.displayDescription || "Full access to every frontier model on AI Room Design Pro."}
                </p>

                {/* Price */}
                <div className="mt-5 flex items-baseline gap-1.5">
                  <span className="text-4xl font-extrabold tracking-tight text-white">
                    ${displayedPrice.toFixed(2)}
                  </span>
                  <span className="text-sm text-zinc-400">/ month</span>
                </div>
                <div className="mt-1 text-xs text-zinc-400">
                  {billingCycle === "year"
                    ? `Billed $${yearlyTotalUsd.toFixed(0)} yearly (${displayedCredits.toLocaleString()} credits/yr)`
                    : `${product.credits.toLocaleString()} credits / month · cancel anytime`}
                </div>

                {/* Video output estimate box */}
                <div className="mt-5 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-violet-300">
                    <Coins className="h-3.5 w-3.5" />
                    {product.credits.toLocaleString()} credits / mo
                  </div>
                  <div className="mt-1 text-[11px] text-zinc-400 leading-relaxed">
                    {getVideoEstimate(product.credits)}
                  </div>
                </div>

                {/* Features */}
                <ul className="mt-6 space-y-3 flex-1">
                  {product.localizedFeatures.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-zinc-200">
                      <Check className="h-4 w-4 text-violet-400 mt-0.5 shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <div className="mt-8">
                  {ctaHref ? (
                    <Link
                      href={ctaHref}
                      className={cn(
                        "w-full inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-all",
                        isPopular
                          ? "bg-gradient-to-r from-violet-600 to-fuchsia-500 text-white hover:brightness-110 shadow-lg shadow-violet-900/40"
                          : "bg-white text-black hover:bg-zinc-200"
                      )}
                    >
                      {userId ? "Get Started" : "Sign Up to Subscribe"}
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  ) : (
                    <button
                      type="button"
                      disabled
                      className="w-full inline-flex items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold text-zinc-500 bg-white/[0.05] border border-white/10 cursor-not-allowed"
                    >
                      Loading Checkout...
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Trust & Guarantee Strip */}
        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            { icon: ShieldCheck, title: "Failed Runs Refunded", desc: "Automatic full credit return" },
            { icon: CreditCard, title: "Flexible Checkout", desc: "Cards, Alipay, WeChat & Apple Pay" },
            { icon: Zap, title: "All 10 Models Included", desc: "Happy Wan, Omni Flash, Veo 3.1+" },
            { icon: Sparkles, title: "Commercial Rights", desc: "Watermark-free HD exports" },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex items-start gap-3 rounded-2xl border border-white/10 bg-[#101018]/70 px-4 py-3.5"
              >
                <Icon className="h-4 w-4 text-violet-400 mt-0.5 shrink-0" />
                <div>
                  <div className="text-xs font-semibold text-white">{item.title}</div>
                  <div className="text-[11px] text-zinc-400 mt-0.5">{item.desc}</div>
                </div>
              </div>
            );
          })}
        </div>

        {/* One-Time Credit Packs */}
        {onetimeProducts.length > 0 && (
          <div className="mt-20">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300 mb-3">
                No Subscription Required
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                {dictCredits.title || "One-Time Credit Packs"}
              </h2>
              <p className="mt-2 text-sm text-zinc-400">
                Pay once, never auto-renews. Supports Credit/Debit Cards, Alipay, WeChat Pay, Apple
                Pay &amp; Google Pay.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {onetimeProducts.map((product) => {
                const isPopular = Boolean(product.popular);
                const priceUsd = product.price.amount / 100;
                const perCredit = priceUsd / product.credits;
                const waffoKey = WAFFO_PACK_KEYS[product.credits];
                const checkoutAvailable =
                  Boolean(waffoKey) && waffoEnabledKeys.includes(waffoKey);
                const buyHref = !userId
                  ? "/login"
                  : checkoutAvailable
                    ? `/api/v1/checkout/waffo?product=${waffoKey}`
                    : undefined;

                return (
                  <div
                    key={product.id}
                    className={cn(
                      "relative flex flex-col rounded-3xl border p-6 transition-all duration-300",
                      isPopular
                        ? "border-violet-500/50 bg-[#141224] shadow-xl shadow-violet-950/30"
                        : "border-white/10 bg-[#101018]/90 hover:border-white/20"
                    )}
                  >
                    {isPopular && (
                      <div className="absolute top-4 right-4 rounded-full bg-violet-500/20 border border-violet-400/30 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-violet-200">
                        Best Value Pack
                      </div>
                    )}

                    <div className="text-sm font-bold uppercase tracking-wider text-violet-300">
                      {product.displayName}
                    </div>

                    <div className="mt-4 flex items-baseline gap-2">
                      <span className="text-4xl font-extrabold text-white">
                        ${priceUsd.toFixed(2)}
                      </span>
                      <span className="text-xs text-zinc-400">one-time</span>
                    </div>

                    <div className="mt-3 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-white">
                          {product.credits.toLocaleString()} Credits
                        </span>
                        <span className="text-zinc-400">${perCredit.toFixed(3)}/cr</span>
                      </div>
                      <div className="mt-1 text-[11px] text-zinc-400">
                        {getVideoEstimate(product.credits)}
                      </div>
                    </div>

                    <ul className="mt-5 space-y-2.5 flex-1">
                      {product.localizedFeatures.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-sm text-zinc-300">
                          <Check className="h-4 w-4 text-violet-400 mt-0.5 shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-7">
                      {buyHref ? (
                        <Link
                          href={buyHref}
                          className={cn(
                            "w-full inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white transition-all",
                            "bg-gradient-to-r from-violet-600 to-fuchsia-500 hover:brightness-110"
                          )}
                        >
                          {userId ? "Buy Now" : "Sign Up to Buy"}
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                      ) : (
                        <button
                          type="button"
                          disabled
                          className="w-full inline-flex items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold text-zinc-500 bg-white/[0.05] border border-white/10 cursor-not-allowed"
                        >
                          Coming Soon
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Transparent Model Credit Rate Card (full /pricing page only) */}
        {!embedded && (
        <div className="mt-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <h2 className="text-2xl font-bold text-white">
                How Many Credits Does Each Model Use?
              </h2>
              <p className="text-sm text-zinc-400 mt-1">
                Every model bills from the exact same credit balance — see rates upfront before you
                click Generate.
              </p>
            </div>
            <LocaleLink
              href="/models"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-violet-300 hover:text-violet-200 shrink-0"
            >
              Compare All 10 Models <ArrowRight className="h-4 w-4" />
            </LocaleLink>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {MODEL_RATE_CARD.map((m) => (
              <LocaleLink
                key={m.name}
                href={m.href}
                className="rounded-2xl border border-white/10 bg-[#101018]/80 hover:border-violet-400/40 p-4 transition-colors"
              >
                <div className="text-sm font-semibold text-white">{m.name}</div>
                <div className="mt-1 text-xs font-bold text-violet-300">{m.rate}</div>
                <div className="mt-1 text-[11px] text-zinc-400">{m.note}</div>
              </LocaleLink>
            ))}
          </div>
        </div>
        )}
      </div>
    </div>
  );
}
