"use client";

import { Suspense, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Analytics, type BeforeSendEvent } from "@vercel/analytics/react";
import { track } from "@vercel/analytics";

export type FunnelEventName =
  | "landing_view"
  | "sample_select"
  | "upload_click"
  | "image_prepared"
  | "style_select"
  | "mode_select"
  | "promo_banner_click"
  | "generate_click"
  | "generate_success"
  | "generate_auth_gate"
  | "generate_credits_gate"
  | "generate_error"
  | "download_click"
  | "pricing_view"
  | "checkout_auth_gate"
  | "checkout_redirect";

type PrimitiveProp = string | number | boolean;
type FunnelProps = Record<string, PrimitiveProp | null | undefined>;

interface AttributionContext {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  landing_path?: string;
}

interface QueuedEvent {
  name: FunnelEventName;
  payload: Record<string, PrimitiveProp>;
}

const ATTRIBUTION_KEY = "aird_attribution_v2";
const ALLOWED_UTM_RE = /^[a-zA-Z0-9][a-zA-Z0-9._-]{0,63}$/;
const LONG_DIGITS_RE = /\d{8,}/;
const ALLOWED_PATH_RE = /^\/[a-zA-Z0-9/_-]{0,99}$/;

const MAX_QUEUE_SIZE = 20;
const pendingQueue: QueuedEvent[] = [];
let flushTimer: ReturnType<typeof setInterval> | null = null;
let flushAttempts = 0;

function sanitizeCampaignTag(raw: unknown): string | undefined {
  if (typeof raw !== "string") return undefined;
  const trimmed = raw.trim();
  if (!trimmed || trimmed.length > 64) return undefined;
  // Reject emails, URLs, whitespace, long numeric identifiers (phones/order IDs), or unusual tokens.
  if (
    trimmed.includes("@") ||
    trimmed.includes("://") ||
    LONG_DIGITS_RE.test(trimmed) ||
    !ALLOWED_UTM_RE.test(trimmed)
  ) {
    return undefined;
  }
  return trimmed.toLowerCase();
}

function sanitizePath(raw: unknown): string | undefined {
  if (typeof raw !== "string") return undefined;
  const trimmed = raw.trim();
  if (!trimmed || !ALLOWED_PATH_RE.test(trimmed)) return "/";
  return trimmed;
}

function readStoredAttribution(): AttributionContext {
  try {
    const raw = window.sessionStorage.getItem(ATTRIBUTION_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return {};
    }
    const obj = parsed as Record<string, unknown>;
    return {
      utm_source: sanitizeCampaignTag(obj.utm_source),
      utm_medium: sanitizeCampaignTag(obj.utm_medium),
      utm_campaign: sanitizeCampaignTag(obj.utm_campaign),
      utm_content: sanitizeCampaignTag(obj.utm_content),
      landing_path: typeof obj.landing_path === "string" ? sanitizePath(obj.landing_path) : undefined,
    };
  } catch {
    return {};
  }
}

/**
 * First-touch session attribution (strictly no-PII).
 * Preserves the first valid campaign snapshot & landing_path for the session so
 * multi-step funnels never mix first-touch and last-touch parameters.
 */
export function captureAttribution(): AttributionContext {
  if (typeof window === "undefined") return {};

  try {
    const stored = readStoredAttribution();
    const params = new URLSearchParams(window.location.search);

    const incoming: AttributionContext = {
      utm_source: sanitizeCampaignTag(params.get("utm_source")),
      utm_medium: sanitizeCampaignTag(params.get("utm_medium")),
      utm_campaign: sanitizeCampaignTag(params.get("utm_campaign")),
      utm_content: sanitizeCampaignTag(params.get("utm_content")),
    };

    const hasStoredCampaign = Boolean(
      stored.utm_source || stored.utm_medium || stored.utm_campaign || stored.utm_content
    );
    const hasIncomingCampaign = Boolean(
      incoming.utm_source || incoming.utm_medium || incoming.utm_campaign || incoming.utm_content
    );

    const merged: AttributionContext = {
      utm_source: hasStoredCampaign ? stored.utm_source : hasIncomingCampaign ? incoming.utm_source : undefined,
      utm_medium: hasStoredCampaign ? stored.utm_medium : hasIncomingCampaign ? incoming.utm_medium : undefined,
      utm_campaign: hasStoredCampaign ? stored.utm_campaign : hasIncomingCampaign ? incoming.utm_campaign : undefined,
      utm_content: hasStoredCampaign ? stored.utm_content : hasIncomingCampaign ? incoming.utm_content : undefined,
      landing_path: stored.landing_path || sanitizePath(window.location.pathname) || "/",
    };

    try {
      window.sessionStorage.setItem(ATTRIBUTION_KEY, JSON.stringify(merged));
    } catch {
      // Ignore storage write failures (e.g. private browsing quota).
    }

    return merged;
  } catch {
    return {};
  }
}

function isVercelAnalyticsReady(): boolean {
  if (typeof window === "undefined") return false;
  const w = window as Window & { va?: unknown };
  return typeof w.va === "function";
}

function dispatchToProviders(name: FunnelEventName, payload: Record<string, PrimitiveProp>): void {
  try {
    track(name, payload);
  } catch {
    // Ignore blocked or unavailable analytics providers.
  }

  try {
    const w = window as Window & {
      gtag?: (cmd: string, eventName: string, params?: Record<string, PrimitiveProp>) => void;
    };
    if (typeof w.gtag === "function") {
      w.gtag("event", name, payload);
    }
  } catch {
    // Ignore optional GA errors.
  }
}

function scheduleFlush(): void {
  if (flushTimer !== null) return;
  flushAttempts = 0;
  flushTimer = setInterval(() => {
    flushAttempts += 1;
    if (isVercelAnalyticsReady()) {
      const items = pendingQueue.splice(0, pendingQueue.length);
      for (const item of items) {
        dispatchToProviders(item.name, item.payload);
      }
      if (flushTimer !== null) {
        clearInterval(flushTimer);
        flushTimer = null;
      }
    } else if (flushAttempts >= 25) {
      pendingQueue.length = 0;
      if (flushTimer !== null) {
        clearInterval(flushTimer);
        flushTimer = null;
      }
    }
  }, 200);
}

export function trackFunnelEvent(name: FunnelEventName, props: FunnelProps = {}): void {
  if (typeof window === "undefined") return;

  try {
    const attribution = captureAttribution();
    const payload: Record<string, PrimitiveProp> = {
      path: sanitizePath(window.location.pathname) ?? "/",
    };

    if (attribution.landing_path) payload.landing_path = attribution.landing_path;
    if (attribution.utm_source) payload.utm_source = attribution.utm_source;
    if (attribution.utm_medium) payload.utm_medium = attribution.utm_medium;
    if (attribution.utm_campaign) payload.utm_campaign = attribution.utm_campaign;
    if (attribution.utm_content) payload.utm_content = attribution.utm_content;

    for (const [key, value] of Object.entries(props)) {
      if (value === null || value === undefined) continue;
      payload[key] = typeof value === "string" ? value.slice(0, 80) : value;
    }

    if (isVercelAnalyticsReady()) {
      dispatchToProviders(name, payload);
    } else {
      if (pendingQueue.length >= MAX_QUEUE_SIZE) {
        pendingQueue.shift();
      }
      pendingQueue.push({ name, payload });
      scheduleFlush();
    }
  } catch {
    // Telemetry must never interrupt upload, generation, or checkout flows.
  }
}

function scrubAnalyticsEvent(event: BeforeSendEvent): BeforeSendEvent | null {
  try {
    const parsed = new URL(event.url);
    const cleanParams = new URLSearchParams();
    for (const key of ["utm_source", "utm_medium", "utm_campaign", "utm_content"]) {
      const clean = sanitizeCampaignTag(parsed.searchParams.get(key));
      if (clean) cleanParams.set(key, clean);
    }
    const qs = cleanParams.toString();
    return {
      ...event,
      url: `${parsed.origin}${parsed.pathname}${qs ? `?${qs}` : ""}`,
    };
  } catch {
    return event;
  }
}

export function FunnelAnalyticsProvider() {
  return <Analytics beforeSend={scrubAnalyticsEvent} />;
}

function FunnelPageViewInner({
  event = "landing_view",
  mode,
  pageKey,
}: {
  event?: "landing_view" | "pricing_view";
  mode?: string;
  pageKey?: string;
}) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const searchStr = searchParams ? searchParams.toString() : "";
  const trackedRef = useRef<string | null>(null);

  useEffect(() => {
    const key = `${event}:${pathname}:${searchStr}`;
    if (trackedRef.current === key) return;
    trackedRef.current = key;
    trackFunnelEvent(event, {
      mode,
      page_key: pageKey,
    });
  }, [event, mode, pageKey, pathname, searchStr]);

  return null;
}

export function FunnelPageView(props: {
  event?: "landing_view" | "pricing_view";
  mode?: string;
  pageKey?: string;
}) {
  return (
    <Suspense fallback={null}>
      <FunnelPageViewInner {...props} />
    </Suspense>
  );
}

export function TrackedPromoLink({
  href,
  bannerId,
  className,
  children,
}: {
  href: string;
  bannerId: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className={className}
      onClick={() => {
        trackFunnelEvent("promo_banner_click", {
          banner_id: bannerId,
          target_href: href,
        });
      }}
    >
      {children}
    </Link>
  );
}
