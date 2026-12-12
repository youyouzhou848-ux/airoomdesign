import { NextRequest, NextResponse } from "next/server";
import { DESIGN_STYLES, type DesignMode } from "@/config/room-presets";

export const maxDuration = 60;

interface GenerateRequestBody {
  mode: DesignMode;
  spaceType: string;
  styleId: string;
  creativity?: "faithful" | "balanced" | "bold";
  customPrompt?: string;
  imageDataUrl: string;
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

function parseDataUrl(dataUrl: string): { mimeType: string; base64: string } | null {
  const match = dataUrl.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/);
  if (!match) return null;
  return { mimeType: match[1], base64: match[2] };
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as GenerateRequestBody;

    if (!body.imageDataUrl) {
      return NextResponse.json(
        { error: "Please upload a room or yard photo first." },
        { status: 400 }
      );
    }

    const prompt = buildArchitecturalPrompt(body);

    // Resolve image base64 (either data URL from client canvas or remote sample URL)
    let parsed = parseDataUrl(body.imageDataUrl);
    if (!parsed && body.imageDataUrl.startsWith("https://")) {
      const imgRes = await fetch(body.imageDataUrl);
      if (!imgRes.ok) {
        return NextResponse.json(
          { error: "Could not load the selected sample image." },
          { status: 400 }
        );
      }
      const mimeType = imgRes.headers.get("content-type") || "image/jpeg";
      const buf = Buffer.from(await imgRes.arrayBuffer());
      parsed = { mimeType, base64: buf.toString("base64") };
    }

    if (!parsed) {
      return NextResponse.json(
        { error: "Unsupported image format. Please upload a JPG, PNG, or WebP photo." },
        { status: 400 }
      );
    }

    const geminiKey = process.env.GEMINI_API_KEY;
    if (!geminiKey) {
      return NextResponse.json(
        {
          error:
            "AI image engine is initializing (GEMINI_API_KEY not configured on server yet). Add GEMINI_API_KEY in Vercel Environment Variables to enable live 4K redesigns.",
          code: "ENGINE_NOT_CONFIGURED",
        },
        { status: 503 }
      );
    }

    const candidateModels = process.env.GEMINI_IMAGE_MODEL
      ? [process.env.GEMINI_IMAGE_MODEL]
      : [
          "gemini-2.5-flash-image",
          "gemini-3.1-flash-image",
          "gemini-2.0-flash-exp-image-generation",
        ];

    let data: { candidates?: Array<{ content?: { parts?: Array<{ inlineData?: { data?: string; mimeType?: string } }> } }> } | null = null;
    let lastStatus = 502;
    let usedModel = candidateModels[0];

    for (const model of candidateModels) {
      usedModel = model;
      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;
      const geminiRes = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": geminiKey,
        },
        body: JSON.stringify({
          contents: [
            {
              role: "user",
              parts: [
                { text: prompt },
                {
                  inlineData: {
                    mimeType: parsed.mimeType,
                    data: parsed.base64,
                  },
                },
              ],
            },
          ],
          generationConfig: {
            responseModalities: ["TEXT", "IMAGE"],
          },
        }),
      });

      if (geminiRes.ok) {
        data = await geminiRes.json();
        break;
      }
      lastStatus = geminiRes.status;
      const errText = await geminiRes.text();
      console.error("[room/generate] Gemini error:", model, geminiRes.status, errText.slice(0, 300));
      if (geminiRes.status !== 404) break;
    }

    if (!data) {
      return NextResponse.json(
        {
          error: "Image generation failed upstream. Please try again in a few seconds.",
          status: lastStatus,
          model: usedModel,
        },
        { status: 502 }
      );
    }
    const parts = data?.candidates?.[0]?.content?.parts ?? [];
    const imgPart = parts.find(
      (p: { inlineData?: { data?: string; mimeType?: string } }) => p?.inlineData?.data
    );

    if (!imgPart?.inlineData?.data) {
      return NextResponse.json(
        { error: "The model returned no redesigned image. Try a clearer room or yard photo." },
        { status: 502 }
      );
    }

    const outMime = imgPart.inlineData.mimeType || "image/png";
    const resultImageUrl = `data:${outMime};base64,${imgPart.inlineData.data}`;

    return NextResponse.json({
      success: true,
      resultImageUrl,
      mode: body.mode,
      styleId: body.styleId,
      spaceType: body.spaceType,
    });
  } catch (err) {
    console.error("[room/generate] Unexpected error:", err);
    return NextResponse.json(
      { error: "Unexpected error while redesigning photo." },
      { status: 500 }
    );
  }
}
