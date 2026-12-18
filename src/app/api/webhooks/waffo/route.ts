import { NextRequest, NextResponse } from "next/server";
import { creditService, CreditTransType } from "@/services/credit";
import { creditPackages, db } from "@/db";
import { eq } from "drizzle-orm";
import { getWaffoProductByKey } from "@/config/waffo-products";
import { reportA7sRevenue, resolveWaffoRevenueAmount } from "@/lib/analytics/a7s-revenue";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

/**
 * POST /api/webhooks/waffo — Waffo Pancake payment webhook.
 *
 * Signature: RSA-SHA256 in `x-waffo-signature`, verified by the SDK against
 * embedded test/prod public keys. Body MUST be read as raw text.
 *
 * Payment events handled (per @waffo/pancake-ts WebhookEventData):
 *  - order.completed                → one-time pack payment: grant credits once per orderId
 *  - subscription.payment_succeeded → subscription charge (first + renewals): grant credits once per payment
 *  - subscription.activated         → lifecycle status only (ignored for credits; first charge is granted by subscription.payment_succeeded)
 *  - refund.succeeded               → log for manual reconciliation (phase 2)
 *
 * Credit amounts come from checkout metadata (userId/productKey/credits set at
 * session creation), falling back to the internal product mapping by productKey.
 */
export async function POST(request: NextRequest) {
  const body = await request.text(); // MUST be raw text for signature verification
  const sig = request.headers.get("x-waffo-signature");

  let event: {
    id: string;
    eventType: string;
    eventId: string;
    mode: string;
    data: Record<string, unknown> & {
      orderId?: string;
      paymentId?: string;
      productName?: string;
    };
    metadata?: Record<string, unknown>;
  };

  try {
    // Lazy import keeps the SDK's embedded keys out of unrelated code paths.
    const { verifyWebhook } = await import("@waffo/pancake-ts");
    event = verifyWebhook(
      body,
      sig || "",
      { environment: process.env.WAFFO_WEBHOOK_ENV === "test" ? "test" : "prod" }
    ) as typeof event;
  } catch {
    return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
  }

  try {
    const eventType = event.eventType;
    const metadata = (event.metadata ?? {}) as Record<string, unknown>;
    const data = event.data ?? {};
    // Waffo puts checkout metadata in data.orderMetadata (verified against a
    // live sandbox order.completed payload 2026-11-29); fall back to
    // data.metadata and top-level metadata for forward compatibility.
    const meta = (
      (typeof data.orderMetadata === "object" && data.orderMetadata
        ? data.orderMetadata
        : typeof data.metadata === "object" && data.metadata
        ? data.metadata
        : metadata) as Record<string, unknown>
    );

    const userId = typeof meta.userId === "string" ? meta.userId : undefined;
    const productKey = typeof meta.productKey === "string" ? meta.productKey : "";
    const a7sVisitorId =
      typeof meta.a7s_visitor_id === "string" && /^[a-f0-9]{32}$/.test(meta.a7s_visitor_id)
        ? meta.a7s_visitor_id
        : undefined;
    const product = getWaffoProductByKey(productKey);

    if (
      eventType === "refund.succeeded" ||
      eventType === "chargeback.created" ||
      eventType === "chargeback.opened" ||
      eventType === "chargeback.lost"
    ) {
      const targetOrderId = typeof data.orderId === "string" ? data.orderId : "";
      if (!targetOrderId) {
        console.warn(`[Waffo Webhook] ${eventType} missing data.orderId — skipped clawback.`);
        return NextResponse.json({ received: true, reclaimedCredits: 0 });
      }
      const clawback = await creditService.clawbackByOrderId({
        orderId: targetOrderId,
        userId,
        reason: `Waffo ${eventType}: ${targetOrderId} (${event.mode})`,
      });
      if (eventType === "refund.succeeded" || eventType === "chargeback.lost") {
        const rev = resolveWaffoRevenueAmount(data, product?.priceUsd ?? 0);
        if (rev.amount > 0) {
          await reportA7sRevenue({
            kind: "refund",
            orderId: `wa_ord_${targetOrderId}`,
            amount: rev.amount,
            currency: rev.currency,
            visitor: a7sVisitorId,
            mode: event.mode,
          });
        }
      }
      console.log(
        `[Waffo Webhook] ♻️ ${eventType} for ${targetOrderId}: reclaimed ${clawback.reclaimedCredits} credits across ${clawback.packagesAffected} package(s)`
      );
      return NextResponse.json({ received: true, ...clawback });
    }

    if (eventType === "refund.failed") {
      console.log(
        `[Waffo Webhook] ${eventType} for order ${data.orderId ?? "?"} — no credit change.`
      );
      return NextResponse.json({ received: true });
    }

    // Only the two pure payment events grant credits:
    // - one-time orders: `order.completed`
    // - subscriptions (initial + renewals): `subscription.payment_succeeded`
    // `subscription.activated` is a lifecycle event that fires alongside
    // `subscription.payment_succeeded` on first payment and MUST NOT grant credits.
    const isPaymentEvent =
      eventType === "order.completed" ||
      eventType === "subscription.payment_succeeded";

    if (!isPaymentEvent) {
      return NextResponse.json({ received: true, ignored: eventType });
    }

    if (!userId || !product) {
      console.error(
        `[Waffo Webhook] ❌ Cannot resolve userId/product for event ${event.id} (productKey=${productKey})`
      );
      // Non-2xx so Waffo retries once the mapping is fixed.
      return NextResponse.json({ error: "Unresolvable webhook payload" }, { status: 400 });
    }

    // Guard against cross-event double-grant if Waffo emits order.completed for a subscription
    if (product.productType === "subscription" && eventType !== "subscription.payment_succeeded") {
      console.log(
        `[Waffo Webhook] ℹ️ Ignoring ${eventType} for subscription ${product.key}; waiting for subscription.payment_succeeded`
      );
      return NextResponse.json({ received: true, ignored: eventType });
    }
    if (product.productType === "onetime" && eventType !== "order.completed") {
      console.log(
        `[Waffo Webhook] ℹ️ Ignoring ${eventType} for one-time pack ${product.key}`
      );
      return NextResponse.json({ received: true, ignored: eventType });
    }

    const transType =
      product.productType === "subscription"
        ? CreditTransType.SUBSCRIPTION
        : CreditTransType.ORDER_PAY;

    // Stable payment-level idempotency key that also embeds orderId so refunds can claw back cleanly:
    // - one-time: wa_ord_<orderId>
    // - subscription: wa_sub_<orderId>_<paymentId|eventId> (each billing cycle grants once, traceable to orderId)
    const paymentToken =
      (typeof data.paymentId === "string" && data.paymentId) ||
      event.eventId ||
      event.id;
    const orderNo =
      eventType === "order.completed" && typeof data.orderId === "string" && data.orderId
        ? `wa_ord_${data.orderId}`
        : typeof data.orderId === "string" && data.orderId
        ? `wa_sub_${data.orderId}_${paymentToken}`
        : `wa_pay_${paymentToken}`;

    // Fast-path idempotent check (atomic advisory-lock dedup also runs inside recharge())
    const [existing] = await db
      .select({ id: creditPackages.id })
      .from(creditPackages)
      .where(eq(creditPackages.orderNo, orderNo))
      .limit(1);
    if (existing) {
      console.log(`[Waffo Webhook] ⚠️ Duplicate ignored: ${orderNo}`);
      return NextResponse.json({ received: true, duplicate: true });
    }

    await creditService.recharge({
      userId,
      credits: product.credits,
      orderNo,
      transType,
      expiryDays: product.expiryDays,
      remark: `Waffo payment: ${data.productName || product.name} (${event.mode})`,
    });

    const rev = resolveWaffoRevenueAmount(data, product.priceUsd);
    await reportA7sRevenue({
      kind: "payment",
      orderId: orderNo,
      amount: rev.amount,
      currency: rev.currency,
      visitor: a7sVisitorId,
      mode: event.mode,
    });

    console.log(`[Waffo Webhook] ✅ Granted ${product.credits} credits to ${userId} (${orderNo}, ${eventType})`);
    return NextResponse.json({ received: true });
  } catch (error) {
    console.error("[Waffo Webhook] Processing error:", error);
    // 500 so Waffo retries this delivery.
    return NextResponse.json({ error: "Webhook processing failed" }, { status: 500 });
  }
}
