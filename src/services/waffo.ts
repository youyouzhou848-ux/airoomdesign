/**
 * Waffo Pancake payment service (server-side only)
 *
 * Docs: https://docs.waffo.ai/zh/integrate/skill
 * SDK: @waffo/pancake-ts — Merchant API Key auth, RSA-signed requests.
 *
 * Env required (Dashboard → 集成/API & Development):
 *   WAFFO_MERCHANT_ID   — Merchant ID (NOT the STO_ store id)
 *   WAFFO_PRIVATE_KEY   — RSA private key (PEM or base64-encoded PEM)
 *
 * The client is lazily initialised: a missing key degrades to
 * `isWaffoConfigured() === false` instead of crashing the app.
 */
import { WaffoPancake } from "@waffo/pancake-ts";

export interface WaffoClientLike {
  checkout: {
    createSession(params: {
      productId: string;
      productType: "onetime" | "subscription";
      currency: string;
      buyerEmail?: string;
      successUrl?: string;
      metadata?: Record<string, unknown>;
    }): Promise<{ checkoutUrl: string; sessionId: string; expiresAt?: string }>;
  };
}

type WaffoCtor = new (opts: { merchantId: string; privateKey: string }) => WaffoClientLike;

let cached: WaffoClientLike | null = null;

export function isWaffoConfigured(): boolean {
  return (
    !!process.env.WAFFO_MERCHANT_ID?.trim() &&
    !!(process.env.WAFFO_PRIVATE_KEY?.trim() || process.env.WAFFO_PRIVATE_KEY_BASE64?.trim())
  );
}

export function getWaffoClient(): WaffoClientLike {
  if (cached) return cached;
  const merchantId = process.env.WAFFO_MERCHANT_ID?.trim();
  const privateKeyPem = process.env.WAFFO_PRIVATE_KEY?.trim();
  const privateKeyB64 = process.env.WAFFO_PRIVATE_KEY_BASE64?.trim();
  const privateKey = privateKeyPem || (privateKeyB64 ? Buffer.from(privateKeyB64, "base64").toString("utf-8") : "");
  if (!merchantId || !privateKey) {
    throw new Error("Waffo is not configured: set WAFFO_MERCHANT_ID and WAFFO_PRIVATE_KEY (or WAFFO_PRIVATE_KEY_BASE64).");
  }
  cached = new (WaffoPancake as unknown as WaffoCtor)({ merchantId, privateKey });
  return cached;
}

export function getWaffoStoreId(): string {
  return process.env.WAFFO_STORE_ID?.trim() || "STO_0TbszkFU9q4iz0fjv9IM07";
}

export type { WaffoPancake };
