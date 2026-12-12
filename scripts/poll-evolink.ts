/**
 * Cron job to poll Evolink for video status updates
 * Run: pnpm script:poll-evolink
 */

import { db } from "@/db";
import { videos } from "@/db/schema";
import { VideoStatus } from "@/db/schema";
import { eq, and } from "drizzle-orm";
import { getProvider } from "@/ai";

// Poll interval in milliseconds (30 seconds)
const POLL_INTERVAL = 30 * 1000;

async function pollPendingVideos() {
  try {
    console.log(`\n🔍 Polling for pending videos...\n`);

    // Get all videos that are in GENERATING or PENDING status
    const pendingVideos = await db
      .select()
      .from(videos)
      .where(
        and(
          eq(videos.status, VideoStatus.GENERATING),
          eq(videos.isDeleted, false)
        )
      )
      .orderBy(videos.createdAt);

    if (pendingVideos.length === 0) {
      console.log("✅ No pending videos found");
      return;
    }

    console.log(`📹 Found ${pendingVideos.length} pending video(s):\n`);

    for (const video of pendingVideos) {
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

          // Credits are already settled when task was created
          console.log(`  ✅ Updated video: ${updated[0]?.uuid}`);
        }
        // If failed
        else if (result.status === "failed") {
          console.log(`  ❌ Video failed! Error: ${result.error?.message}`);

          const updated = await db
            .update(videos)
            .set({
              status: VideoStatus.FAILED,
              errorMessage: result.error?.message || "Video generation failed",
              updatedAt: new Date(),
            })
            .where(eq(videos.uuid, video.uuid))
            .returning();

          // TODO: Release frozen credits
          console.log(`  ❌ Updated video: ${updated[0]?.uuid}`);
        }
        // Still processing
        else {
          console.log(`  ⏳ Still processing...`);
        }

      } catch (error) {
        console.error(`  ❌ Error checking video ${video.uuid}:`, error instanceof Error ? error.message : error);
      }

      console.log();
    }

    console.log("─".repeat(80));
    console.log(`\n✨ Polling completed. Next run in ${POLL_INTERVAL/1000} seconds...\n`);

  } catch (error) {
    console.error("\n❌ Polling error:", error);
  }
}

// Run once immediately
console.log("🚀 Starting Evolink polling service...\n");

// Run once
await pollPendingVideos();

// Then run periodically
setInterval(pollPendingVideos, POLL_INTERVAL);
