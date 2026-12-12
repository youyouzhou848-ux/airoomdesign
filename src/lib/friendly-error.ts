/**
 * 友好的错误提示工具
 * 将技术错误消息转换为用户友好的提示
 */

/**
 * 错误类型映射
 */
interface ErrorMapping {
  keywords: string[];
  friendlyMessage: string;
  suggestions?: string[];
  severity: "low" | "medium" | "high";
}

/**
 * 错误映射表
 */
const ERROR_MAPPINGS: ErrorMapping[] = [
  {
    keywords: ["insufficient credits", "not enough credits", "余额不足"],
    friendlyMessage: "积分不足",
    suggestions: [
      "请充值后再试",
      "新用户注册可获得免费积分",
    ],
    severity: "medium",
  },
  {
    keywords: ["invalid prompt", "prompt too long", "提示词过长"],
    friendlyMessage: "提示词格式不正确",
    suggestions: [
      "请缩短提示词长度",
      "避免使用特殊字符",
    ],
    severity: "low",
  },
  {
    keywords: ["image upload failed", "invalid image", "图片上传失败"],
    friendlyMessage: "图片上传失败",
    suggestions: [
      "请检查图片格式是否支持",
      "图片大小不能超过 5MB",
      "支持的格式: JPG, PNG, WebP",
    ],
    severity: "medium",
  },
  {
    keywords: ["api error", "provider error", "服务暂时不可用"],
    friendlyMessage: "AI 服务暂时繁忙",
    suggestions: [
      "请稍后再试",
      "如果问题持续，请联系客服",
    ],
    severity: "high",
  },
  {
    keywords: ["timeout", "请求超时"],
    friendlyMessage: "请求超时",
    suggestions: [
      "网络连接不稳定",
      "请检查网络后重试",
    ],
    severity: "medium",
  },
  {
    keywords: ["rate limit", "too many requests", "请求过于频繁"],
    friendlyMessage: "操作过于频繁",
    suggestions: [
      "请稍等片刻后再试",
      "普通用户每分钟最多生成 3 个视频",
    ],
    severity: "low",
  },
  {
    keywords: ["model not supported", "不支持该模型"],
    friendlyMessage: "当前模型不可用",
    suggestions: [
      "请尝试其他模型",
      "某些模型需要升级会员",
    ],
    severity: "medium",
  },
  {
    keywords: ["payment failed", "payment error", "支付失败"],
    friendlyMessage: "支付失败",
    suggestions: [
      "请检查支付方式是否有效",
      "联系银行确认交易",
    ],
    severity: "high",
  },
  {
    keywords: ["authentication", "unauthorized", "未登录"],
    friendlyMessage: "登录已过期",
    suggestions: [
      "请重新登录",
    ],
    severity: "medium",
  },
];

/**
 * 根据错误消息获取友好的错误提示
 */
export function getFriendlyError(error: string | Error | unknown): {
  message: string;
  suggestions: string[];
  severity: "low" | "medium" | "high";
  originalError?: string;
} {
  let errorMessage = "";

  // 提取错误消息
  if (typeof error === "string") {
    errorMessage = error.toLowerCase();
  } else if (error instanceof Error) {
    errorMessage = error.message.toLowerCase();
  } else if (error && typeof error === "object" && "message" in error) {
    errorMessage = String(error.message).toLowerCase();
  } else {
    errorMessage = String(error).toLowerCase();
  }

  // 查找匹配的错误映射
  for (const mapping of ERROR_MAPPINGS) {
    if (mapping.keywords.some((keyword) => errorMessage.includes(keyword.toLowerCase()))) {
      return {
        message: mapping.friendlyMessage,
        suggestions: mapping.suggestions || [],
        severity: mapping.severity,
        originalError: typeof error === "string" ? error : error instanceof Error ? error.message : String(error),
      };
    }
  }

  // 默认错误消息
  return {
    message: "操作失败，请稍后重试",
    suggestions: [
      "如果问题持续，请联系客服",
      "您可以尝试刷新页面",
    ],
    severity: "medium",
    originalError: typeof error === "string" ? error : error instanceof Error ? error.message : String(error),
  };
}

/**
 * 格式化错误消息用于 Toast 显示
 */
export function formatErrorForToast(error: string | Error | unknown): {
  title: string;
  description: string;
  variant: "default" | "destructive";
} {
  const friendly = getFriendlyError(error);

  const description = friendly.suggestions.length > 0
    ? `${friendly.message}\n💡 ${friendly.suggestions[0]}`
    : friendly.message;

  return {
    title: friendly.severity === "high" ? "⚠️ 错误" : "💡 提示",
    description,
    variant: friendly.severity === "high" ? "destructive" : "default",
  };
}

/**
 * 用于开发环境的详细错误日志
 */
export function logError(context: string, error: unknown) {
  if (process.env.NODE_ENV === "development") {
    console.error(`[Error in ${context}]:`, error);
  }
}
