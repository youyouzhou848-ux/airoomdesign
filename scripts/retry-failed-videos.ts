/**
 * Re-check failed videos that have task IDs
 * Run: pnpm script:retry-failed
 */

import { db } from "@/db";
import { videos } from "@/db/schema";
import { VideoStatus } from "@/db/schema";
import { eq, and, or } from "drizzle-orm";
import { getProvider } from "@/ai";

async function retryFailedVideos() {
  try {
    console.log(`\n🔍 Looking for failed videos with task IDs...\n`);

    // Get all FAILED videos that have task IDs
    const failedVideos = await db
      .select()
      .from(videos)
      .where(
        and(
          eq(videos.status, VideoStatus.FAILED),
          // Only videos that have a task ID (error was "Invalid URL")
          // or videos in GENERATING status
          or(
            eq(videos.isDeleted, false)
          )
        )
      )
      .orderBy(videos.createdAt);

    // Filter for videos with task IDs and "Invalid URL" error
    const videosToRetry = failedVideos.filter(
      v => v.externalTaskId && v.errorMessage?.includes("Invalid URL")
    );

    if (videosToRetry.length === 0) {
      console.log("✅ No failed videos with task IDs found");
      return;
    }

    console.log(`📹 Found ${videosToRetry.length} failed video(s) to retry:\n`);

    for (const video of videosToRetry) {
      console.log(`Checking: ${video.uuid} (Task: ${video.externalTaskId})`);

      try {
        if (!video.externalTaskId || !video.provider) {
          console.log(`  ⚠️  No task ID or provider, skipping...`);
          continue;
        }

        const provider = getProvider(video.provider as "evolink" | "kie");
        const result = await provider.getTaskStatus(video.externalTaskId);

        console.log(`  Status: ${result.status}, Progress: ${result.progress || 0}%`);

        // If completed
        if (result.status === "completed" && result.videoUrl) {
          console.log(`  ✅ Video completed! Updating database...`);

          const updated = await db
            .update(videos)
            .set({
              status: VideoStatus.COMPLETED,
              videoUrl: result.videoUrl,
              thumbnailUrl: result.thumbnailUrl,
              errorMessage: null,
              completedAt: new Date(),
              updatedAt: new Date(),
            })
            .where(eq(videos.uuid, video.uuid))
            .returning();

          console.log(`  ✅ Updated video: ${updated[0]?.uuid}`);
        }
        // If failed
        else if (result.status === "failed") {
          console.log(`  ❌ Video still failed! Error: ${result.error?.message || "Unknown error"}`);

          const updated = await db
            .update(videos)
            .set({
              errorMessage: result.error?.message || "Video generation failed",
              updatedAt: new Date(),
            })
            .where(eq(videos.uuid, video.uuid))
            .returning();

          console.log(`  ❌ Updated error message: ${updated[0]?.uuid}`);
        }
        // Still processing
        else if (result.status === "processing" || result.status === "pending") {
          console.log(`  ⏳ Still ${result.status}... Updating status to GENERATING`);

          const updated = await db
            .update(videos)
            .set({
              status: VideoStatus.GENERATING,
              errorMessage: null,
              updatedAt: new Date(),
            })
            .where(eq(videos.uuid, video.uuid))
            .returning();

          console.log(`  ✅ Updated video: ${updated[0]?.uuid}`);
        }

      } catch (error) {
        console.error(`  ❌ Error checking video ${video.uuid}:`, error instanceof Error ? error.message : error);
      }

      console.log();
    }

    console.log("─".repeat(80));
    console.log(`\n✨ Retry completed!\n`);

  } catch (error) {
    console.error("\n❌ Retry error:", error);
  }
}

retryFailedVideos().then(() => {
  process.exit(0);
}).catch((error) => {
  console.error("\n❌ Fatal error:", error);
  process.exit(1);
});
