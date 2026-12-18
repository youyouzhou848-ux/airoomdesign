import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { getWaffoClient, isWaffoConfigured } from "@/services/waffo";
import { getWaffoProductByKey } from "@/config/waffo-products";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

/**
 * GET /api/v1/checkout/waffo?product=<key>
 *
 * Requires an authenticated session. Creates a Waffo Pancake checkout session
 * bound to the current user (userId passed via metadata → webhook) and
 * redirects the browser to the hosted checkout page.
 */
export async function GET(request: NextRequest) {
  const session = await auth.api.getSession({ headers: await headers() });
  const user = session?.user;
  if (!user?.id) {
    const appUrl = process.env.NEXT_PUBLIC_APP_URL || new URL(request.url).origin;
    return NextResponse.redirect(`${appUrl}/login?from=/pricing`);
  }

  const key = request.nextUrl.searchParams.get("product") || "";
  const rawA7sVid = request.nextUrl.searchParams.get("a7s_vid") || "";
  const a7sVisitorId = /^[a-f0-9]{32}$/.test(rawA7sVid) ? rawA7sVid : undefined;
  const product = getWaffoProductByKey(key);
  if (!product) {
    return NextResponse.json({ error: "Unknown product" }, { status: 400 });
  }
  if (!product.waffoProductId) {
    return NextResponse.json(
      { error: "This product is not available for purchase yet." },
      { status: 503 }
    );
  }
  if (!isWaffoConfigured()) {
    return NextResponse.json(
      { error: "Payment provider is not configured." },
      { status: 503 }
    );
  }

  try {
    const client = getWaffoClient();
    const appUrl = process.env.NEXT_PUBLIC_APP_URL || new URL(request.url).origin;
    const sess = await client.checkout.createSession({
      productId: product.waffoProductId,
      productType: product.productType,
      currency: "USD",
      buyerEmail: user.email || undefined,
      successUrl: `${appUrl}/?payment=success&product=${product.key}#studio`,
      metadata: {
        userId: user.id,
        productKey: product.key,
        credits: product.credits,
        expiryDays: product.expiryDays,
        productType: product.productType,
        ...(a7sVisitorId ? { a7s_visitor_id: a7sVisitorId } : {}),
      },
    });
    return NextResponse.redirect(sess.checkoutUrl);
  } catch (error) {
    console.error("[Waffo Checkout] Failed to create session:", error);
    return NextResponse.json(
      { error: "Failed to start checkout. Please try again later." },
      { status: 502 }
    );
  }
}
