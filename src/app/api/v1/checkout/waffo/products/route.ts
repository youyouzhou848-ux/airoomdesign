import { NextResponse } from "next/server";
import { getWaffoEnabledProducts } from "@/config/waffo-products";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

/**
 * GET /api/v1/checkout/waffo/products
 * Public: returns the internal product keys that are purchasable via Waffo
 * right now (i.e. have a mapped Waffo product id). Empty array until the
 * merchant keys and product mapping are configured.
 */
export async function GET() {
  return NextResponse.json({
    keys: getWaffoEnabledProducts().map((p) => p.key),
  });
}
