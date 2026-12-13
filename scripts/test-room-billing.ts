// Run with pnpm exec tsx scripts/test-room-billing.ts. No provider or database access.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { CREDITS_CONFIG } from "../src/config/credits";
import { PACK_SUMMARY, ROOM_PACKS, ROOM_RENDER_CREDITS, roomOffer } from "../src/config/room-billing";
import { getWaffoProductByKey } from "../src/config/waffo-products";

const llms = readFileSync("public/llms.txt", "utf8");
assert.equal(ROOM_RENDER_CREDITS, 10);
assert.deepEqual(CREDITS_CONFIG.registerGift, { enabled: true, amount: 10, expireDays: 30 });
assert.ok(llms.includes("10 credits per render"));
assert.ok(llms.includes("valid for 365 days"));
assert.ok(llms.includes("one free render (10 credits, valid for 30 days)"));

for (const [key, price, credits, count, unit] of [
  ["starter-pack", "$14.90", 280, 28, "$0.53"],
  ["standard-pack", "$39.90", 960, 96, "$0.42"],
  ["pro-pack", "$99.90", 2850, 285, "$0.35"],
] as const) {
  const product = getWaffoProductByKey(key);
  assert.ok(product?.waffoProductId);
  assert.equal(product.productType, "onetime");
  assert.equal(product.credits, credits);
  assert.equal(product.expiryDays, 365);
  assert.equal("$" + product.priceUsd.toFixed(2), price);
  const offer = roomOffer(ROOM_PACKS[key]);
  assert.equal(offer.price, price);
  assert.equal(offer.renders, count);
  assert.equal(offer.perRender, unit);
  assert.equal(offer.renders * ROOM_RENDER_CREDITS, product.credits);
  assert.ok(PACK_SUMMARY.includes(offer.summary));
  assert.ok(llms.includes(offer.summary));
}
console.log("PASS: room billing, trial, Waffo mapping and public offers");
