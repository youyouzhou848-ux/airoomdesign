/**
 * API endpoint to poll and update video status from Evolink
 * Call this endpoint to check for completed videos and update the database
 */

import { timingSafeEqual } from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { videos, VideoStatus } from "@/db/schema";
import { eq, and } from "drizzle-orm";
import { getProvider } from "@/ai";
import { isAdmin } from "@/lib/auth/admin";

function isValidCronRequest(request: NextRequest): boolean {
  const cronSecret = process.env.CRON_SECRET;
  if (!cronSecret) return false;
  const authHeader = request.headers.get("authorization");
  if (!authHeader) return false;
  const expected = `Bearer ${cronSecret}`;
  const actualBuf = Buffer.from(authHeader, "utf8");
  const expectedBuf = Buffer.from(expected, "utf8");
  if (actualBuf.length !== expectedBuf.length) return false;
  return timingSafeEqual(actualBuf, expectedBuf);
}

export async function GET(request: NextRequest) {
  try {
    const isCronAuthorized = isValidCronRequest(request);
    const adminAuthorized = isCronAuthorized ? false : await isAdmin();

    if (!isCronAuthorized && !adminAuthorized) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    // Get all videos in GENERATING status
    const pendingVideos = await db
      .select()
      .from(videos)
      .where(and(eq(videos.status, VideoStatus.GENERATING), eq(videos.isDeleted, false)))
      .orderBy(videos.createdAt);

    // Also get FAILED videos with "Invalid URL" error or any failed video with task ID
    const failedVideos = await db
      .select()
      .from(videos)
      .where(and(eq(videos.status, VideoStatus.FAILED), eq(videos.isDeleted, false)))
      .orderBy(videos.createdAt);

    const videosToCheck = [
      ...pendingVideos,
      ...failedVideos.filter(v => v.externalTaskId) // Check all failed videos with task IDs
    ];

    const results = {
      total: videosToCheck.length,
      updated: 0,
      stillProcessing: 0,
      failed: 0,
      errors: [] as string[]
    };

    for (const video of videosToCheck) {
      if (!video.externalTaskId || !video.provider) {
        continue;
      }

      try {
        const provider = getProvider(video.provider as "evolink" | "kie");
        const task = await provider.getTaskStatus(video.externalTaskId);

        if (task.status === "completed" && task.videoUrl) {
          await db
            .update(videos)
            .set({
              status: VideoStatus.COMPLETED,
              videoUrl: task.videoUrl,
              thumbnailUrl: task.thumbnailUrl,
              errorMessage: null,
              completedAt: new Date(),
              updatedAt: new Date(),
            })
            .where(eq(videos.uuid, video.uuid));
          results.updated++;
        } else if (task.status === "failed") {
          await db
            .update(videos)
            .set({
              status: VideoStatus.FAILED,
              errorMessage: task.error?.message || "Video generation failed",
              updatedAt: new Date(),
            })
            .where(eq(videos.uuid, video.uuid));
          results.failed++;
        } else if (task.status === "processing" || task.status === "pending") {
          // Update to GENERATING if it was FAILED
          if (video.status === VideoStatus.FAILED) {
            await db
              .update(videos)
              .set({
                status: VideoStatus.GENERATING,
                errorMessage: null,
                updatedAt: new Date(),
              })
              .where(eq(videos.uuid, video.uuid));
          }
          results.stillProcessing++;
        }
      } catch (error) {
        console.error(`[poll-videos] Error checking video ${video.uuid}:`, error);
        results.errors.push(`Error checking video ${video.uuid}`);
      }
    }

    return NextResponse.json({
      success: true,
      results
    });

  } catch (error) {
    console.error("[poll-videos] Failed to poll videos:", error);
    return NextResponse.json(
      {
        error: "Failed to poll videos",
      },
      { status: 500 }
    );
  }
}
