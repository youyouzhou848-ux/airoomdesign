import type {
  AIVideoProvider,
  VideoGenerationParams,
  VideoTaskResponse,
} from "../types";
import { getProviderModelId } from "../model-mapping";
import { ProxyAgent } from "undici";

export class EvolinkProvider implements AIVideoProvider {
  name = "evolink";
  supportImageToVideo = true; // evolink supports image-to-video
  private apiKey: string;
  private baseUrl = "https://api.evolink.ai/v1";
  private proxyAgent: ProxyAgent | undefined;

  constructor(apiKey: string) {
    this.apiKey = apiKey;

    // Setup proxy ONLY for local development (not production)
    const proxyUrl = process.env.HTTP_PROXY || process.env.HTTPS_PROXY;
    const isLocal = process.env.NODE_ENV === 'development';

    if (proxyUrl && isLocal) {
      console.log('[Evolink] Using proxy for local development:', proxyUrl);
      this.proxyAgent = new ProxyAgent(proxyUrl);
    }
  }

  async createTask(params: VideoGenerationParams): Promise<VideoTaskResponse> {
    // Map internal model ID (e.g. "veo-3.1") to the Evolink catalog ID
    // (e.g. "veo3.1-fast"). Falls back to the internal ID when the mapping
    // has no entry so unknown models keep their previous behavior.
    let model = params.model;
    try {
      model = getProviderModelId(params.model, "evolink", {
        imageUrl: params.imageUrl,
        mode: (params as Record<string, any>).mode,
      });
    } catch (error) {
      console.warn('[Evolink] Model mapping fallback:', {
        internal: params.model,
        error: error instanceof Error ? error.message : String(error),
      });
    }

    const normalizedQuality = params.quality
      ? String(params.quality).toLowerCase() === "high"
        ? "1080p"
        : String(params.quality).toLowerCase() === "standard"
          ? "720p"
          : String(params.quality).toLowerCase()
      : undefined;

    const omitRemoveWatermark = /^gemini-omni/i.test(String(model));

    const requestBody = {
      model: model,
      prompt: params.prompt,
      aspect_ratio: params.aspectRatio || "16:9",
      duration: params.duration || 10,
      ...(normalizedQuality && { quality: normalizedQuality }),
      image_urls: params.imageUrl ? [params.imageUrl] : undefined,
      ...(!omitRemoveWatermark && { remove_watermark: params.removeWatermark ?? true }),
      callback_url: params.callbackUrl,
    };

    // Log request details for debugging
    console.log('[Evolink] Request details:', {
      model: requestBody.model,
      internalModel: params.model,
      prompt_length: params.prompt?.length || 0,
      prompt_preview: params.prompt?.substring(0, 100),
      image_url_provided: !!params.imageUrl,
      image_url_length: params.imageUrl?.length || 0,
      image_url_preview: params.imageUrl?.substring(0, 100),
      callback_url_length: params.callbackUrl?.length || 0,
      total_request_size: JSON.stringify(requestBody).length,
    });

    const sendRequest = (body: typeof requestBody) =>
      fetch(`${this.baseUrl}/videos/generations`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${this.apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
        // Use proxy only for AI API calls (not global)
        ...(this.proxyAgent && { dispatcher: this.proxyAgent }),
      });

    let response = await sendRequest(requestBody);

    // Some Evolink models only accept specific durations (e.g. veo3.1-fast
    // supports [8] only). On a duration-validation 400, snap to the closest
    // supported duration and retry once instead of failing the generation.
    if (response.status === 400) {
      const errorBody = await response.json().catch(() => null);
      const message: string = errorBody?.error?.message || errorBody?.message || "";
      const allowedMatch = message.match(/duration=\[([0-9,\s]+)\]/i);
      if (allowedMatch) {
        const allowed = allowedMatch[1]
          .split(",")
          .map((v) => parseInt(v.trim(), 10))
          .filter((v) => Number.isFinite(v));
        const requested = Number(requestBody.duration) || 0;
        if (allowed.length > 0) {
          const snapped = allowed.reduce((best, v) =>
            Math.abs(v - requested) < Math.abs(best - requested) ? v : best
          , allowed[0]);
          console.warn('[Evolink] Duration not supported, retrying:', {
            model: requestBody.model,
            requested,
            snapped,
            allowed,
          });
          response = await sendRequest({ ...requestBody, duration: snapped as typeof requestBody.duration });
        }
      } else {
        console.error('[Evolink] API Error:', {
          status: 400,
          full_error: errorBody,
        });
        throw new Error(errorBody?.error?.message || errorBody?.message || "API error: 400");
      }
    }

    if (!response.ok) {
      const error = await response.json();
      console.error('[Evolink] API Error:', {
        status: response.status,
        error_code: error.code,
        error_message: error.message,
        full_error: error,
      });
      throw new Error(error.message || `API error: ${response.status}`);
    }

    const data = await response.json();

    return {
      taskId: data.id,
      provider: "evolink",
      status: this.mapStatus(data.status),
      progress: data.progress,
      estimatedTime: data.task_info?.estimated_time,
      raw: data,
    };
  }

  async getTaskStatus(taskId: string): Promise<VideoTaskResponse> {
    console.log('[Evolink] getTaskStatus called for:', { taskId });

    // Use /tasks/ endpoint for status checks
    const response = await fetch(`${this.baseUrl}/tasks/${taskId}`, {
      headers: { Authorization: `Bearer ${this.apiKey}` },
      // Use proxy only for AI API calls (not global)
      ...(this.proxyAgent && { dispatcher: this.proxyAgent }),
    });

    console.log('[Evolink] getTaskStatus response:', {
      status: response.status,
      ok: response.ok,
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('[Evolink] getTaskStatus error:', {
        status: response.status,
        errorText,
      });
      if (response.status === 404 || response.status === 410) {
        return {
          taskId,
          provider: "evolink",
          status: "failed",
          error: {
            code: "TASK_NOT_FOUND",
            message: errorText || "Task not found",
          },
        };
      }
      throw new Error(
        `Failed to get task status (${response.status}): ${errorText}`
      );
    }

    const data = await response.json();
    console.log('[Evolink] getTaskStatus data:', {
      id: data.id,
      status: data.status,
      progress: data.progress,
      hasVideoUrl: !!data.results?.[0],
      hasResults: !!data.results,
      resultsLength: data.results?.length || 0,
    });

    return {
      taskId: data.id,
      provider: "evolink",
      status: this.mapStatus(data.status),
      progress: data.progress,
      // Evolink API returns video URL in results array
      videoUrl: data.results?.[0],
      thumbnailUrl: data.data?.thumbnail_url,
      error: data.error,
      raw: data,
    };
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  parseCallback(payload: any): VideoTaskResponse {
    return {
      taskId: payload.id,
      provider: "evolink",
      status: this.mapStatus(payload.status),
      progress: payload.progress,
      videoUrl: payload.data?.video_url,
      thumbnailUrl: payload.data?.thumbnail_url,
      error: payload.error,
      raw: payload,
    };
  }

  private mapStatus(status: string): VideoTaskResponse["status"] {
    const map: Record<string, VideoTaskResponse["status"]> = {
      pending: "pending",
      processing: "processing",
      completed: "completed",
      failed: "failed",
      cancelled: "failed",
    };
    return map[status] || "pending";
  }
}
