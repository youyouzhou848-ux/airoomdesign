import { readFile } from "node:fs/promises";
import path from "node:path";
import { ROOM_RENDER_CREDITS } from "@/config/room-billing";
import { NextRequest, NextResponse } from "next/server";
import { headers } from "next/headers";
import { nanoid } from "nanoid";
import { auth } from "@/lib/auth/auth";
import { db, videos } from "@/db";
import { creditService } from "@/services/credit";
import { DESIGN_STYLES, SAMPLE_PHOTOS, type DesignMode } from "@/config/room-presets";
import { scanPromptWithWaffo } from "@/services/waffo";

export const maxDuration = 120;

interface GenerateRequestBody {
  mode: DesignMode;
  spaceType: string;
  styleId: string;
  creativity?: "faithful" | "balanced" | "bold";
  customPrompt?: string;
  imageDataUrl: string;
}

function isNonLocalHttpsUrl(rawUrl: string | undefined): rawUrl is string {
  if (!rawUrl) return false;
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== "https:") return false;
    const host = parsed.hostname.toLowerCase();
    return (
      host !== "localhost" &&
      host !== "127.0.0.1" &&
      host !== "::1" &&
      host !== "[::1]" &&
      !host.endsWith(".localhost")
    );
  } catch {
    return false;
  }
}

async function resolveImageInput(imageDataUrl: string): Promise<string | null> {
  const trimmed = imageDataUrl.trim();
  if (
    trimmed.startsWith("https://") ||
    trimmed.startsWith("http://") ||
    trimmed.startsWith("data:image/")
  ) {
    return trimmed;
  }

  const allowedSample = SAMPLE_PHOTOS.find(
    (sample) => sample.url.startsWith("/") && sample.url === trimmed
  );
  if (!allowedSample) {
    return null;
  }

  const appUrl = process.env.NEXT_PUBLIC_APP_URL;
  if (isNonLocalHttpsUrl(appUrl)) {
    return new URL(allowedSample.url, appUrl).toString();
  }

  const publicRoot = path.resolve(process.cwd(), "public");
  const relativePath = allowedSample.url.replace(/^\/+/, "");
  const absolutePath = path.resolve(publicRoot, relativePath);
  if (!absolutePath.startsWith(publicRoot + path.sep)) {
    return null;
  }

  const fileBuffer = await readFile(absolutePath);
  const ext = path.extname(absolutePath).toLowerCase();
  const mimeType =
    ext === ".png"
      ? "image/png"
      : ext === ".webp"
        ? "image/webp"
        : "image/jpeg";
  return `data:${mimeType};base64,${fileBuffer.toString("base64")}`;
}

function buildArchitecturalPrompt(body: GenerateRequestBody): string {
  const stylePreset =
    DESIGN_STYLES.find((s) => s.id === body.styleId) ?? DESIGN_STYLES[0];

  const preservation =
    body.creativity === "bold"
      ? "Keep the exact room perspective, camera angle, and main boundary walls/ground plane, while boldly upgrading finishes, furniture, lighting, and decor."
      : body.creativity === "faithful"
        ? "Strictly preserve every wall, window, door, ceiling height, structural column, and camera perspective from the input photo. Only restyle surfaces, furniture, plants, and lighting."
        : "Preserve the exact camera angle, walls, windows, doors, roof lines, and structural layout of the input photo while completely transforming materials, furnishings, greenery, and lighting.";

  const modeTask =
    body.mode === "landscape"
      ? `Redesign this ${body.spaceType || "backyard"} photo into a breathtaking ${stylePreset.name} landscape.`
      : body.mode === "staging"
        ? `Virtually stage this empty ${body.spaceType || "room"} photo with realistic, properly scaled ${stylePreset.name} furniture and decor. Do not move walls, windows, or flooring geometry.`
        : body.mode === "exterior"
          ? `Redesign the exterior architecture and curb appeal of this ${body.spaceType || "house"} in ${stylePreset.name} style.`
          : `Redesign this ${body.spaceType || "room"} interior photo in ${stylePreset.name} style.`;

  const extra = body.customPrompt?.trim()
    ? ` Additional user instructions: ${body.customPrompt.trim()}.`
    : "";

  return `${modeTask} ${preservation} Style direction: ${stylePreset.promptHint}.${extra} Output a single ultra-photorealistic 4K architectural photograph with natural lighting, accurate shadows, zero text, zero watermarks, and no collage or split frames.`;
}

async function generateWithEvolink(
  apiKey: string,
  prompt: string,
  imageInput: string
): Promise<{ resultImageUrl?: string; model?: string; error?: string; status?: number }> {
  const models = process.env.EVOLINK_IMAGE_MODEL
    ? [process.env.EVOLINK_IMAGE_MODEL]
    : ["nano-banana-2-lite", "gemini-2.5-flash-image", "gpt-4o-image", "flux-kontext-pro"];

  let lastErr = "EvoLink image generation failed";
  let lastStatus = 502;

  for (const model of models) {
    const createRes = await fetch("https://api.evolink.ai/v1/images/generations", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model,
        prompt,
        size: "4:3",
        quality: "2K",
        image_urls: [imageInput],
      }),
    });

    if (!createRes.ok) {
      lastStatus = createRes.status;
      const errTxt = await createRes.text();
      lastErr = errTxt.slice(0, 240);
      console.error("[room/generate][evolink] create error:", model, createRes.status, lastErr);
      if (createRes.status === 401 || createRes.status === 402 || createRes.status === 429) {
        return { error: lastErr, status: lastStatus, model };
      }
      continue;
    }

    const created = await createRes.json();
    // Synchronous image URL response
    const directUrl =
      created?.data?.[0]?.url ||
      created?.results?.[0] ||
      created?.image_url ||
      created?.url;
    if (directUrl) {
      return { resultImageUrl: directUrl, model };
    }

    // Asynchronous task polling
    const taskId = created?.id || created?.task_id || created?.data?.id;
    if (!taskId) {
      lastErr = "EvoLink returned no task ID";
      continue;
    }

    for (let i = 0; i < 45; i++) {
      await new Promise((r) => setTimeout(r, 2000));
      const pollRes = await fetch(`https://api.evolink.ai/v1/tasks/${taskId}`, {
        headers: { Authorization: `Bearer ${apiKey}` },
      });
      if (!pollRes.ok) continue;
      const poll = await pollRes.json();
      const st = String(poll?.status || poll?.data?.status || "").toLowerCase();
      if (st === "completed" || st === "succeeded" || st === "success") {
        const resArr = poll?.results || poll?.data?.results || poll?.output || [];
        const first = Array.isArray(resArr) ? resArr[0] : resArr;
        const url = typeof first === "string" ? first : first?.url;
        if (url) return { resultImageUrl: url, model };
        return { error: "Task completed without output image URL", status: 502, model };
      }
      if (st === "failed" || st === "error" || st === "cancelled") {
        return {
          error: poll?.error?.message || poll?.message || "EvoLink image task failed",
          status: 502,
          model,
        };
      }
    }
    return { error: "EvoLink image generation timed out", status: 504, model };
  }

  return { error: lastErr, status: lastStatus };
}

export async function POST(req: NextRequest) {
  let heldJobId: string | null = null;
  try {
    const session = await auth.api.getSession({ headers: await headers() });
    const userId = session?.user?.id;
    if (!userId) {
      return NextResponse.json(
        { error: "Please sign in with Google to generate AI room designs (free trial credits included).", code: "UNAUTHORIZED" },
        { status: 401 }
      );
    }

    const body = (await req.json()) as GenerateRequestBody;
    if (!body.imageDataUrl || typeof body.imageDataUrl !== "string") {
      return NextResponse.json(
        { error: "Please upload a room or yard photo first." },
        { status: 400 }
      );
    }

    const resolvedImageInput = await resolveImageInput(body.imageDataUrl);
    if (!resolvedImageInput) {
      return NextResponse.json(
        { error: "Invalid image source. Please upload a photo or pick a built-in sample." },
        { status: 400 }
      );
    }

    // Ensure new users receive their one-time free trial credits (idempotent)
    await creditService.grantNewUserCredits(userId);

    const evolinkKey = process.env.EVOLINK_API_KEY;
    if (!evolinkKey) {
      return NextResponse.json(
        {
          error: "AI image engine is initializing (EVOLINK_API_KEY not configured yet).",
          code: "ENGINE_NOT_CONFIGURED",
        },
        { status: 503 }
      );
    }

    const prompt = buildArchitecturalPrompt(body);

    // Waffo Pancake Content Safety pre-check before freezing credits or calling AI model
    const safety = await scanPromptWithWaffo(prompt);
    if (!safety.allowed) {
      console.warn("[room/generate][safety] blocked:", safety.action, safety.reasonCode);
      return NextResponse.json(
        {
          error: "Your design prompt did not pass our content safety check. Please revise your instructions and try again.",
          code: "CONTENT_SAFETY_BLOCKED",
        },
        { status: 400 }
      );
    }

    // Freeze credits before calling upstream AI provider
    const jobId = `room_${nanoid(16)}`;
    try {
      await creditService.freeze({
        userId,
        credits: ROOM_RENDER_CREDITS,
        videoUuid: jobId,
      });
      heldJobId = jobId;
    } catch (freezeErr) {
      if (!(freezeErr instanceof Error) || !freezeErr.message.startsWith("Insufficient credits")) {
        throw freezeErr;
      }
      return NextResponse.json(
        { error: freezeErr.message, code: "INSUFFICIENT_CREDITS" },
        { status: 402 }
      );
    }

    // Primary: EvoLink Image-to-Image (uses dedicated EVOLINK_API_KEY)
    const evo = await generateWithEvolink(evolinkKey, prompt, resolvedImageInput);
    if (evo.resultImageUrl) {
      await creditService.settle(jobId);
      heldJobId = null;

      // Persist generation record so users always see their designs in /my-creations
      await db
        .insert(videos)
        .values({
          uuid: jobId,
          userId,
          prompt,
          model: evo.model || "nano-banana-2-lite",
          parameters: {
            mode: body.mode,
            spaceType: body.spaceType,
            styleId: body.styleId,
            creativity: body.creativity || "balanced",
          },
          status: "COMPLETED",
          provider: "evolink",
          videoUrl: evo.resultImageUrl,
          thumbnailUrl: evo.resultImageUrl,
          aspectRatio: "4:3",
          resolution: "2K",
          creditsUsed: ROOM_RENDER_CREDITS,
          completedAt: new Date(),
        })
        .catch((dbErr) => {
          console.error("[room/generate] Failed to persist creation record:", dbErr);
        });

      const balance = await creditService.getBalance(userId).catch(() => null);
      return NextResponse.json({
        success: true,
        creationUuid: jobId,
        provider: "evolink",
        model: evo.model,
        resultImageUrl: evo.resultImageUrl,
        mode: body.mode,
        styleId: body.styleId,
        spaceType: body.spaceType,
        creditsUsed: ROOM_RENDER_CREDITS,
        availableCredits: balance?.availableCredits ?? null,
      });
    }

    // Upstream failed -> release frozen credits immediately
    await creditService.release(jobId).catch(() => {});
    heldJobId = null;

    return NextResponse.json(
      {
        error: evo.error || "EvoLink image generation failed. Frozen credits have been released.",
        status: evo.status || 502,
        model: evo.model,
        provider: "evolink",
        creditsRefunded: ROOM_RENDER_CREDITS,
      },
      { status: 502 }
    );
  } catch (err) {
    if (heldJobId) {
      await creditService.release(heldJobId).catch(() => {});
    }
    console.error("[room/generate] Unexpected error:", err);
    return NextResponse.json(
      { error: "Unexpected error while redesigning photo. Any frozen credits have been released." },
      { status: 500 }
    );
  }
}
