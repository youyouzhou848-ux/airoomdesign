/**
 * Server-side A7s Analytics revenue reporter for Waffo Pancake webhooks.
 *
 * Uses `A7S_SECRET_KEY` from the server environment (never logged or committed).
 * Reporting is strictly best-effort and idempotent on (kind, order_id), so any
 * network error never interrupts credit granting or webhook acknowledgment.
 * Never send PII (emails, names, user IDs) as order_id or properties.
 */

const A7S_COLLECT_URL = "https://a7s.ai/api/collect";
const A7S_VISITOR_RE = /^[a-f0-9]{32}$/;

export type A7sRevenueKind = "payment" | "renewal" | "refund";

export interface ReportA7sRevenueParams {
  kind: A7sRevenueKind;
  orderId: string;
  amount: number;
  currency?: string;
  visitor?: string;
  mode?: string;
}

export function resolveWaffoRevenueAmount(
  data: Record<string, unknown>,
  fallbackUsd: number
): { amount: number; currency: string } {
  const candidates = [data.paidAmount, data.refundAmount, data.amount, data.totalAmount];
  for (const raw of candidates) {
    const num =
      typeof raw === "number"
        ? raw
        : typeof raw === "string" && raw.trim() !== ""
        ? Number(raw)
        : NaN;
    if (Number.isFinite(num) && num > 0) {
      const currency =
        typeof data.currency === "string" && /^[A-Za-z]{3}$/.test(data.currency.trim())
          ? data.currency.trim().toUpperCase()
          : "USD";
      return { amount: num, currency };
    }
  }
  return { amount: fallbackUsd, currency: "USD" };
}

export async function reportA7sRevenue(params: ReportA7sRevenueParams): Promise<void> {
  // Never pollute production revenue reports with sandbox test orders.
  if (params.mode === "test") return;

  const secretKey = process.env.A7S_SECRET_KEY?.trim();
  if (!secretKey) return;

  const orderId = params.orderId.trim().slice(0, 256);
  if (!orderId || !Number.isFinite(params.amount) || params.amount <= 0) return;

  const currency =
    typeof params.currency === "string" && /^[A-Za-z]{3}$/.test(params.currency.trim())
      ? params.currency.trim().toUpperCase()
      : "USD";

  const eventPayload: Record<string, string | number> = {
    kind: params.kind,
    order_id: orderId,
    amount: Math.round(params.amount * 100) / 100,
    currency,
    t: Math.floor(Date.now() / 1000),
  };

  if (typeof params.visitor === "string" && A7S_VISITOR_RE.test(params.visitor)) {
    eventPayload.visitor = params.visitor;
  }

  try {
    const res = await fetch(A7S_COLLECT_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${secretKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ events: [eventPayload] }),
      signal: AbortSignal.timeout(4000),
    });
    if (!res.ok) {
      console.warn(`[A7s Revenue] Non-2xx response (${res.status}) for ${params.kind} ${orderId}`);
    }
  } catch (err) {
    console.warn(
      `[A7s Revenue] Failed to report ${params.kind} ${orderId}:`,
      err instanceof Error ? err.message : "unknown error"
    );
  }
}
