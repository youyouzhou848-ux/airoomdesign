// ============================================
// 类型定义
// ============================================

export type ProductType = "subscription" | "one-time";
export type ProviderType = "evolink" | "kie";

export interface CreditPackagePrice {
  priceId: string;           // Creem/Stripe 价格 ID
  amount: number;            // 价格（美分）
  currency: string;
}

export interface CreditPackageConfig {
  id: string;
  name: string;              // 产品显示名称
  credits: number;           // 积分数量
  price: CreditPackagePrice;
  type: ProductType;
  billingPeriod?: "month" | "year";
  popular?: boolean;
  disabled?: boolean;
  expireDays?: number;       // 覆盖默认过期天数
  features?: string[];       // 功能列表（用于展示）
  /** 是否允许免费用户购买（仅积分包有效） */
  allowFreeUser?: boolean;
}

export interface ModelConfig {
  id: string;
  name: string;
  provider: ProviderType;
  description: string;
  supportImageToVideo: boolean;
  maxDuration: number;
  durations: number[];
  aspectRatios: string[];
  qualities?: string[];
  creditCost: {
    base: number;            // 基础积分（10s）
    perExtraSecond?: number; // 每额外秒积分
    highQualityMultiplier?: number; // 高质量乘数
  };
}

// ============================================
// 用户配置导入
// ============================================
// 所有的价格和积分配置都在 pricing-user.ts 中
// 用户只需要修改那个文件即可
import {
  NEW_USER_GIFT,
  CREDIT_EXPIRATION,
  SUBSCRIPTION_PRODUCTS,
  CREDIT_PACKAGES,
  VIDEO_MODEL_PRICING,
} from "./pricing-user";

// ============================================
// 转换函数：用户配置 -> 内部格式
// ============================================

/** 将美元转换为美分（内部使用） */
function usdToCents(usd: number): number {
  return Math.round(usd * 100);
}

// ============================================
// 统一积分配置（从 pricing-user.ts 生成）
// ============================================

export const CREDITS_CONFIG = {
  // ========== 系统开关 ==========
  enabled: true, // 积分系统始终启用

  // ========== 新用户赠送 ==========
  registerGift: {
    enabled: NEW_USER_GIFT.enabled,
    amount: NEW_USER_GIFT.credits,
    expireDays: NEW_USER_GIFT.validDays,
  },

  // ========== 过期配置 ==========
  expiration: {
    subscriptionDays: CREDIT_EXPIRATION.subscriptionDays,
    purchaseDays: CREDIT_EXPIRATION.purchaseDays,
    warnBeforeDays: CREDIT_EXPIRATION.warnBeforeDays,
  },

  // ========== 订阅产品（从 pricing-user.ts 生成）==========
  subscriptions: Object.fromEntries(
    SUBSCRIPTION_PRODUCTS.filter((p) => p.enabled).map((product) => {
      const isYearly = product.period === "year";
      const planType = product.id.includes("basic")
        ? "BASIC"
        : product.id.includes("pro")
          ? "PRO"
          : "TEAM";
      const envKey = isYearly ? "YEARLY" : "MONTHLY";

      return [
        product.id,
        {
          id: product.id,
          name: product.name,
          credits: product.credits,
          price: {
            priceId:
              process.env[`NEXT_PUBLIC_CREEM_PRICE_SUB_${planType}_${envKey}`] || "",
            amount: usdToCents(product.priceUsd),
            currency: "USD",
          },
          type: "subscription" as const,
          billingPeriod: product.period,
          popular: product.popular,
          expireDays: isYearly ? 365 : undefined,
          features: product.features || [],
        },
      ];
    })
  ) as Record<string, CreditPackageConfig>,

  // ========== 一次性购买产品（从 pricing-user.ts 生成）==========
  packages: Object.fromEntries(
    CREDIT_PACKAGES.filter((p) => p.enabled).map((pkg) => [
      pkg.id,
      {
        id: pkg.id,
        name: pkg.name,
        credits: pkg.credits,
        price: {
          priceId:
            process.env[`NEXT_PUBLIC_CREEM_PRICE_PACK_${pkg.id.toUpperCase()}`] || "",
          amount: usdToCents(pkg.priceUsd),
          currency: "USD",
        },
        type: "one-time" as const,
        popular: pkg.popular,
        expireDays: CREDIT_EXPIRATION.purchaseDays,
        features: pkg.features || [],
        // allowFreeUser: 是否允许免费用户购买（前端使用）
        allowFreeUser: pkg.allowFreeUser ?? true, // 默认允许
      },
    ])
  ) as Record<string, CreditPackageConfig>,

  // ========== AI 模型配置（从 pricing-user.ts 生成）==========
  models: Object.fromEntries(
    Object.entries(VIDEO_MODEL_PRICING)
      .filter(([_, pricing]) => pricing.enabled)
      .map(([modelId, pricing]) => {
        // 模型基础配置（从 defaults.ts 获取）
        const baseConfigs: Record<string, Omit<ModelConfig, "creditCost">> = {
          "sora-2": {
            id: "sora-2",
            name: "Sora 2",
            provider: "evolink" as const,
            description: "OpenAI's classic multi-scene video generator (no watermark)",
            supportImageToVideo: true,
            maxDuration: 15,
            durations: [10, 15],
            aspectRatios: ["16:9", "9:16"],
          },
          "wan2.6": {
            id: "wan2.6",
            name: "Wan 2.6",
            provider: "evolink" as const,
            description: "Text, image & reference video to video with audio support",
            supportImageToVideo: true,
            maxDuration: 15,
            durations: [5, 10, 15],
            aspectRatios: ["16:9", "9:16", "1:1", "4:3", "3:4"],
            qualities: ["720P", "1080P"],
          },
          "veo-3.1": {
            id: "veo-3.1",
            name: "Veo 3.1",
            provider: "evolink" as const,
            description: "Google's flagship 8s video model with native dialogue & SFX",
            supportImageToVideo: true,
            maxDuration: 8,
            durations: [8],
            aspectRatios: ["16:9", "9:16"],
          },
          "seedance-1.5-pro": {
            id: "seedance-1.5-pro",
            name: "Seedance 1.5 Pro",
            provider: "evolink" as const,
            description: "Text, image & start/end frames to video with native audio",
            supportImageToVideo: true,
            maxDuration: 12,
            durations: [4, 5, 6, 8, 10, 12],
            aspectRatios: ["16:9", "9:16", "1:1", "4:3", "3:4", "21:9"],
            qualities: ["480P", "720P", "1080P"],
          },
          "wan-3.0": {
            id: "wan-3.0",
            name: "Wan 3.0",
            provider: "evolink" as const,
            description: "Alibaba Wan 3.0 with native audio & 1080p motion",
            supportImageToVideo: true,
            maxDuration: 15,
            durations: [5, 10, 15],
            aspectRatios: ["16:9", "9:16", "1:1", "4:3", "3:4"],
            qualities: ["720P", "1080P"],
          },
          "seedance-2.5": {
            id: "seedance-2.5",
            name: "Seedance 2.5",
            provider: "evolink" as const,
            description: "ByteDance Seedance 2.5 with synchronized audio & multi-reference",
            supportImageToVideo: true,
            maxDuration: 15,
            durations: [5, 8, 10, 15],
            aspectRatios: ["16:9", "9:16", "1:1", "4:3", "3:4", "21:9"],
            qualities: ["480P", "720P", "1080P"],
          },
          "kling-4.0": {
            id: "kling-4.0",
            name: "Kling 4.0",
            provider: "evolink" as const,
            description: "Kuaishou Kling 4.0 cinematic motion control & native audio",
            supportImageToVideo: true,
            maxDuration: 15,
            durations: [5, 10, 15],
            aspectRatios: ["16:9", "9:16", "1:1"],
            qualities: ["720P", "1080P"],
          },
          "veo-3.1-lite": {
            id: "veo-3.1-lite",
            name: "Veo 3.1 Lite",
            provider: "evolink" as const,
            description: "Fast, budget-friendly Veo 3.1 tier for rapid prototyping",
            supportImageToVideo: true,
            maxDuration: 8,
            durations: [8],
            aspectRatios: ["16:9", "9:16"],
          },
          "happy-wan": {
            id: "happy-wan",
            name: "Happy Wan 1.0",
            provider: "evolink" as const,
            description: "Alibaba Wan 4.0: up to 45-second clips with native audio",
            supportImageToVideo: true,
            maxDuration: 45,
            durations: [5, 10, 15, 30, 45],
            aspectRatios: ["16:9", "9:16", "1:1", "4:3", "3:4"],
            qualities: ["480P", "720P", "1080P"],
          },
          "happy-wan-prime": {
            id: "happy-wan-prime",
            name: "Happy Wan 1.0 Prime",
            provider: "evolink" as const,
            description: "Alibaba Wan 4.0 Prime: faster, higher-fidelity 45s video",
            supportImageToVideo: true,
            maxDuration: 45,
            durations: [5, 10, 15, 30, 45],
            aspectRatios: ["16:9", "9:16", "1:1", "4:3", "3:4"],
            qualities: ["480P", "720P", "1080P"],
          },
          "gemini-omni-flash": {
            id: "gemini-omni-flash",
            name: "Gemini Omni 1.2 Flash",
            provider: "evolink" as const,
            description: "Google's budget Omni video model: 3–15s clips with native audio",
            supportImageToVideo: true,
            maxDuration: 15,
            durations: [5, 8, 10, 15],
            aspectRatios: ["16:9", "9:16"],
            qualities: ["720P", "1080P"],
          },
        };

        const baseConfig = baseConfigs[modelId];
        if (!baseConfig) return null;

        const creditCost: {
          base: number;
          perExtraSecond: number;
          highQualityMultiplier?: number;
        } = {
          base: pricing.baseCredits,
          perExtraSecond: pricing.perSecond,
        };

        if (pricing.qualityMultiplier !== undefined) {
          creditCost.highQualityMultiplier = pricing.qualityMultiplier;
        }

        return [
          modelId,
          {
            ...baseConfig,
            creditCost,
          },
        ];
      })
      .filter(Boolean) as Array<[string, ModelConfig]>
  ) as Record<string, ModelConfig>,
};

// ============================================
// 辅助函数
// ============================================

/** 获取所有订阅产品 */
export function getSubscriptionProducts(): CreditPackageConfig[] {
  return Object.values(CREDITS_CONFIG.subscriptions).filter(
    (p) => !(p as CreditPackageConfig).disabled
  );
}

/** 获取所有一次性购买产品 */
export function getOnetimeProducts(): CreditPackageConfig[] {
  return Object.values(CREDITS_CONFIG.packages).filter(
    (p) => !(p as CreditPackageConfig).disabled
  );
}

/** 根据产品 ID 获取配置 */
export function getProductById(productId: string): CreditPackageConfig | null {
  const all = {
    ...CREDITS_CONFIG.subscriptions,
    ...CREDITS_CONFIG.packages,
  };
  return Object.values(all).find(p => p.id === productId) || null;
}

/** 获取产品过期天数 */
export function getProductExpiryDays(product: CreditPackageConfig): number {
  if (product.expireDays !== undefined) {
    return product.expireDays;
  }
  return product.type === "subscription"
    ? CREDITS_CONFIG.expiration.subscriptionDays
    : CREDITS_CONFIG.expiration.purchaseDays;
}

/** 获取所有可用模型 */
export function getAvailableModels(): ModelConfig[] {
  return Object.values(CREDITS_CONFIG.models);
}

/** 根据模型 ID 获取配置 */
export function getModelConfig(modelId: string): ModelConfig | null {
  return CREDITS_CONFIG.models[modelId as keyof typeof CREDITS_CONFIG.models] || null;
}

/** 计算模型积分消耗（基于 Evolink 1:1 成本） */
export function calculateModelCredits(
  modelId: string,
  params: { duration: number; quality?: string }
): number {
  const config = getModelConfig(modelId);
  if (!config) return 0;

  const { base, perExtraSecond = 0, highQualityMultiplier = 1 } = config.creditCost;
  const isHighQuality = params.quality?.toLowerCase() === "high" || params.quality?.includes("1080");

  let credits = 0;

  // 根据模型使用不同的计算逻辑
  switch (modelId) {
    case "sora-2": {
      // Sora 2: 固定价格（10s=2积分, 15s=3积分）
      credits = params.duration === 15 ? 3 : 2;
      break;
    }

    case "wan2.6": {
      // Wan 2.6: 每秒 5 积分（5s=25, 10s=50）
      credits = params.duration * 5;
      if (isHighQuality) {
        credits = credits * 1.67; // 1080p
      }
      break;
    }

    case "veo-3.1": {
      // Veo 3.1: 固定 10 积分
      credits = 10;
      break;
    }

    case "seedance-1.5-pro": {
      // Seedance: 按秒计费，720p 有音频 = 4积分/秒
      let perSecond = 4; // 720p 有音频
      if (isHighQuality) {
        perSecond = 8; // 1080p 有音频
      }
      credits = params.duration * perSecond;
      break;
    }

    case "wan-3.0": {
      // Wan 3.0: 每秒 5 积分 (720p)，1080p × 1.67
      credits = params.duration * 5;
      if (isHighQuality) {
        credits = credits * 1.67;
      }
      break;
    }

    case "seedance-2.5": {
      // Seedance 2.5: 480p=3, 720p=5, 1080p=9 积分/秒
      const q = params.quality?.toLowerCase() || "";
      const perSecond = isHighQuality ? 9 : q.includes("480") ? 3 : 5;
      credits = params.duration * perSecond;
      break;
    }

    case "kling-4.0": {
      // Kling 4.0: 每秒 6 积分 (720p)，1080p × 1.5
      credits = params.duration * 6;
      if (isHighQuality) {
        credits = credits * 1.5;
      }
      break;
    }

    case "veo-3.1-lite": {
      // Veo 3.1 Lite: 固定 6 积分
      credits = 6;
      break;
    }

    case "happy-wan": {
      // Happy Wan 1.0: 480p=4, 720p=7, 1080p=13 积分/秒
      const q = params.quality?.toLowerCase() || "";
      const perSecond = isHighQuality ? 13 : q.includes("480") ? 4 : 7;
      credits = params.duration * perSecond;
      break;
    }

    case "happy-wan-prime": {
      // Happy Wan 1.0 Prime: 480p=5, 720p=9, 1080p=17 积分/秒
      const q = params.quality?.toLowerCase() || "";
      const perSecond = isHighQuality ? 17 : q.includes("480") ? 5 : 9;
      credits = params.duration * perSecond;
      break;
    }

    case "gemini-omni-flash": {
      // Gemini Omni 1.2 Flash: 720p=5, 1080p=7 积分/秒
      const perSecond = isHighQuality ? 7 : 5;
      credits = params.duration * perSecond;
      break;
    }

    default: {
      // 默认逻辑（兼容旧配置）
      const extraSeconds = Math.max(0, params.duration - 10);
      credits = base + extraSeconds * perExtraSecond;

      if (isHighQuality && highQualityMultiplier > 1) {
        credits = credits * highQualityMultiplier;
      }
      break;
    }
  }

  // 向上取整
  return Math.ceil(credits);
}
