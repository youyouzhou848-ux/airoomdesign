// ============================================================================
// IMPORTS
// ============================================================================

// Better Auth & Plugins
import { betterAuth } from "better-auth";
import { creem } from "@creem_io/better-auth";
import { magicLink } from "better-auth/plugins";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { nextCookies } from "better-auth/next-js";

// Services
import {
  CreditTransType,
  creditService,
} from "@/services/credit";
import {
  creemCreditsService,
  isCreemCustomerCreditsEnabled,
} from "@/services/creem-credits";

// Configuration
import {
  getProductById,
  getProductExpiryDays,
} from "@/config/credits";

// Database
import { creditPackages, db, users } from "@/db";
import * as schema from "@/db/schema";
import { eq } from "drizzle-orm";

// Environment
import { env } from "./env.mjs";

// ============================================================================
// PROXY CONFIGURATION (for Google OAuth in China)
// ============================================================================

// IMPORTANT: Proxy should ONLY be used in local development, never in production
const isDevelopment = process.env.NODE_ENV === 'development';
const PROXY_URL = isDevelopment ? (process.env.HTTPS_PROXY || process.env.HTTP_PROXY) : undefined;

if (PROXY_URL) {
  console.log('[Auth] ⚠️  Proxy configured for LOCAL DEVELOPMENT only:', PROXY_URL);
  console.log('[Auth] 💡 If Google OAuth fails, install undici: npm install undici --save');
} else if (!isDevelopment && (process.env.HTTPS_PROXY || process.env.HTTP_PROXY)) {
  console.warn('[Auth] ⚠️  Proxy detected in PRODUCTION environment - ignoring for security');
  console.warn('[Auth] Remove HTTP_PROXY/HTTPS_PROXY from production environment variables');
}

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

/**
 * Convert any value to a loggable string representation
 */
const toLogString = (value: unknown) => {
  if (value === null || value === undefined) return String(value);
  if (typeof value === "string") return value;

  const normalized =
    value instanceof Error
      ? {
          name: value.name,
          message: value.message,
          stack: value.stack,
          status: (value as unknown as Record<string, unknown>).status,
          statusText: (value as unknown as Record<string, unknown>).statusText,
          error: (value as unknown as Record<string, unknown>).error,
        }
      : value;

  const seen = new WeakSet();
  try {
    return JSON.stringify(normalized, (_key, val) => {
      if (typeof val === "bigint") return val.toString();
      if (typeof val === "function") return "[Function]";
      if (typeof val === "object" && val !== null) {
        if (seen.has(val)) return "[Circular]";
        seen.add(val);
      }
      return val;
    });
  } catch {
    return String(normalized);
  }
};

// ============================================================================
// LOGGER CONFIGURATION
// ============================================================================

const debugLogger =
  process.env.NODE_ENV === "development"
    ? {
        level: "debug" as const,
        log: (level: "debug" | "info" | "warn" | "error", message: string, ...args: unknown[]) => {
          const suffix = args.length ? ` ${args.map(toLogString).join(" ")}` : "";
          const line = `[Better Auth] ${message}${suffix}`.trimEnd();
          if (level === "error") console.error(line);
          else if (level === "warn") console.warn(line);
          else console.log(line);
        },
      }
    : undefined;

// ============================================================================
// TYPE DEFINITIONS
// ============================================================================

type AuthPlugin =
  | ReturnType<typeof nextCookies>
  | ReturnType<typeof magicLink>
  | ReturnType<typeof creem>;

// ============================================================================
// PLUGIN CONFIGURATION
// ============================================================================

/**
 * Magic Link Plugin Configuration
 */
const magicLinkPlugin = magicLink({
  sendMagicLink: async ({ email, url }) => {
    // Dynamic import to avoid Edge Runtime issues in middleware
    const { MagicLinkEmail } = await import(
      "@/lib/emails/magic-link-email"
    );
    const { resend } = await import("@/lib/email");
    const { siteConfig } = await import("@/config/site");

    // Check if user exists to determine email type
    const [existingUser] = await db
      .select({ name: users.name, emailVerified: users.emailVerified })
      .from(users)
      .where(eq(users.email, email))
      .limit(1);

    const userVerified = !!existingUser?.emailVerified;
    const authSubject = userVerified
      ? `Sign-in link for ${(siteConfig as { name: string }).name}`
      : "Activate your account";

    try {
      await resend.emails.send({
        from: env.RESEND_FROM,
        to: email,
        subject: authSubject,
        react: MagicLinkEmail({
          firstName: existingUser?.name ?? "",
          actionUrl: url,
          mailType: userVerified ? "login" : "register",
          siteName: (siteConfig as { name: string }).name,
        }),
        headers: {
          "X-Entity-Ref-ID": new Date().getTime() + "",
        },
      });
    } catch (error) {
      console.error("Failed to send magic link email:", error);
      throw error;
    }
  },
  expiresIn: 300, // 5 minutes
});

/**
 * Base plugins array
 */
const plugins: AuthPlugin[] = [
  // Avoid Next.js dev DataCloneError from cookies() in some environments.
  ...(process.env.NODE_ENV === "development" ? [] : [nextCookies()]),
  magicLinkPlugin,
];

/**
 * Creem Payment Plugin Configuration (conditional)
 */
if (env.CREEM_API_KEY) {
  plugins.push(
    creem({
      apiKey: env.CREEM_API_KEY,
      webhookSecret: env.CREEM_WEBHOOK_SECRET,
      testMode: process.env.NODE_ENV !== "production",
      persistSubscriptions: true,
      defaultSuccessUrl: "/dashboard",

      onGrantAccess: async ({ product, customer, metadata }) => {
        const productConfig = getProductById(product.id);
        if (!productConfig) {
          console.error(`[Creem] Unknown product: ${product.id}`);
          return;
        }

        const credits = productConfig.credits;
        if (credits <= 0) return;

        const meta = (metadata ?? {}) as Record<string, unknown>;
        const metaOrderId =
          typeof meta.paymentId === "string"
            ? meta.paymentId
            : typeof meta.subscriptionId === "string"
              ? meta.subscriptionId
              : typeof meta.orderId === "string"
                ? meta.orderId
                : undefined;
        const customerData = customer as unknown as {
          userId: string;
          subscriptionId?: string;
        };

        const orderId = metaOrderId ?? customerData.subscriptionId;
        const orderNo = orderId
          ? `creem_${orderId}`
          : `creem_${productConfig.type}_${customerData.userId}_${Date.now()}`;

        const [existing] = await db
          .select({ id: creditPackages.id })
          .from(creditPackages)
          .where(eq(creditPackages.orderNo, orderNo))
          .limit(1);

        if (existing) {
          console.log(`[Creem] Duplicate webhook ignored: ${orderNo}`);
          return;
        }

        // Sync Creem Customer / Credits wallet mapping and update the customer record
        const creemCustomerId =
          customer && typeof customer === "object" && typeof (customer as unknown as Record<string, unknown>).id === "string"
            ? String((customer as unknown as Record<string, unknown>).id)
            : undefined;

        let creemCreditAccountId: string | undefined;
        if (isCreemCustomerCreditsEnabled() && creemCustomerId) {
          try {
            const wallet = await creemCreditsService.ensureAccount(creemCustomerId, {
              name: "generation",
              unitLabel: "credits",
            });
            creemCreditAccountId = wallet.id;
            console.log(`[Creem] ✅ Synced Creem Customer Credits wallet: ${creemCreditAccountId}`);
          } catch (walletError) {
            // Do NOT swallow: with CREEM_CUSTOMER_CREDITS_ENABLED=true we skip the
            // local recharge below, so failing silently here would leave a paying
            // user with no credits anywhere. Throwing fails the webhook so Creem
            // retries and the wallet binding is recovered on a later attempt.
            // Prerequisite: Creem products must have Customer Credits grants
            // configured BEFORE enabling the flag (see 修复包 README step 4).
            console.error('[Creem] ❌ Failed to ensure Creem credit wallet, failing webhook for retry:', walletError);
            throw walletError;
          }
        }

        if (creemCustomerId || creemCreditAccountId) {
          try {
            const [existingCustomer] = await db
              .select({ id: schema.customers.id })
              .from(schema.customers)
              .where(eq(schema.customers.authUserId, customerData.userId))
              .limit(1);

            if (existingCustomer) {
              await db
                .update(schema.customers)
                .set({
                  ...(creemCustomerId ? { creemCustomerId } : {}),
                  ...(creemCreditAccountId ? { creemCreditAccountId } : {}),
                  updatedAt: new Date(),
                })
                .where(eq(schema.customers.id, existingCustomer.id));
            } else {
              await db.insert(schema.customers).values({
                authUserId: customerData.userId,
                creemCustomerId: creemCustomerId ?? null,
                creemCreditAccountId: creemCreditAccountId ?? null,
              });
            }
          } catch (customerError) {
            console.error('[Creem] ⚠️ Failed to update customer record:', customerError);
          }
        }

        // Prevent double-granting: when Creem Customer Credits is enabled, Creem grants
        // purchased credits directly into the customer's Creem wallet.
        if (isCreemCustomerCreditsEnabled()) {
          console.log(
            '[Creem] ℹ️ CREEM_CUSTOMER_CREDITS_ENABLED=true; skipping local creditService.recharge() to avoid double-granting.'
          );
          return;
        }

        const transType =
          productConfig.type === "subscription"
            ? CreditTransType.SUBSCRIPTION
            : CreditTransType.ORDER_PAY;

        const productName = product?.name ?? productConfig.id;

        await creditService.recharge({
          userId: customerData.userId,
          credits,
          orderNo,
          transType,
          expiryDays: getProductExpiryDays(productConfig),
          remark: `Creem payment: ${productName}`,
        });
      },

      onRevokeAccess: async ({ customer, product }) => {
        console.log("Creem access revoked:", { customer, product });
      },
    })
  );
}

// ============================================================================
// BETTER AUTH CONFIGURATION
// ============================================================================

// Log configuration for debugging
console.log('[Auth] === Better Auth Configuration ===');
console.log('[Auth] Environment:', process.env.NODE_ENV);
console.log('[Auth] Base URL:', env.NEXT_PUBLIC_APP_URL);
console.log('[Auth] Google Client ID:', env.GOOGLE_CLIENT_ID ? `${env.GOOGLE_CLIENT_ID.substring(0, 10)}...` : 'NOT SET');
console.log('[Auth] Secret configured:', !!env.BETTER_AUTH_SECRET);
console.log('[Auth] ======================================');

export const auth = betterAuth({
  // Base Configuration
  baseURL: env.NEXT_PUBLIC_APP_URL,
  basePath: "/api/auth",
  trustedOrigins: [
    "https://airoomdesign.pro",
    "https://www.airoomdesign.pro",
    "https://airoomdesign-one.vercel.app",
    "http://localhost:3000",
  ],
  secret: env.BETTER_AUTH_SECRET,
  logger: debugLogger,

  // Database Configuration
  database: drizzleAdapter(db, {
    provider: "pg",
    schema: {
      user: schema.users,
      session: schema.sessions,
      account: schema.accounts,
      verification: schema.verifications,
    },
  }),

  // Plugins
  plugins,

  // Google OAuth Configuration
  socialProviders: {
    google: {
      clientId: env.GOOGLE_CLIENT_ID,
      clientSecret: env.GOOGLE_CLIENT_SECRET,
      prompt: "select_account", // Always show account picker
    },
  },

  // User Configuration
  user: {
    additionalFields: {
      isAdmin: {
        type: "boolean",
        required: false,
        defaultValue: false,
        input: false, // Prevent users from setting this
      },
    },
  },

  // Session Configuration
  session: {
    cookieCache: {
      enabled: true,
      maxAge: 5 * 60, // 5 minutes
    },
  },
});

// ============================================================================
// TYPE EXPORTS
// ============================================================================

// Extend user type with additional fields
export type User = typeof auth.$Infer.Session.user & {
  isAdmin?: boolean | null;
};

// Session type with extended user
type BaseSession = typeof auth.$Infer.Session;
export type Session = {
  session: BaseSession["session"];
  user: User;
};
