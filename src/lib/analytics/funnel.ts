"use client";

import { useEffect, useRef } from "react";
import { track } from "@vercel/analytics";

export type FunnelEventName =
  | "landing_view"
  | "sample_select"
  | "upload_click"
  | "upload_success"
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
  | "checkout_start";

type PrimitiveProp = string | number | boolean;
type FunnelProps = Record<string, PrimitiveProp | null | undefined>;

interface AttributionContext {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  ref?: string;
  landing_path?: string;
  referrer_host?: string;
}

const ATTRIBUTION_KEY = "aird_attribution_v1";

function sanitizeValue(val: string | null | undefined, maxLen = 80): string | undefined {
  if (!val) return undefined;
  const trimmed = val.trim();
  if (!trimmed) return undefined;
  return trimmed.slice(0, maxLen);
}

function getReferrerHost(): string | undefined {
  if (typeof document === "undefined" || !document.referrer) return undefined;
  try {
    const parsed = new URL(document.referrer);
    if (typeof window !== "undefined" && parsed.hostname === window.location.hostname) {
      return undefined;
    }
    return sanitizeValue(parsed.hostname, 64);
  } catch {
    return undefined;
  }
}

export function captureAttribution(): AttributionContext {
  if (typeof window === "undefined") return {};

  let stored: AttributionContext = {};
  try {
    const raw = window.sessionStorage.getItem(ATTRIBUTION_KEY);
    if (raw) {
      stored = JSON.parse(raw) as AttributionContext;
    }
  } catch {
    // Ignore storage errors in private browsing modes.
  }

  const params = new URLSearchParams(window.location.search);
  const incoming: AttributionContext = {
    utm_source: sanitizeValue(params.get("utm_source")),
    utm_medium: sanitizeValue(params.get("utm_medium")),
    utm_campaign: sanitizeValue(params.get("utm_campaign")),
    utm_content: sanitizeValue(params.get("utm_content")),
    ref: sanitizeValue(params.get("ref")),
  };

  const hasIncomingCampaign = Boolean(
    incoming.utm_source ||
      incoming.utm_medium ||
      incoming.utm_campaign ||
      incoming.utm_content ||
      incoming.ref
  );

  const merged: AttributionContext = {
    utm_source: hasIncomingCampaign ? incoming.utm_source : stored.utm_source,
    utm_medium: hasIncomingCampaign ? incoming.utm_medium : stored.utm_medium,
    utm_campaign: hasIncomingCampaign ? incoming.utm_campaign : stored.utm_campaign,
    utm_content: hasIncomingCampaign ? incoming.utm_content : stored.utm_content,
    ref: hasIncomingCampaign ? incoming.ref : stored.ref,
    landing_path: stored.landing_path || sanitizeValue(window.location.pathname, 100),
    referrer_host: stored.referrer_host || getReferrerHost(),
  };

  try {
    window.sessionStorage.setItem(ATTRIBUTION_KEY, JSON.stringify(merged));
  } catch {
    // Ignore storage write failures.
  }

  return merged;
}

export function trackFunnelEvent(name: FunnelEventName, props: FunnelProps = {}): void {
  if (typeof window === "undefined") return;

  const attribution = captureAttribution();
  const payload: Record<string, PrimitiveProp> = {
    path: sanitizeValue(window.location.pathname, 100) ?? "/",
  };

  if (attribution.utm_source) payload.utm_source = attribution.utm_source;
  if (attribution.utm_medium) payload.utm_medium = attribution.utm_medium;
  if (attribution.utm_campaign) payload.utm_campaign = attribution.utm_campaign;
  if (attribution.utm_content) payload.utm_content = attribution.utm_content;
  if (attribution.ref) payload.ref = attribution.ref;
  if (attribution.referrer_host) payload.referrer_host = attribution.referrer_host;

  for (const [key, value] of Object.entries(props)) {
    if (value === null || value === undefined) continue;
    payload[key] = typeof value === "string" ? value.slice(0, 100) : value;
  }

  try {
    track(name, payload);
  } catch {
    // Never break UI interactions if analytics is blocked by an ad blocker.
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

export function FunnelPageView({
  event = "landing_view",
  mode,
  pageKey,
}: {
  event?: "landing_view" | "pricing_view";
  mode?: string;
  pageKey?: string;
}) {
  const trackedRef = useRef<string | null>(null);

  useEffect(() => {
    const key = `${event}:${window.location.pathname}:${window.location.search}`;
    if (trackedRef.current === key) return;
    trackedRef.current = key;
    trackFunnelEvent(event, {
      mode,
      page_key: pageKey,
    });
  }, [event, mode, pageKey]);

  return null;
}
