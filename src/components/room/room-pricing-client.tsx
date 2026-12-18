"use client";

import { useEffect, useRef, useState } from "react";
import {
  ROOM_PACKS,
  ROOM_PACK_DAYS,
  RENDER_COST,
  TRIAL_TERMS,
  PRO_OFFER,
  roomOffer,
  roomSavingsPercent,
  type RoomPackKey,
} from "@/config/room-billing";
import { Check, Sparkles, ShieldCheck, Loader2, ArrowRight } from "lucide-react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth/client";
import { trackFunnelEvent } from "@/lib/analytics/funnel";

const CREDIT_PACKS: {
  key: RoomPackKey;
  tagline: string;
  tierLabel: string | null;
  extras: string[];
}[] = [
  {
    key: "starter-pack",
    tagline: "For remodeling a single room or backyard",
    tierLabel: null,
    extras: [
      "All 12+ interior, yard & staging styles",
      "High-resolution downloads without watermarks",
      "Commercial & MLS listing rights included",
    ],
  },
  {
    key: "standard-pack",
    tagline: "For homeowners, Airbnb hosts & active agents",
    tierLabel: "Most Popular",
    extras: [
      "All 12+ interior, yard & staging styles",
      "Structure-preserving mode for listing photos",
      "High-resolution downloads without watermarks",
      "Commercial & MLS listing rights included",
    ],
  },
  {
    key: "pro-pack",
    tagline: "For brokerages, virtual stagers & landscapers",
    tierLabel: "Best Value",
    extras: [
      `Lowest cost per render (~${PRO_OFFER.perRender}/photo)`,
      "Structure-preserving mode for multi-room listings",
      "High-resolution downloads without watermarks",
      "Commercial & MLS listing rights included",
    ],
  },
];

export function RoomPricingClient({
  isLoggedIn: initialLoggedIn,
  embedded = false,
}: {
  isLoggedIn?: boolean;
  embedded?: boolean;
} = {}) {
  const [loadingKey, setLoadingKey] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const pricingTrackedRef = useRef(false);

  const {
    data: session,
    isPending: isSessionPending,
    error: sessionError,
    refetch: refetchSession,
  } = authClient.useSession();

  useEffect(() => {
    setMounted(true);
  }, []);

  // Track real pricing exposure on both standalone /pricing and embedded landing sections (deduped once per mount).
  useEffect(() => {
    if (pricingTrackedRef.current) return;
    if (!embedded) {
      pricingTrackedRef.current = true;
      trackFunnelEvent("pricing_view", { placement: "pricing_page" });
      return;
    }

    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (pricingTrackedRef.current) return;
        if (entries.some((entry) => entry.isIntersecting && entry.intersectionRatio >= 0.25)) {
          pricingTrackedRef.current = true;
          trackFunnelEvent("pricing_view", { placement: "landing_embedded" });
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [embedded]);

  const isAuthLoading =
    initialLoggedIn === undefined && (!mounted || isSessionPending);
  const hasSessionError =
    initialLoggedIn === undefined && mounted && !isSessionPending && !!sessionError;
  const isLoggedIn =
    initialLoggedIn ??
    (mounted && !isSessionPending && !sessionError && !!session?.user);
  const isConfirmedLoggedOut =
    initialLoggedIn === false ||
    (mounted && !isSessionPending && !sessionError && !session?.user);
  const isButtonDisabled =
    loadingKey !== null || (initialLoggedIn === undefined && mounted && isSessionPending);

  async function handleCheckout(key: RoomPackKey) {
    if (loadingKey || isAuthLoading) return;
    setLoadingKey(key);
    try {
      let authenticated = isLoggedIn;

      // Never treat a session fetch error as logged-out; re-verify before routing.
      if (hasSessionError) {
        refetchSession?.();
        const freshSession = await authClient.getSession();
        if (freshSession?.error) {
          toast.error("Unable to verify your sign-in status. Please try again.");
          setLoadingKey(null);
          return;
        }
        authenticated = !!freshSession?.data?.user;
      }

      const pack = ROOM_PACKS[key];
      const placement = embedded ? "landing_embedded" : "pricing_page";

      // Separate login redirects from authenticated checkout redirects for accurate funnel math.
      if (!authenticated) {
        trackFunnelEvent("checkout_auth_gate", {
          pack: key,
          price_usd: pack.priceUsd,
          placement,
        });
        window.location.assign("/login?from=/pricing");
        return;
      }

      trackFunnelEvent("checkout_redirect", {
        pack: key,
        price_usd: pack.priceUsd,
        placement,
      });

      // This GET creates a Waffo session and redirects. Never prefetch it.
      window.location.assign(`/api/v1/checkout/waffo?product=${encodeURIComponent(key)}`);
    } catch {
      toast.error("Unable to verify your sign-in status. Please try again.");
      setLoadingKey(null);
    }
  }

  const SectionHeadingTag = embedded ? "h2" : "h1";
  const CardHeadingTag = embedded ? "h3" : "h2";

  return (
    <div
      ref={containerRef}
      className={
        embedded
          ? "container mx-auto max-w-6xl px-4"
          : "min-h-screen bg-background text-foreground"
      }
    >
      <div className={embedded ? "" : "container mx-auto max-w-6xl px-4 py-14"}>
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-primary/25 bg-primary/8 px-3.5 py-1 text-xs font-semibold text-primary">
            <Sparkles className="h-3.5 w-3.5" />
            One-Time Credit Packs · Zero Subscription Trap
          </span>
          <SectionHeadingTag
            className={
              embedded
                ? "text-2xl font-extrabold tracking-tight text-foreground sm:text-4xl"
                : "text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl"
            }
          >
            Choose Your Credit Pack
          </SectionHeadingTag>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            {RENDER_COST} across interior redesign, landscape design, and MLS virtual staging.
            Pay once — purchased credits stay valid for {ROOM_PACK_DAYS} days.
          </p>
          {TRIAL_TERMS && (
            <p className="mt-1.5 text-xs text-muted-foreground">{TRIAL_TERMS}</p>
          )}
        </div>

        {/* Verified Terms Highlight Strip */}
        <div className="mx-auto mb-8 flex max-w-4xl flex-wrap items-center justify-center gap-x-5 gap-y-2 rounded-2xl border border-border bg-muted/50 px-5 py-3 text-xs text-muted-foreground">
          <span>
            Per render from{" "}
            <strong className="text-primary">{PRO_OFFER.perRender}</strong> (Pro Studio Pack)
          </span>
          <span className="hidden text-border sm:inline">|</span>
          <span>
            Credits valid for <strong className="text-foreground">{ROOM_PACK_DAYS} days</strong>
          </span>
          <span className="hidden text-border sm:inline">|</span>
          <span>
            Failed renders <strong className="text-foreground">auto-refunded</strong>
          </span>
          <span className="hidden text-border sm:inline">|</span>
          <span>
            <strong className="text-foreground">Commercial &amp; MLS rights</strong> included
          </span>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {CREDIT_PACKS.map(({ key, tagline, tierLabel, extras }) => {
            const pack = ROOM_PACKS[key];
            const { price, renders, perRender } = roomOffer(pack);
            const savings = roomSavingsPercent(pack);
            const popular = key === "standard-pack";
            const badgeText =
              tierLabel && savings > 0
                ? `${tierLabel} · Save ${savings}% vs Starter`
                : tierLabel;

            const features = [
              `${pack.credits.toLocaleString("en-US")} credits (${renders} renders)`,
              `Valid for ${ROOM_PACK_DAYS} days · no auto-renewal`,
              "Failed renders automatically refunded",
              ...extras,
            ];
            return (
              <div
                key={key}
                className={`relative flex flex-col justify-between rounded-3xl border p-6 transition-all ${
                  popular
                    ? "border-primary bg-card shadow-lg ring-2 ring-primary/15"
                    : "border-border bg-card shadow-sm hover:border-foreground/20"
                }`}
              >
                {badgeText && (
                  <span
                    className={`absolute -top-3 left-6 rounded-full px-3 py-0.5 text-[11px] font-bold shadow-xs ${
                      popular
                        ? "bg-primary text-primary-foreground"
                        : "bg-foreground text-background"
                    }`}
                  >
                    {badgeText}
                  </span>
                )}

                <div>
                  <CardHeadingTag className="text-xl font-bold text-foreground">
                    {pack.name}
                  </CardHeadingTag>
                  <p className="mt-1 text-xs text-muted-foreground">{tagline}</p>

                  <div className="mt-5 flex items-baseline gap-2">
                    <span className="text-4xl font-extrabold tracking-tight text-foreground">
                      {price}
                    </span>
                    <span className="text-xs font-medium text-muted-foreground">one-time</span>
                  </div>
                  <div className="mt-1.5 inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">
                    {renders} HD renders · ≈ {perRender} / photo
                  </div>

                  <ul className="mt-6 space-y-2.5 text-sm text-muted-foreground">
                    {features.map((f) => (
                      <li key={f} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  disabled={isButtonDisabled}
                  onClick={() => handleCheckout(key)}
                  className={`mt-8 flex w-full items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-bold transition-all disabled:opacity-60 ${
                    popular
                      ? "bg-primary text-primary-foreground shadow-sm hover:brightness-110"
                      : "bg-foreground text-background hover:opacity-90"
                  }`}
                >
                  {loadingKey === key ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Opening Secure Checkout...
                    </>
                  ) : isConfirmedLoggedOut ? (
                    <>
                      Sign in to Buy {pack.name}
                      <ArrowRight className="h-4 w-4" />
                    </>
                  ) : (
                    <>
                      Get {pack.name}
                      <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </button>
              </div>
            );
          })}
        </div>

        <div className="mx-auto mt-8 flex max-w-3xl flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="h-4 w-4 text-primary" />
            Secure Global Checkout powered by Waffo
          </span>
          <span>· Instant Credit Delivery</span>
          <span>· Commercial &amp; MLS Rights Included</span>
        </div>
      </div>
    </div>
  );
}
