"use client";

import { Suspense, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Analytics, type AnalyticsProps } from "@vercel/analytics/react";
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
type AnalyticsBeforeSend = NonNullable<AnalyticsProps["beforeSend"]>;
type AnalyticsEventArg = Parameters<AnalyticsBeforeSend>[0];

interface AttributionContext {
  initialized?: boolean;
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

const ATTRIBUTION_KEY = "aird_attribution_v3";
const A7S_VISITOR_RE = /^[a-f0-9]{32}$/;

type A7sFn = {
  (cmd: "visitor"): string | null | undefined;
  (name: string, props?: Record<string, PrimitiveProp>): void;
  q?: unknown[][];
};

function getA7s(): A7sFn | undefined {
  if (typeof window === "undefined") return undefined;
  const w = window as Window & { a7s?: A7sFn };
  return typeof w.a7s === "function" ? w.a7s : undefined;
}

/**
 * Synchronously reads the A7s visitor ID when available.
 * Never awaits, never throws, and never delays checkout.
 */
export function readA7sVisitorId(): string | undefined {
  try {
    const id = getA7s()?.("visitor");
    if (typeof id === "string" && A7S_VISITOR_RE.test(id)) {
      return id;
    }
  } catch {
    // Attribution is optional.
  }
  return undefined;
}

export function buildWaffoCheckoutUrl(productKey: string): string {
  const base = `/api/v1/checkout/waffo?product=${encodeURIComponent(productKey)}`;
  const vid = readA7sVisitorId();
  return vid ? `${base}&a7s_vid=${encodeURIComponent(vid)}` : base;
}

function dispatchToA7s(name: FunnelEventName, payload: Record<string, PrimitiveProp>): void {
  try {
    const a7s = getA7s();
    if (!a7s) return;
    // A7s limits custom events to at most 16 primitive properties (strings <= 256 chars).
    const safeProps: Record<string, PrimitiveProp> = {};
    let count = 0;
    for (const [k, v] of Object.entries(payload)) {
      if (count >= 16) break;
      safeProps[k] = typeof v === "string" ? v.slice(0, 256) : v;
      count += 1;
    }
    a7s(name, safeProps);
  } catch {
    // Telemetry must never interrupt user flows.
  }
}
const ALLOWED_UTM_RE = /^[a-z0-9][a-z0-9_-]{0,31}$/;
const SECRET_PREFIX_RE =
  /^(sk|pk|rk|ak|ghp|gho|ghu|ghs|ghr|github_pat|glpat|xoxb|xoxp|eyj|ya29|bearer|token|secret|auth|apikey|api_key)[_-]?/i;
const SENSITIVE_SEGMENT_RE =
  /(^|[_-])(pat|token|secret|key|auth|bearer|jwt|sess|session|cookie|pwd|pass|ssn)([_-]|$)/i;
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const HEX_TOKEN_RE = /^[0-9a-f]{16,}$/i;
const PHONE_PATTERN_RE = /^\d{3}[-_]\d{3}[-_]\d{4}$/;
const ALLOWED_PATH_RE = /^\/[a-zA-Z0-9/_-]{0,99}$/;

const MAX_QUEUE_SIZE = 20;
const pendingQueue: QueuedEvent[] = [];
let flushTimer: ReturnType<typeof setInterval> | null = null;
let flushAttempts = 0;

export function sanitizeCampaignTag(raw: unknown): string | undefined {
  if (typeof raw !== "string") return undefined;
  const trimmed = raw.trim();
  if (!trimmed || trimmed.length > 32) return undefined;
  // Require strictly lowercase controlled campaign tags to block mixed-case random tokens (e.g. "QmZpRtVsLcNxWaYb").
  if (/[A-Z]/.test(trimmed)) return undefined;
  if (!ALLOWED_UTM_RE.test(trimmed)) return undefined;

  const digitsOnly = trimmed.replace(/\D/g, "");
  // Allow 8-digit YYYYMMDD campaign dates while rejecting phone numbers (e.g. 415-555-0123) and 9+ digit IDs.
  if (digitsOnly.length >= 9 || PHONE_PATTERN_RE.test(trimmed)) {
    return undefined;
  }

  if (
    SECRET_PREFIX_RE.test(trimmed) ||
    SENSITIVE_SEGMENT_RE.test(trimmed) ||
    UUID_RE.test(trimmed) ||
    HEX_TOKEN_RE.test(trimmed)
  ) {
    return undefined;
  }

  return trimmed;
}

function sanitizePath(raw: unknown): string | undefined {
  if (typeof raw !== "string") return undefined;
  const trimmed = raw.trim();
  if (!trimmed || !ALLOWED_PATH_RE.test(trimmed)) return "/";
  return trimmed;
}

function readStoredAttribution(): AttributionContext | null {
  try {
    const raw = window.sessionStorage.getItem(ATTRIBUTION_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return null;
    }
    const obj = parsed as Record<string, unknown>;
    if (obj.initialized !== true) {
      return null;
    }
    return {
      initialized: true,
      utm_source: sanitizeCampaignTag(obj.utm_source),
      utm_medium: sanitizeCampaignTag(obj.utm_medium),
      utm_campaign: sanitizeCampaignTag(obj.utm_campaign),
      utm_content: sanitizeCampaignTag(obj.utm_content),
      landing_path: typeof obj.landing_path === "string" ? sanitizePath(obj.landing_path) : "/",
    };
  } catch {
    return null;
  }
}

/**
 * Pure first-touch session attribution (strictly no-PII).
 * Captures the landing page and initial campaign snapshot exactly once per session so
 * organic first visits are never retroactively overwritten by mid-session query params.
 */
export function captureAttribution(): AttributionContext {
  if (typeof window === "undefined") return {};

  try {
    const existing = readStoredAttribution();
    if (existing) {
      return existing;
    }

    const params = new URLSearchParams(window.location.search);
    const snapshot: AttributionContext = {
      initialized: true,
      utm_source: sanitizeCampaignTag(params.get("utm_source")),
      utm_medium: sanitizeCampaignTag(params.get("utm_medium")),
      utm_campaign: sanitizeCampaignTag(params.get("utm_campaign")),
      utm_content: sanitizeCampaignTag(params.get("utm_content")),
      landing_path: sanitizePath(window.location.pathname) || "/",
    };

    try {
      window.sessionStorage.setItem(ATTRIBUTION_KEY, JSON.stringify(snapshot));
    } catch {
      // Ignore storage write failures in restricted browsing modes.
    }

    return snapshot;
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

    // Dispatch to A7s immediately (uses its own inline <head> queue stub, independent of Vercel Analytics).
    dispatchToA7s(name, payload);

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

export function scrubAnalyticsEvent(event: AnalyticsEventArg): AnalyticsEventArg | null {
  try {
    const baseOrigin =
      typeof window !== "undefined" && window.location?.origin
        ? window.location.origin
        : "https://www.airoomdesign.pro";
    const parsed = new URL(event.url, baseOrigin);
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
    // Drop unparseable URLs rather than leaking potentially sensitive raw query parameters.
    return null;
  }
}

export function FunnelAnalyticsProvider() {
  useEffect(() => {
    // Capture first-touch attribution globally on initial entry, even on non-funnel pages.
    captureAttribution();
  }, []);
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
