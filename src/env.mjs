import { createEnv } from "@t3-oss/env-nextjs";
import { z } from "zod";

export const env = createEnv({
  server: {
    // Better Auth secret (required)
    BETTER_AUTH_SECRET: z.string().min(1),
    // Stripe (optional - Creem is the primary payment provider)
    STRIPE_API_KEY: z.string().optional(),
    STRIPE_WEBHOOK_SECRET: z.string().optional(),
    // Creem API
    CREEM_API_KEY: z.string().optional(),
    CREEM_WEBHOOK_SECRET: z.string().optional(),
    // Feature flag: enable Creem Customer Credits wallet billing (required for Creem Gen AI compliance)
    CREEM_CUSTOMER_CREDITS_ENABLED: z.string().optional(),
    // Optional dedicated moderation key; overrides CREEM_API_KEY for screening calls only.
    // Use when the payments key is revoked/rotated independently of the moderation key.
    CREEM_MODERATION_API_KEY: z.string().optional(),
    // Moderation provider switch: off|none explicitly disables screening (generation
    // continues; Creem Customer Credits must stay off). Unset => Creem moderation.
    MODERATION_PROVIDER: z.string().optional(),
    // Waffo Pancake (merchant-of-record payments). Server-side only.
    WAFFO_MERCHANT_ID: z.string().optional(),
    WAFFO_PRIVATE_KEY: z.string().optional(),
    WAFFO_PRIVATE_KEY_BASE64: z.string().optional(),
    WAFFO_STORE_ID: z.string().optional(),
  },
  client: {
    NEXT_PUBLIC_APP_URL: z.string().min(1),
    NEXT_PUBLIC_STRIPE_PRO_PRODUCT_ID: z.string().optional(),
    NEXT_PUBLIC_STRIPE_PRO_MONTHLY_PRICE_ID: z.string().optional(),
    NEXT_PUBLIC_STRIPE_PRO_YEARLY_PRICE_ID: z.string().optional(),
    NEXT_PUBLIC_STRIPE_BUSINESS_PRODUCT_ID: z.string().optional(),
    NEXT_PUBLIC_STRIPE_BUSINESS_MONTHLY_PRICE_ID: z.string().optional(),
    NEXT_PUBLIC_STRIPE_BUSINESS_YEARLY_PRICE_ID: z.string().optional(),
    NEXT_PUBLIC_POSTHOG_KEY: z.string().optional(),
    NEXT_PUBLIC_POSTHOG_HOST: z.string().optional(),
  },
  runtimeEnv: {
    BETTER_AUTH_SECRET: process.env.BETTER_AUTH_SECRET,
    STRIPE_API_KEY: process.env.STRIPE_API_KEY,
    STRIPE_WEBHOOK_SECRET: process.env.STRIPE_WEBHOOK_SECRET,
    CREEM_API_KEY: process.env.CREEM_API_KEY,
    CREEM_WEBHOOK_SECRET: process.env.CREEM_WEBHOOK_SECRET,
    CREEM_CUSTOMER_CREDITS_ENABLED: process.env.CREEM_CUSTOMER_CREDITS_ENABLED,
    CREEM_MODERATION_API_KEY: process.env.CREEM_MODERATION_API_KEY,
    MODERATION_PROVIDER: process.env.MODERATION_PROVIDER,
    WAFFO_MERCHANT_ID: process.env.WAFFO_MERCHANT_ID,
    WAFFO_PRIVATE_KEY: process.env.WAFFO_PRIVATE_KEY,
    WAFFO_PRIVATE_KEY_BASE64: process.env.WAFFO_PRIVATE_KEY_BASE64,
    WAFFO_STORE_ID: process.env.WAFFO_STORE_ID,
    NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
    NEXT_PUBLIC_STRIPE_PRO_PRODUCT_ID:
      process.env.NEXT_PUBLIC_STRIPE_PRO_PRODUCT_ID,
    NEXT_PUBLIC_STRIPE_PRO_MONTHLY_PRICE_ID:
      process.env.NEXT_PUBLIC_STRIPE_PRO_MONTHLY_PRICE_ID,
    NEXT_PUBLIC_STRIPE_PRO_YEARLY_PRICE_ID:
      process.env.NEXT_PUBLIC_STRIPE_PRO_YEARLY_PRICE_ID,
    NEXT_PUBLIC_STRIPE_BUSINESS_PRODUCT_ID:
      process.env.NEXT_PUBLIC_STRIPE_BUSINESS_PRODUCT_ID,
    NEXT_PUBLIC_STRIPE_BUSINESS_MONTHLY_PRICE_ID:
      process.env.NEXT_PUBLIC_STRIPE_BUSINESS_MONTHLY_PRICE_ID,
    NEXT_PUBLIC_STRIPE_BUSINESS_YEARLY_PRICE_ID:
      process.env.NEXT_PUBLIC_STRIPE_BUSINESS_YEARLY_PRICE_ID,
    NEXT_PUBLIC_POSTHOG_KEY: process.env.NEXT_PUBLIC_POSTHOG_KEY,
    NEXT_PUBLIC_POSTHOG_HOST: process.env.NEXT_PUBLIC_POSTHOG_HOST,
  },
});
