import { ROOM_PACKS, ROOM_PACK_DAYS } from "./room-billing";

/**
 * Waffo product mapping — AI Room Design Pro plans ↔ Waffo Pancake product IDs.
 *
 * `key` is the stable internal identifier used by the checkout route and pricing UI.
 * `waffoProductId` is filled in after `scripts/waffo-create-products.mjs` runs
 * (or after products are created manually in the Waffo dashboard).
 *
 * Prices/credits MUST mirror src/config/pricing-user.ts.
 */
export type WaffoProductType = "onetime" | "subscription";

export interface WaffoProductMapping {
  key: string;
  name: string;
  productType: WaffoProductType;
  priceUsd: number;
  credits: number;
  /** billing period for subscriptions */
  period?: "month" | "year";
  /** credits expiry days for this purchase (mirrors CREDIT_EXPIRATION) */
  expiryDays: number;
  /** Waffo PROD_xxx id — null until created */
  waffoProductId: string | null;
}

export const WAFFO_PRODUCTS: Record<string, WaffoProductMapping> = {
  "basic-monthly": { key: "basic-monthly", name: "Basic Plan", productType: "subscription", priceUsd: 9.9, credits: 280, period: "month", expiryDays: 30, waffoProductId: null },
  "pro-monthly": { key: "pro-monthly", name: "Pro Plan", productType: "subscription", priceUsd: 29.9, credits: 960, period: "month", expiryDays: 30, waffoProductId: null },
  "ultimate-monthly": { key: "ultimate-monthly", name: "Ultimate Plan", productType: "subscription", priceUsd: 79.9, credits: 2850, period: "month", expiryDays: 30, waffoProductId: null },
  "basic-yearly": { key: "basic-yearly", name: "Basic Plan (Yearly)", productType: "subscription", priceUsd: 99, credits: 3360, period: "year", expiryDays: 30, waffoProductId: null },
  "pro-yearly": { key: "pro-yearly", name: "Pro Plan (Yearly)", productType: "subscription", priceUsd: 299, credits: 11520, period: "year", expiryDays: 30, waffoProductId: null },
  "ultimate-yearly": { key: "ultimate-yearly", name: "Ultimate Plan (Yearly)", productType: "subscription", priceUsd: 799, credits: 34200, period: "year", expiryDays: 30, waffoProductId: null },
  "starter-pack": { key: "starter-pack", ...ROOM_PACKS["starter-pack"], productType: "onetime", expiryDays: ROOM_PACK_DAYS, waffoProductId: "PROD_09pCFlFHogFOgcUFjPvDkg" },
  "standard-pack": { key: "standard-pack", ...ROOM_PACKS["standard-pack"], productType: "onetime", expiryDays: ROOM_PACK_DAYS, waffoProductId: "PROD_3porKYpB8jZ9dE8Txzinba" },
  "pro-pack": { key: "pro-pack", ...ROOM_PACKS["pro-pack"], productType: "onetime", expiryDays: ROOM_PACK_DAYS, waffoProductId: "PROD_2dysJLRWRNl4TrIlWgmHnB" },
};

export function getWaffoProductByKey(key: string): WaffoProductMapping | null {
  return WAFFO_PRODUCTS[key] ?? null;
}

export function getWaffoEnabledProducts(): WaffoProductMapping[] {
  return Object.values(WAFFO_PRODUCTS).filter((p) => !!p.waffoProductId);
}
