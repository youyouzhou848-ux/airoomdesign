"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, Sparkles, ShieldCheck, Loader2 } from "lucide-react";

interface Pack {
  key: string;
  name: string;
  tagline: string;
  priceUsd: string;
  credits: number;
  perRender: string;
  popular?: boolean;
  features: string[];
}

const CREDIT_PACKS: Pack[] = [
  {
    key: "starter-pack",
    name: "Starter Pack",
    tagline: "Best for remodeling 1–2 rooms or a backyard",
    priceUsd: "$14.90",
    credits: 280,
    perRender: "$0.05 / render",
    features: [
      "280 HD Room & Landscape Redesigns",
      "One-time payment — NO monthly subscription",
      "Credits valid for 365 days",
      "All 12+ Interior, Yard & Virtual Staging styles",
      "Watermark-free high-res PNG downloads",
      "Commercial & MLS listing rights included",
    ],
  },
  {
    key: "standard-pack",
    name: "Standard Pack",
    tagline: "Most popular for homeowners, Airbnb hosts & agents",
    priceUsd: "$39.90",
    credits: 960,
    perRender: "$0.04 / render",
    popular: true,
    features: [
      "960 HD Room & Landscape Redesigns",
      "One-time payment — NO monthly subscription",
      "Credits valid for 365 days",
      "All 12+ Interior, Yard, Exterior & Staging styles",
      "Priority generation queue",
      "Full commercial, MLS & client proposal rights",
    ],
  },
  {
    key: "pro-pack",
    name: "Pro Studio Pack",
    tagline: "For real estate brokerages, stagers & landscapers",
    priceUsd: "$99.90",
    credits: 2850,
    perRender: "$0.035 / render",
    features: [
      "2,850 HD Room & Landscape Redesigns",
      "One-time payment — NO monthly subscription",
      "Credits valid for 365 days",
      "Fastest priority queue",
      "Unlimited projects across Interior & Exterior",
      "Full commercial & brokerage usage license",
    ],
  },
];

export function RoomPricingClient({ isLoggedIn }: { isLoggedIn: boolean }) {
  const router = useRouter();
  const [loadingKey, setLoadingKey] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);

  const handleCheckout = async (packKey: string) => {
    setErr(null);
    if (!isLoggedIn) {
      router.push(`/login?redirect=/pricing`);
      return;
    }
    setLoadingKey(packKey);
    try {
      const res = await fetch("/api/v1/checkout/waffo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productKey: packKey }),
      });
      const data = await res.json();
      const checkoutUrl = data?.url || data?.checkoutUrl || data?.data?.url;
      if (res.ok && checkoutUrl) {
        window.location.href = checkoutUrl;
      } else {
        setErr(data?.error || "Could not start checkout session. Please try again.");
      }
    } catch {
      setErr("Network error while creating checkout session.");
    } finally {
      setLoadingKey(null);
    }
  };

  return (
    <div className="container mx-auto max-w-6xl px-4 py-14">
      <div className="mx-auto mb-12 max-w-2xl text-center">
        <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold text-emerald-500">
          <Sparkles className="h-3.5 w-3.5" />
          Pay-As-You-Go · Zero Recurring Subscription Trap
        </span>
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">
          Simple One-Time Credit Packs
        </h1>
        <p className="mt-4 text-base text-muted-foreground">
          Remodel your room, backyard, or real estate listing on your schedule. Buy credits once
          and keep them for a full year—no surprise monthly renewals.
        </p>
      </div>

      {err && (
        <div className="mx-auto mb-6 max-w-xl rounded-xl border border-amber-500/40 bg-amber-500/10 p-3 text-center text-sm text-amber-200">
          {err}
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {CREDIT_PACKS.map((pack) => (
          <div
            key={pack.key}
            className={`relative flex flex-col justify-between rounded-2xl border p-6 shadow-lg ${
              pack.popular
                ? "border-emerald-500 bg-emerald-500/5 ring-2 ring-emerald-500/20"
                : "border-border/70 bg-card"
            }`}
          >
            {pack.popular && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-emerald-600 px-3 py-0.5 text-xs font-bold text-white">
                Most Popular
              </span>
            )}

            <div>
              <h2 className="text-xl font-bold text-foreground">{pack.name}</h2>
              <p className="mt-1 text-xs text-muted-foreground">{pack.tagline}</p>

              <div className="mt-5 flex items-baseline gap-2">
                <span className="text-4xl font-extrabold text-foreground">{pack.priceUsd}</span>
                <span className="text-xs font-medium text-muted-foreground">one-time</span>
              </div>
              <div className="mt-1 text-xs font-semibold text-emerald-500">
                {pack.credits.toLocaleString()} credits · {pack.perRender}
              </div>

              <ul className="mt-6 space-y-2.5 text-sm text-muted-foreground">
                {pack.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              disabled={loadingKey !== null}
              onClick={() => handleCheckout(pack.key)}
              className={`mt-8 flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold transition-all disabled:opacity-60 ${
                pack.popular
                  ? "bg-emerald-600 text-white hover:bg-emerald-500"
                  : "bg-foreground text-background hover:opacity-90"
              }`}
            >
              {loadingKey === pack.key ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Opening Secure Checkout...
                </>
              ) : isLoggedIn ? (
                `Buy ${pack.name}`
              ) : (
                `Sign in to Buy ${pack.name}`
              )}
            </button>
          </div>
        ))}
      </div>

      <div className="mx-auto mt-10 flex max-w-2xl items-center justify-center gap-2 text-xs text-muted-foreground">
        <ShieldCheck className="h-4 w-4 text-emerald-500" />
        <span>
          Secure global checkout powered by Waffo · Instant credit delivery · Commercial &amp; MLS
          rights included
        </span>
      </div>
    </div>
  );
}
