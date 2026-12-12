/**
 * API endpoint to check all videos in database
 */

import { NextResponse } from "next/server";
import { db } from "@/db";
import { videos, users } from "@/db/schema";
import { eq, desc } from "drizzle-orm";

export async function GET() {
  try {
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
      .limit(10);

    const formatted = allVideos.map(({ video, user }) => ({
      uuid: video.uuid,
      userEmail: user?.email || 'Unknown',
      status: video.status,
      model: video.model,
      provider: video.provider,
      taskId: video.externalTaskId,
      createdAt: video.createdAt,
      prompt: video.prompt,
      errorMessage: video.errorMessage,
    }));

    return NextResponse.json({
      success: true,
      count: formatted.length,
      videos: formatted,
    });

  } catch (error) {
    console.error("Error fetching videos:", error);
    return NextResponse.json(
      {
        error: "Failed to fetch videos",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
