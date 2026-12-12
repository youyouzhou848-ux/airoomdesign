/**
 * Direct endpoint to update specific failed videos
 */

import { NextResponse } from "next/server";
import { db } from "@/db";
import { videos, VideoStatus } from "@/db/schema";
import { eq } from "drizzle-orm";

const TASKS_TO_UPDATE = [
  "task-unified-1769858656-mqsjcg6e",
  "task-unified-1769858435-30h0tgmo"
];

export async function GET() {
  try {
    const results = {
      updated: [] as any[],
      errors: [] as string[]
    };

    for (const taskId of TASKS_TO_UPDATE) {
      try {
        // Check Evolink API
        const response = await fetch(`https://api.evolink.ai/v1/tasks/${taskId}`, {
          headers: { Authorization: `Bearer ${process.env.EVOLINK_API_KEY}` }
        });

        const data = await response.json();

        if (data.status === "completed" && data.results?.[0]) {
          // Find the video in database
          const videoList = await db
            .select()
            .from(videos)
            .where(eq(videos.externalTaskId, taskId))
            .limit(1);

          if (videoList.length > 0) {
            const video = videoList[0];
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

            results.updated.push({
              taskId,
              videoUuid: video.uuid,
              videoUrl: data.results[0]
            });
          }
        } else if (data.status === "failed") {
          results.errors.push(`${taskId}: ${JSON.stringify(data.error)}`);
        }
      } catch (error) {
        results.errors.push(`${taskId}: ${error instanceof Error ? error.message : "Unknown error"}`);
      }
    }

    return NextResponse.json({
      success: true,
      results
    });

  } catch (error) {
    return NextResponse.json(
      {
        error: "Failed to update videos",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
