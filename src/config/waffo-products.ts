/**
 * Waffo product mapping — nanovideo internal plans ↔ Waffo Pancake product IDs.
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
  "basic-monthly": { key: "basic-monthly", name: "Basic Plan", productType: "subscription", priceUsd: 9.9, credits: 280, period: "month", expiryDays: 30, waffoProductId: "PROD_2kqxfGntxJTx97fkm8stz2" },
  "pro-monthly": { key: "pro-monthly", name: "Pro Plan", productType: "subscription", priceUsd: 29.9, credits: 960, period: "month", expiryDays: 30, waffoProductId: "PROD_2poA9clS5k9ywiU7Rg7Btc" },
  "ultimate-monthly": { key: "ultimate-monthly", name: "Ultimate Plan", productType: "subscription", priceUsd: 79.9, credits: 2850, period: "month", expiryDays: 30, waffoProductId: "PROD_1qdm5bcO08ySYHM6orWSEc" },
  "basic-yearly": { key: "basic-yearly", name: "Basic Plan (Yearly)", productType: "subscription", priceUsd: 99, credits: 3360, period: "year", expiryDays: 30, waffoProductId: "PROD_3dQjm8FD1xndvA8QljMWSt" },
  "pro-yearly": { key: "pro-yearly", name: "Pro Plan (Yearly)", productType: "subscription", priceUsd: 299, credits: 11520, period: "year", expiryDays: 30, waffoProductId: "PROD_6dtsCljPcnioPx7XhAvMP3" },
  "ultimate-yearly": { key: "ultimate-yearly", name: "Ultimate Plan (Yearly)", productType: "subscription", priceUsd: 799, credits: 34200, period: "year", expiryDays: 30, waffoProductId: "PROD_1krgA4uluK1iAynGcGAIvR" },
  "starter-pack": { key: "starter-pack", name: "Starter Pack", productType: "onetime", priceUsd: 14.9, credits: 280, expiryDays: 365, waffoProductId: "PROD_0OeVwXFMToLcnt5FJYpNzk" },
  "standard-pack": { key: "standard-pack", name: "Standard Pack", productType: "onetime", priceUsd: 39.9, credits: 960, expiryDays: 365, waffoProductId: "PROD_52BGkQ9r3jv1YtI3B9a05y" },
  "pro-pack": { key: "pro-pack", name: "Pro Pack", productType: "onetime", priceUsd: 99.9, credits: 2850, expiryDays: 365, waffoProductId: "PROD_37JfXnWxCP9I7x4ulrCsVJ" },
};

export function getWaffoProductByKey(key: string): WaffoProductMapping | null {
  return WAFFO_PRODUCTS[key] ?? null;
}

export function getWaffoEnabledProducts(): WaffoProductMapping[] {
  return Object.values(WAFFO_PRODUCTS).filter((p) => !!p.waffoProductId);
}
