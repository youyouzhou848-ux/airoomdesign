import { NextRequest, NextResponse } from "next/server";
import { requireAuth } from "@/lib/api/auth";
import { testModeration, isModerationEnabled } from "@/services/moderation";

/**
 * Test Content Moderation API
 *
 * This endpoint is used to verify that the Creem Content Moderation API
 * integration is working correctly. Creem requires that we test the API
 * from production so they can verify our integration in their logs.
 *
 * GET /api/v1/test/moderation
 *
 * This will run a few safe test cases through the moderation API
 * and return the results.
 */
export async function GET(request: NextRequest) {
  try {
    const user = await requireAuth(request);

    console.log("[API /test/moderation] Test requested by user:", user.id);

    if (!isModerationEnabled()) {
      return NextResponse.json(
        {
          success: false,
          error: "Content Moderation is not configured. Please set CREEM_API_KEY.",
        },
        { status: 500 }
      );
    }

    const testResult = await testModeration();

    console.log("[API /test/moderation] Test completed:", {
      success: testResult.success,
      testCount: testResult.testResults.length,
    });

    return NextResponse.json({
      success: testResult.success,
      message: "Content Moderation API test completed",
      results: testResult,
    });
  } catch (error) {
    console.error("[API /test/moderation] Error:", error);

    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}

/**
 * Manual moderation test
 *
 * POST /api/v1/test/moderation
 *
 * Body: { "content": "your test content here" }
 *
 * This allows manual testing of specific prompts against the moderation API.
 */
export async function POST(request: NextRequest) {
  try {
    const user = await requireAuth(request);
    const body = await request.json();
    const { content } = body as { content: string };

    if (!content || typeof content !== "string") {
      return NextResponse.json(
        {
          success: false,
          error: "Content is required and must be a string",
        },
        { status: 400 }
      );
    }

    console.log("[API /test/moderation] Manual test by user:", {
      userId: user.id,
      contentLength: content.length,
      contentPreview: content.substring(0, 50),
    });

    if (!isModerationEnabled()) {
      return NextResponse.json(
        {
          success: false,
          error: "Content Moderation is not configured. Please set CREEM_API_KEY.",
        },
        { status: 500 }
      );
    }

    const { moderateContent } = await import("@/services/moderation");
    const result = await moderateContent({
      content,
      context: {
        userId: user.id,
        metadata: {
          manualTest: true,
        },
      },
    });

    console.log("[API /test/moderation] Manual test result:", {
      approved: result.approved,
      reason: result.reason,
      category: result.category,
    });

    return NextResponse.json({
      success: true,
      result,
    });
  } catch (error) {
    console.error("[API /test/moderation] Manual test error:", error);

    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
