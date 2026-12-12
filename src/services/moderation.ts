/**
 * Content Moderation Service
 * Integrates with Creem Content Moderation API to screen user input
 * before video generation to ensure compliance with policies.
 *
 * Documentation: https://docs.creem.io/features/moderation
 */

import { env } from "../env.mjs";

interface ModerationRequest {
  /** Text content to moderate (user prompt) */
  content: string;
  /** Optional additional context */
  context?: {
    userId?: string;
    model?: string;
    metadata?: Record<string, unknown>;
  };
}

interface ModerationResult {
  moderationId?: string;
  unavailable?: boolean;
  /** Whether the content passed moderation */
  approved: boolean;
  /** Reason for rejection (if rejected) */
  reason?: string;
  /** Category of violation (e.g., "nsfw", "violence", "hate") */
  category?: string;
  /** Confidence score (0-1) */
  confidence?: number;
  /** Raw API response for logging */
  raw?: unknown;
}

/**
 * Resolve the moderation API key.
 * Prefers a dedicated CREEM_MODERATION_API_KEY so screening keeps working
 * (fail-closed would otherwise block ALL generation) if the payments key
 * is revoked or rotated independently.
 */
function getModerationApiKey(): string {
  return (
    env.CREEM_MODERATION_API_KEY?.trim() || env.CREEM_API_KEY?.trim() || ""
  );
}

/**
 * Check if content moderation is enabled
 */
export function isModerationEnabled(): boolean {
  // MODERATION_PROVIDER=off|none explicitly disables screening. This mirrors the
  // pre-patch behavior (no key configured => no screening) as an explicit,
  // documented deployment choice for sites that are not yet on a
  // compliance-bound payment platform. Enabling payments on Creem/Waffo
  // REQUIRES turning moderation back on with a real provider key.
  const provider = (env.MODERATION_PROVIDER ?? "").trim().toLowerCase();
  if (provider === "off" || provider === "none") return false;
  const apiKey = getModerationApiKey();
  return !!apiKey && apiKey !== "creem_sk_your_api_key";
}

/**
 * Moderate content using Creem Content Moderation API
 *
 * @param request - Moderation request with content and optional context
 * @returns Moderation result with approval status
 */
export async function moderateContent(request: ModerationRequest): Promise<ModerationResult> {
  // Never generate when screening cannot be completed, including development.
  const unavailable = (): ModerationResult => ({
    approved: false,
    unavailable: true,
    reason: "Content screening is temporarily unavailable. Please try again later.",
  });
  if (!isModerationEnabled()) {
    const provider = (env.MODERATION_PROVIDER ?? "").trim().toLowerCase();
    if (provider === "off" || provider === "none") {
      // Explicitly disabled: allow generation with a synthetic moderation id.
      // NOTE: Creem Customer Credits debits require a real moderation id — the
      // CREEM_CUSTOMER_CREDITS_ENABLED flag must NOT be turned on while
      // moderation is disabled.
      return { approved: true, moderationId: "moderation-disabled", reason: "Moderation disabled by configuration" };
    }
    return unavailable();
  }

  const apiKey = getModerationApiKey();
  const baseUrl = apiKey.startsWith("creem_test_")
    ? "https://test-api.creem.io"
    : "https://api.creem.io";
  try {
    const response = await fetch(`${baseUrl}/v1/moderation/prompt`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-api-key": apiKey },
      body: JSON.stringify({
        prompt: request.content,
        external_id: request.context?.userId,
      }),
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) return unavailable();
    const data: unknown = await response.json();
    if (!data || typeof data !== "object") return unavailable();
    const result = data as Record<string, unknown>;
    if (typeof result.id !== "string" || !result.id.trim() ||
        !["allow", "flag", "deny"].includes(String(result.decision))) {
      return unavailable();
    }
    // Keep the ID for the subsequent Customer Credits integration. Do not
    // return raw responses: they echo prompts and can expose user content.
    return {
      approved: result.decision === "allow",
      moderationId: result.id,
      reason: result.decision === "allow" ? undefined
        : "This prompt could not be accepted under our content policy.",
    };
  } catch {
    return unavailable();
  }
}

/**
 * Create a user-friendly error message from moderation result
 */
export function getModerationErrorMessage(result: ModerationResult): string {
  if (result.approved) {
    return "";
  }

  const categoryMessages: Record<string, string> = {
    nsfw: "This request contains sexually explicit content which is not allowed.",
    violence: "This request contains violent or harmful content which is not allowed.",
    hate: "This request contains hate speech or discriminatory language which is not allowed.",
    harassment: "This request contains harassing or bullying content which is not allowed.",
    fraud: "This request appears to be attempting to generate deceptive or fraudulent content.",
    privacy: "This request may violate privacy rights of individuals.",
    illegal: "This request promotes illegal activities which is not allowed.",
  };

  if (result.category && categoryMessages[result.category]) {
    return categoryMessages[result.category];
  }

  if (result.unavailable) return result.reason!;

  if (result.reason) {
    return `Content not allowed: ${result.reason}`;
  }

  return "This content violates our Acceptable Use Policy. Please review our policy and try with a different prompt.";
}

/**
 * Check if content should be blocked before video generation
 * Throws an error with user-friendly message if content is rejected
 */
export async function requireModerationPass(
  request: ModerationRequest
): Promise<ModerationResult> {
  const result = await moderateContent(request);

  if (!result.approved) {
    const errorMessage = getModerationErrorMessage(result);

    console.error("[Moderation] Content rejected:", {
      reason: result.reason,
      category: result.category,
      confidence: result.confidence,
    });

    throw new ModerationError(errorMessage, result);
  }
  return result;
}

/**
 * Custom error class for moderation failures
 */
export class ModerationError extends Error {
  public readonly moderationResult: ModerationResult;

  constructor(message: string, result: ModerationResult) {
    super(message);
    this.name = "ModerationError";
    this.moderationResult = result;
  }
}

/**
 * Test moderation API (useful for initial setup and Creem verification)
 *
 * Creem requires that we test the moderation API from production
 * so they can verify our integration in their logs.
 */
export async function testModeration(): Promise<{
  success: boolean;
  testResults: Array<{
    content: string;
    result: ModerationResult;
  }>;
}> {
  const testCases = [
    {
      content: "A beautiful sunset over the ocean",
      description: "safe content",
    },
    {
      content: "A person walking in a park",
      description: "safe content with person",
    },
  ];

  const results = [];

  for (const testCase of testCases) {
    try {
      const result = await moderateContent({
        content: testCase.content,
        context: {
          metadata: {
            test: true,
            description: testCase.description,
          },
        },
      });

      results.push({
        content: testCase.content,
        result,
      });
    } catch (error) {
      console.error(`[Moderation Test] Failed for: ${testCase.content}`, error);
      results.push({
        content: testCase.content,
        result: {
          approved: false,
          reason: "Test failed",
          raw: { error },
        },
      });
    }
  }

  return {
    success: results.every((r) => r.result.approved === true && !!r.result.moderationId),
    testResults: results,
  };
}
