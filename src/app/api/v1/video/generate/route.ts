import { NextRequest } from "next/server";
import { videoService } from "@/services/video";
import { requireAuth } from "@/lib/api/auth";
import { apiSuccess, handleApiError } from "@/lib/api/response";
import { z } from "zod";

const generateSchema = z.object({
  prompt: z.string().min(1).max(5000),
  model: z.string().min(1),
  duration: z.number().optional(),
  aspectRatio: z.string().optional(),
  quality: z.string().optional(),
  imageUrl: z.string().url().optional().or(z.literal("")),
  mode: z.string().optional(),
  outputNumber: z.number().optional().default(1),
  generateAudio: z.boolean().optional(),
});

export async function POST(request: NextRequest) {
  try {
    console.log('[API /video/generate] Request received');
    const user = await requireAuth(request);
    const body = await request.json();

    console.log('[API /video/generate] Request body:', {
      userId: user.id,
      model: body.model,
      promptLength: body.prompt?.length,
      promptPreview: body.prompt?.substring(0, 50),
      duration: body.duration,
      aspectRatio: body.aspectRatio,
      quality: body.quality,
      hasImageUrl: !!body.imageUrl,
      imageUrlLength: body.imageUrl?.length || 0,
    });

    const data = generateSchema.parse(body);

    console.log('[API /video/generate] Schema validation passed');

    const result = await videoService.generate({
      userId: user.id,
      prompt: data.prompt,
      model: data.model,
      duration: data.duration,
      aspectRatio: data.aspectRatio,
      quality: data.quality,
      imageUrl: data.imageUrl === "" ? undefined : data.imageUrl,
      mode: data.mode,
      outputNumber: data.outputNumber,
      generateAudio: data.generateAudio,
    });

    console.log('[API /video/generate] Success:', {
      videoUuid: result.videoUuid,
      taskId: result.taskId,
      provider: result.provider,
    });

    return apiSuccess(result);
  } catch (error) {
    console.error('[API /video/generate] Error:', error);
    return handleApiError(error);
  }
}
