#!/usr/bin/env tsx
import { db } from "@/db";
import { videos, VideoStatus } from "@/db/schema";
import { eq } from "drizzle-orm";

const taskId = process.argv[2];

if (!taskId) {
  console.error("Usage: tsx scripts/check-task-status.ts <task_id>");
  process.exit(1);
}

console.log(`\n🔍 Checking task: ${taskId}\n`);

const videoList = await db
  .select()
  .from(videos)
  .where(eq(videos.externalTaskId, taskId))
  .limit(1);

if (videoList.length === 0) {
  console.log(`❌ Video not found for task: ${taskId}`);
  process.exit(1);
}

const video = videoList[0];
console.log(`📹 Video UUID: ${video.uuid}`);
console.log(`   Status: ${video.status}`);
console.log(`   Error: ${video.errorMessage || 'None'}\n`);

// Check Evolink API
const response = await fetch(`https://api.evolink.ai/v1/tasks/${taskId}`, {
  headers: { Authorization: `Bearer ${process.env.EVOLINK_API_KEY}` }
});

const data = await response.json();
console.log(`📊 Evolink Status:`);
console.log(`   Status: ${data.status}`);
console.log(`   Progress: ${data.progress}%`);
if (data.results && data.results.length > 0) {
  console.log(`   Video URL: ${data.results[0]}`);
}
console.log();

if (data.status === "completed" && data.results?.[0]) {
  console.log(`✅ Video is completed! Updating database...`);
  await db
    .update(videos)
    .set({
      status: VideoStatus.COMPLETED,
      videoUrl: data.results[0],
      errorMessage: null,
      completedAt: new Date(),
      updatedAt: new Date(),
    })
    .where(eq(videos.uuid, video.uuid));
  console.log(`✅ Updated video: ${video.uuid}`);
} else if (data.status === "failed") {
  console.log(`❌ Task failed: ${JSON.stringify(data.error)}`);
}

process.exit(0);
