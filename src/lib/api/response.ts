import { ModerationError } from "@/services/moderation";
import { CreemCreditsError } from "@/services/creem-credits";
import { ApiError } from "./error";

/**
 * Standard success response
 */
export function apiSuccess<T>(data: T, status = 200) {
  return Response.json({ success: true, data }, { status });
}

/**
 * Standard error response
 */
export function apiError(message: string, status = 400, details?: unknown) {
  return Response.json(
    {
      success: false,
      error: { message, details },
    },
    { status }
  );
}

/**
 * Handle errors and return appropriate response
 */
export function handleApiError(error: unknown) {
  if (error instanceof ModerationError) {
    return apiError(error.message, error.moderationResult.unavailable ? 503 : 400);
  }
  if (error instanceof CreemCreditsError) {
    return apiError(error.message, error.status, {
      code: error.code,
      ...(error.upstreamCode ? { upstreamCode: error.upstreamCode } : {}),
    });
  }
  if (error instanceof ApiError) {
    return apiError(error.message, error.status, error.details);
  }
  console.error("Unexpected error:", error);
  return apiError("Internal server error", 500);
}
