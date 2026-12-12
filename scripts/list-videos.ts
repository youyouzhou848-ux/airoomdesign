/**
 * Get latest videos from database
 * Run: pnpm script:list-videos
 */

import { db } from "@/db";
import { videos, users } from "@/db/schema";
import { eq, desc } from "drizzle-orm";

async function run() {
  try {
    console.log(`\n🔍 Fetching latest videos from database\n`);

    // Get all videos ordered by date
    const allVideos = await db
      .select({
        video: videos,
        user: {
          email: users.email,
        },
      })
      .from(videos)
      .leftJoin(users, eq(videos.userId, users.id))
      .orderBy(desc(videos.createdAt))
      .limit(5);

    console.log(`Found ${allVideos.length} recent video(s):\n`);
    console.log("─".repeat(80));

    for (const { video, user } of allVideos) {
      console.log(`📹 Video: ${video.uuid}`);
      console.log(`   User: ${user?.email || 'Unknown'}`);
      console.log(`   Status: ${video.status}`);
      console.log(`   Model: ${video.model}`);
      console.log(`   Provider: ${video.provider}`);
      console.log(`   Task ID: ${video.externalTaskId || 'N/A'}`);
      console.log(`   Created: ${video.createdAt.toISOString().substring(0, 19)}`);
      console.log(`   Prompt: ${video.prompt.substring(0, 80)}...`);
      if (video.errorMessage) {
        console.log(`   ❌ Error: ${video.errorMessage}`);
      }
      console.log();
    }

    console.log("─".repeat(80));

    if (allVideos.length > 0 && allVideos[0].video.externalTaskId) {
      console.log(`\n💡 To check Evolink task status, run:`);
      console.log(`   pnpm script:check-task ${allVideos[0].video.externalTaskId}\n`);
    }

  } catch (error) {
    console.error("\n❌ Error:", error instanceof Error ? error.message : error);
    console.error("\nStack trace:");
    if (error instanceof Error) {
      console.error(error.stack);
    }
    process.exit(1);
  }
}

run().then(() => {
  process.exit(0);
}).catch((error) => {
  console.error("\n❌ Fatal error:", error);
  process.exit(1);
});
