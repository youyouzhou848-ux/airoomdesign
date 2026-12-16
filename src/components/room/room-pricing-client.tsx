"use client";

import { useEffect, useState } from "react";
import { ROOM_PACKS, ROOM_PACK_DAYS, RENDER_COST, TRIAL_TERMS, roomOffer } from "@/config/room-billing";
import { Check, Sparkles, ShieldCheck, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth/client";

const CREDIT_PACKS = [
  { key: "starter-pack", tagline: "For remodeling a room or backyard" },
  { key: "standard-pack", tagline: "For homeowners, Airbnb hosts and agents" },
  { key: "pro-pack", tagline: "For brokerages, stagers and landscapers" },
] as const;

export function RoomPricingClient({ isLoggedIn: initialLoggedIn }: { isLoggedIn?: boolean } = {}) {
  const [loadingKey, setLoadingKey] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);
  const {
    data: session,
    isPending: isSessionPending,
    error: sessionError,
    refetch: refetchSession,
  } = authClient.useSession();

  useEffect(() => {
    setMounted(true);
  }, []);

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

  async function handleCheckout(key: keyof typeof ROOM_PACKS) {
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

      // This GET creates a session and redirects to Waffo. Never prefetch it.
      window.location.assign(
        authenticated
          ? `/api/v1/checkout/waffo?product=${encodeURIComponent(key)}`
          : "/login?from=/pricing"
      );
    } catch {
      toast.error("Unable to verify your sign-in status. Please try again.");
      setLoadingKey(null);
    }
  }

  return (
    <div className="container mx-auto max-w-6xl px-4 py-14">
      <div className="mx-auto mb-12 max-w-2xl text-center">
        <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold text-emerald-500">
          <Sparkles className="h-3.5 w-3.5" />
          Pay as you go · No subscription
        </span>
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">
          Simple One-Time Credit Packs
        </h1>
        <p className="mt-4 text-base text-muted-foreground">
          {RENDER_COST} for rooms, landscapes, exteriors and virtual staging.
          Purchased credits are valid for {ROOM_PACK_DAYS} days.
        </p>
        {TRIAL_TERMS && <p className="mt-2 text-sm text-muted-foreground">{TRIAL_TERMS}</p>}
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {CREDIT_PACKS.map(({ key, tagline }) => {
          const pack = ROOM_PACKS[key];
          const { price, renders, perRender } = roomOffer(pack);
          const popular = key === "standard-pack";
          const features = [
            `${pack.credits.toLocaleString("en-US")} credits · ${RENDER_COST}`,
            `Valid for ${ROOM_PACK_DAYS} days from purchase`,
            "All design styles and high-resolution downloads",
            "Commercial and MLS listing rights",
          ];
          return (
            <div
              key={key}
              className={`relative flex flex-col justify-between rounded-2xl border p-6 shadow-lg ${
                popular
                  ? "border-emerald-500 bg-emerald-500/5 ring-2 ring-emerald-500/20"
                  : "border-border/70 bg-card"
              }`}
            >
              {popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-emerald-600 px-3 py-0.5 text-xs font-bold text-white">
                  Most Popular
                </span>
              )}

              <div>
                <h2 className="text-xl font-bold text-foreground">{pack.name}</h2>
                <p className="mt-1 text-xs text-muted-foreground">{tagline}</p>

                <div className="mt-5 flex items-baseline gap-2">
                  <span className="text-4xl font-extrabold text-foreground">{price}</span>
                  <span className="text-xs font-medium text-muted-foreground">one-time</span>
                </div>
                <div className="mt-1 text-xs font-semibold text-emerald-500">
                  {renders} renders · ≈ {perRender} per render
                </div>

                <ul className="mt-6 space-y-2.5 text-sm text-muted-foreground">
                  {features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                disabled={isButtonDisabled}
                onClick={() => handleCheckout(key)}
                className={`mt-8 flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold transition-all disabled:opacity-60 ${
                  popular
                    ? "bg-emerald-600 text-white hover:bg-emerald-500"
                    : "bg-foreground text-background hover:opacity-90"
                }`}
              >
                {loadingKey === key ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Opening Secure Checkout...
                  </>
                ) : isConfirmedLoggedOut ? (
                  `Sign in to Buy ${pack.name}`
                ) : (
                  `Buy ${pack.name}`
                )}
              </button>
            </div>
          );
        })}
      </div>

      <div className="mx-auto mt-10 max-w-3xl rounded-2xl border border-border/70 bg-muted/20 p-5 text-center space-y-2.5">
        <p className="text-sm text-foreground">
          <strong>Why homeowners, Airbnb hosts &amp; realtors switch:</strong> Traditional virtual
          staging costs <strong>$30–$100 per photo</strong> and most AI apps lock you into{" "}
          <strong>$29/month subscriptions</strong>. Here you pay once, keep credits for{" "}
          <strong>{ROOM_PACK_DAYS} days</strong>, and failed renders are automatically refunded.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="h-4 w-4 text-emerald-500" />
            Secure Global Checkout (Visa · Mastercard · Apple Pay · Google Pay · Alipay)
          </span>
          <span>· Instant Credit Delivery</span>
          <span>· Commercial &amp; MLS Rights Included</span>
        </div>
      </div>
    </div>
  );
}
