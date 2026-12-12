/**
 * One-shot script: create all nanovideo products in Waffo Pancake store
 * STO_7IjoFM0FL67yWwAD3IbdH2 and print the PROD ids to fill into
 * src/config/waffo-products.ts.
 *
 * Usage:
 *   WAFFO_MERCHANT_ID=... WAFFO_PRIVATE_KEY=... node scripts/waffo-create-products.mjs
 *
 * Products are created in the TEST environment by default; publish each one
 * from the dashboard (or call .publish()) before going live.
 */
const STORE_ID = process.env.WAFFO_STORE_ID || "STO_7IjoFM0FL67yWwAD3IbdH2";

const PRODUCTS = [
  { key: "basic-monthly", type: "subscription", name: "NanoVideo Basic Plan", period: "monthly", price: "9.90" },
  { key: "pro-monthly", type: "subscription", name: "NanoVideo Pro Plan", period: "monthly", price: "29.90" },
  { key: "ultimate-monthly", type: "subscription", name: "NanoVideo Ultimate Plan", period: "monthly", price: "79.90" },
  { key: "basic-yearly", type: "subscription", name: "NanoVideo Basic Plan (Yearly)", period: "yearly", price: "99.00" },
  { key: "pro-yearly", type: "subscription", name: "NanoVideo Pro Plan (Yearly)", period: "yearly", price: "299.00" },
  { key: "ultimate-yearly", type: "subscription", name: "NanoVideo Ultimate Plan (Yearly)", period: "yearly", price: "799.00" },
  { key: "starter-pack", type: "onetime", name: "NanoVideo Starter Pack (280 credits)", price: "14.90" },
  { key: "standard-pack", type: "onetime", name: "NanoVideo Standard Pack (960 credits)", price: "39.90" },
  { key: "pro-pack", type: "onetime", name: "NanoVideo Pro Pack (2850 credits)", price: "99.90" },
];

const { WaffoPancake } = await import("@waffo/pancake-ts");

const privateKey = process.env.WAFFO_PRIVATE_KEY_BASE64
  ? Buffer.from(process.env.WAFFO_PRIVATE_KEY_BASE64, "base64").toString("utf-8")
  : process.env.WAFFO_PRIVATE_KEY;

const client = new WaffoPancake({
  merchantId: process.env.WAFFO_MERCHANT_ID,
  privateKey,
});

console.log(`Creating ${PRODUCTS.length} products in store ${STORE_ID}...\n`);
for (const p of PRODUCTS) {
  try {
    if (p.type === "subscription") {
      const { product } = await client.subscriptionProducts.create({
        storeId: STORE_ID,
        name: p.name,
        billingPeriod: p.period,
        prices: { USD: { amount: p.price, taxIncluded: true, taxCategory: "saas" } },
        metadata: { internalKey: p.key },
      });
      console.log(`${p.key}: ${product.id}`);
    } else {
      const { product } = await client.onetimeProducts.create({
        storeId: STORE_ID,
        name: p.name,
        prices: { USD: { amount: p.price, taxIncluded: true, taxCategory: "saas" } },
        metadata: { internalKey: p.key },
      });
      console.log(`${p.key}: ${product.id}`);
    }
  } catch (err) {
    console.error(`${p.key}: FAILED —`, err?.errors?.[0]?.message || err?.message || err);
  }
}
console.log("\nFill these PROD ids into src/config/waffo-products.ts, then commit + deploy.");
