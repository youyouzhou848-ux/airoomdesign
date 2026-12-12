/**
 * Default Configuration for VideoGeneratorInput
 *
 * These defaults are provided as a convenience for quick setup.
 * You can override any of these by passing your own data to the component.
 *
 * @example
 * ```tsx
 * // Use all defaults
 * <VideoGeneratorInput />
 *
 * // Override only video models
 * <VideoGeneratorInput
 *   config={{
 *     videoModels: myCustomModels,
 *     // Other configs will use defaults
 *   }}
 * />
 *
 * // Completely custom configuration
 * <VideoGeneratorInput
 *   config={myCompleteConfig}
 * />
 * ```
 */

import type {
  VideoModel,
  ImageModel,
  GeneratorMode,
  ImageStyle,
  PromptTemplate,
  GeneratorConfig,
  GeneratorDefaults,
  GeneratorTexts,
  OutputNumberOption,
} from "./types";

// ============================================================================
// Video Models
// ============================================================================

export const DEFAULT_VIDEO_MODELS: VideoModel[] = [
  // ============================================================================
  // Sora Series - OpenAI
  // ============================================================================
  {
    id: "sora-2",
    name: "Sora 2",
    icon: "https://videocdn.pollo.ai/web-cdn/pollo/test/cm3pol28q0000ojuuyeo77e36/image/1759998830447-10c6484e-786d-4d05-a2c4-f0c929b1042b.svg",
    color: "#000000",
    description: "OpenAI's advanced video generation model",
    maxDuration: "15 sec",
    creditCost: 2, // 10s 无水印 = 2 积分 (1.6 Credits 向上取整)
    // API: duration supports 10, 15 sec
    durations: ["10s", "15s"],
    // API: aspect_ratio supports 16:9, 9:16
    aspectRatios: ["16:9", "9:16"],
    // API: max 1 image, optional (Text/Image to Video)
    maxImages: 1,
  },
  // ============================================================================
  // Wan Series
  // ============================================================================
  {
    id: "wan2.6",
    name: "Wan 2.6",
    icon: "https://videocdn.pollo.ai/model-icon/svg/Group.svg",
    color: "#ff6a00",
    description: "Text/Image/Reference video to video with audio support",
    maxDuration: "10 sec",
    creditCost: 25, // 5s 720p = 25 积分
    // Text/Image to Video mode: duration supports 5, 10 sec (❌ 不支持 15s)
    // Reference Video mode: duration supports 5, 10 sec
    durations: ["5s", "10s"],
    // API: aspect_ratio supports 16:9, 9:16, 1:1, 4:3, 3:4
    aspectRatios: ["16:9", "9:16", "1:1", "4:3", "3:4"],
    // API: 720p/1080p
    resolutions: ["720P", "1080P"],
    // Text/Image to Video: optional image input (text-only or with image)
    // Reference Video mode: accepts video input (1-3 videos)
    maxImages: 1,
    // Image constraints (when image is provided)
    imageConstraints: {
      minWidth: 360,
      maxWidth: 2000,
      minHeight: 360,
      maxHeight: 2000,
      maxSizeMB: 10,
      formats: ["jpg", "jpeg", "png", "webp", "bmp"],
    },
    // Supports audio generation
    supportsAudio: true,
    audioConstraints: {
      minDuration: 3,
      maxDuration: 30,
      maxSizeMB: 15,
      formats: ["mp3"],
    },
    // Reference Video constraints (for reference-to-video mode)
    videoInputConstraints: {
      minVideos: 1,
      maxVideos: 3,
      minDuration: 2,
      maxDuration: 30,
      maxSizeMB: 100,
      formats: ["mp4", "mov"],
    },
    // This model accepts both images and videos depending on mode
    hint: "Reference Video mode: 1-3 videos, 2-30s each",
  },

  // ============================================================================
  // Veo Series - Google (generate-preview API)
  // ============================================================================
  {
    id: "veo-3.1",
    name: "Veo 3.1",
    icon: "https://videocdn.pollo.ai/web-cdn/pollo/production/cm3po9yyf0003oh0c2iyt8ajy/image/1753259785486-de7c53b0-9576-4d3e-a76a-a94fcac57bf1.svg",
    color: "#4285f4",
    description: "Google's video generation with reference support",
    maxDuration: "8 sec",
    creditCost: 10, // 固定 10 积分 (9.6 Credits 向上取整)
    // API: duration 只支持 8 sec
    durations: ["8s"],
    // API: aspect_ratio supports 16:9, 9:16
    aspectRatios: ["16:9", "9:16"],
    // API: supports TEXT and FIRST&LAST modes, max 2 images
    maxImages: 2,
    // API: n=1~4
    outputNumbers: [
      { value: 1 },
      { value: 2, isPro: true },
      { value: 3, isPro: true },
      { value: 4, isPro: true },
    ],
  },

  // ============================================================================
  // Seedance Series
  // ============================================================================
  {
    id: "seedance-1.5-pro",
    name: "Seedance 1.5 Pro",
    icon: "https://videocdn.pollo.ai/web-cdn/pollo/production/cm3po9yyf0003oh0c2iyt8ajy/image/1754894158793-1e7ef687-c3c1-4f44-8b06-d044a8121f66.svg",
    color: "#10b981",
    description: "Text/Image/Frames to video with audio",
    maxDuration: "12 sec",
    creditCost: 16, // 最小 4s 720p 有音频 = 16 积分 (4秒 × 4积分/秒)
    // API: duration supports 4-12 sec (any integer)
    durations: ["4s", "5s", "6s", "7s", "8s", "9s", "10s", "11s", "12s"],
    // API: aspect_ratio supports 16:9, 9:16, 1:1, 4:3, 3:4, 21:9
    aspectRatios: ["16:9", "9:16", "1:1", "4:3", "3:4", "21:9"],
    // API: quality 480p, 720p (default), 1080p
    resolutions: ["480P", "720P", "1080P"],
    // API: 0 images = T2V, 1 image = I2V, 2 images = first-last-frame
    maxImages: 2,
    // Image constraints
    imageConstraints: {
      maxSizeMB: 10,
      formats: ["jpg", "jpeg", "png", "webp"],
    },
    // Supports audio generation (默认开启)
    supportsAudio: true,
  },

  // ============================================================================
  // Wan 3.0 - Alibaba
  // ============================================================================
  {
    id: "wan-3.0",
    name: "Wan 3.0",
    icon: "https://videocdn.pollo.ai/model-icon/svg/Group.svg",
    color: "#f97316",
    description: "Next-gen Alibaba Wan 3.0 with native audio & 1080p motion",
    maxDuration: "15 sec",
    creditCost: 25,
    durations: ["5s", "10s", "15s"],
    aspectRatios: ["16:9", "9:16", "1:1", "4:3", "3:4"],
    resolutions: ["720P", "1080P"],
    maxImages: 1,
    supportsAudio: true,
  },

  // ============================================================================
  // Seedance 2.5 - ByteDance
  // ============================================================================
  {
    id: "seedance-2.5",
    name: "Seedance 2.5",
    icon: "https://videocdn.pollo.ai/web-cdn/pollo/production/cm3po9yyf0003oh0c2iyt8ajy/image/1754894158793-1e7ef687-c3c1-4f44-8b06-d044a8121f66.svg",
    color: "#14b8a6",
    description: "Long-form coherent video with synchronized audio & multi-reference",
    maxDuration: "15 sec",
    creditCost: 25,
    durations: ["5s", "8s", "10s", "15s"],
    aspectRatios: ["16:9", "9:16", "1:1", "4:3", "3:4", "21:9"],
    resolutions: ["480P", "720P", "1080P"],
    maxImages: 2,
    supportsAudio: true,
  },

  // ============================================================================
  // Kling 4.0 - Kuaishou
  // ============================================================================
  {
    id: "kling-4.0",
    name: "Kling 4.0",
    icon: "https://videocdn.pollo.ai/web-cdn/pollo/test/cm3pol28q0000ojuuyeo77e36/image/1759998830447-10c6484e-786d-4d05-a2c4-f0c929b1042b.svg",
    color: "#8b5cf6",
    description: "Cinematic camera motion control with stereo native audio",
    maxDuration: "15 sec",
    creditCost: 30,
    durations: ["5s", "10s", "15s"],
    aspectRatios: ["16:9", "9:16", "1:1"],
    resolutions: ["720P", "1080P"],
    maxImages: 2,
    supportsAudio: true,
  },

  // ============================================================================
  // Veo 3.1 Lite - Google
  // ============================================================================
  {
    id: "veo-3.1-lite",
    name: "Veo 3.1 Lite",
    icon: "https://videocdn.pollo.ai/web-cdn/pollo/production/cm3po9yyf0003oh0c2iyt8ajy/image/1753259785486-de7c53b0-9576-4d3e-a76a-a94fcac57bf1.svg",
    color: "#38bdf8",
    description: "Fast, budget-friendly Veo 3.1 tier for rapid iteration",
    maxDuration: "8 sec",
    creditCost: 6,
    durations: ["8s"],
    aspectRatios: ["16:9", "9:16"],
    maxImages: 2,
    supportsAudio: true,
  },

  // ============================================================================
  // Happy Wan 1.0 - Alibaba (Wan 4.0)
  // ============================================================================
  {
    id: "happy-wan",
    name: "Happy Wan 1.0",
    icon: "https://videocdn.pollo.ai/model-icon/svg/Group.svg",
    color: "#f43f5e",
    description: "Alibaba Wan 4.0: up to 45s coherent clips with native audio",
    maxDuration: "45 sec",
    creditCost: 35,
    durations: ["5s", "10s", "15s", "30s", "45s"],
    aspectRatios: ["16:9", "9:16", "1:1", "4:3", "3:4"],
    resolutions: ["480P", "720P", "1080P"],
    maxImages: 3,
    supportsAudio: true,
  },

  // ============================================================================
  // Happy Wan 1.0 Prime - Alibaba (Wan 4.0 Premium)
  // ============================================================================
  {
    id: "happy-wan-prime",
    name: "Happy Wan 1.0 Prime",
    icon: "https://videocdn.pollo.ai/model-icon/svg/Group.svg",
    color: "#ec4899",
    description: "Faster, higher-fidelity Wan 4.0 Prime tier for final renders",
    maxDuration: "45 sec",
    creditCost: 45,
    durations: ["5s", "10s", "15s", "30s", "45s"],
    aspectRatios: ["16:9", "9:16", "1:1", "4:3", "3:4"],
    resolutions: ["480P", "720P", "1080P"],
    maxImages: 3,
    supportsAudio: true,
  },

  // ============================================================================
  // Gemini Omni 1.2 Flash - Google
  // ============================================================================
  {
    id: "gemini-omni-flash",
    name: "Gemini Omni 1.2 Flash",
    icon: "https://videocdn.pollo.ai/web-cdn/pollo/production/cm3po9yyf0003oh0c2iyt8ajy/image/1753259785486-de7c53b0-9576-4d3e-a76a-a94fcac57bf1.svg",
    color: "#6366f1",
    description: "Google's budget Omni 1.2 Flash line: 3–15s clips with synced audio",
    maxDuration: "15 sec",
    creditCost: 25,
    durations: ["5s", "8s", "10s", "15s"],
    aspectRatios: ["16:9", "9:16"],
    resolutions: ["720P", "1080P"],
    maxImages: 2,
    supportsAudio: true,
  },
];

// ============================================================================
// Image Models (placeholder for future use)
// ============================================================================

export const DEFAULT_IMAGE_MODELS: ImageModel[] = [];

// ============================================================================
// Generation Modes
// ============================================================================

export const DEFAULT_VIDEO_MODES: GeneratorMode[] = [
  {
    id: "text-image-to-video",
    name: "Text/Image to Video",
    icon: "text",
    uploadType: "single",
    description: "Generate video from text prompt with optional reference image",
    // All 11 live EvoLink video models (frontier models first)
    supportedModels: [
      "happy-wan",
      "happy-wan-prime",
      "gemini-omni-flash",
      "veo-3.1",
      "veo-3.1-lite",
      "wan-3.0",
      "seedance-2.5",
      "kling-4.0",
      "sora-2",
      "wan2.6",
      "seedance-1.5-pro",
    ],
  },
  {
    id: "frames-to-video",
    name: "Frames to Video",
    icon: "frames",
    uploadType: "start-end",
    description: "Generate video from start and end frame images",
    supportedModels: [
      "veo-3.1",
      "veo-3.1-lite",
      "gemini-omni-flash",
      "seedance-2.5",
      "seedance-1.5-pro",
    ],
    aspectRatios: ["16:9", "9:16"],
  },
  {
    id: "reference-to-video",
    name: "Reference to Video",
    icon: "reference",
    uploadType: "characters",
    description: "Generate video using character reference images or videos",
    supportedModels: [
      "happy-wan",
      "happy-wan-prime",
      "gemini-omni-flash",
      "wan-3.0",
      "veo-3.1",
      "wan2.6",
    ],
    aspectRatios: ["16:9", "9:16"],
    durations: ["5s", "8s", "10s", "15s"],
  },
];

export const DEFAULT_IMAGE_MODES: GeneratorMode[] = [];

// ============================================================================
// Image Styles
// ============================================================================

export const DEFAULT_IMAGE_STYLES: ImageStyle[] = [
  { id: "auto", name: "Auto" },
  { id: "ghibli", name: "Ghibli" },
  { id: "ultra-realism", name: "Ultra Realism" },
  { id: "pixel-art", name: "Pixel Art" },
  { id: "japanese-anime", name: "Japanese Anime" },
  { id: "3d-render", name: "3D Render" },
  { id: "steampunk", name: "Steampunk" },
  { id: "watercolor", name: "Watercolor" },
  { id: "cyberpunk", name: "Cyberpunk" },
  { id: "oil-painting", name: "Oil Painting" },
  { id: "comic-book", name: "Comic Book" },
  { id: "minimalist", name: "Minimalist" },
];

// ============================================================================
// Aspect Ratios
// ============================================================================

// Based on API docs, video models mainly support 16:9 and 9:16
export const DEFAULT_VIDEO_ASPECT_RATIOS = ["16:9", "9:16"];
export const DEFAULT_IMAGE_ASPECT_RATIOS = ["1:1", "16:9", "3:2", "2:3", "3:4", "4:3", "9:16"];

// ============================================================================
// Video Options
// ============================================================================

// Different models support different durations - common options listed here
// sora-2: 10s, 15s
// wan2.6: 5s, 10s
// veo-3.1: 8s
// seedance-1.5-pro: 4s-12s
export const DEFAULT_DURATIONS = ["4s", "5s", "6s", "8s", "10s", "12s", "15s"];
export const DEFAULT_RESOLUTIONS: string[] = [];

// ============================================================================
// Output Numbers (with Pro support)
// ============================================================================

export const DEFAULT_VIDEO_OUTPUT_NUMBERS: OutputNumberOption[] = [
  { value: 1 },
  { value: 2, isPro: true },
  { value: 3, isPro: true },
  { value: 4, isPro: true },
];

export const DEFAULT_IMAGE_OUTPUT_NUMBERS: OutputNumberOption[] = [
  { value: 1 },
  { value: 2, isPro: true },
  { value: 4, isPro: true },
  { value: 8, isPro: true },
];

// ============================================================================
// Prompt Templates
// ============================================================================

export const DEFAULT_PROMPT_TEMPLATES: PromptTemplate[] = [
  {
    id: "1",
    label: "Luxury Watch Ad",
    category: "Product",
    text: "Macro commercial shot of a matte-black mechanical watch rotating slowly on dark volcanic stone, crisp studio rim light, fine mist drifting in the air, shallow depth of field. Sound: soft mechanical ticking and deep ambient hum.",
  },
  {
    id: "2",
    label: "Tokyo Neon Rain",
    category: "Cinematic",
    text: "Slow tracking shot down a rain-slicked Tokyo alleyway at midnight, glowing neon signs reflecting across wet asphalt, umbrellas passing in bokeh, 35mm cinema look. Sound: gentle rain, distant footsteps and city ambiance.",
  },
  {
    id: "3",
    label: "Espresso Pour",
    category: "Lifestyle",
    text: "Slow-motion close-up of a barista pouring silky steamed milk into a ceramic cup of espresso at a sunlit café counter, rising steam illuminated by warm morning window light. Sound: espresso machine hiss and soft café murmur.",
  },
  {
    id: "4",
    label: "Alpine Sunrise Drone",
    category: "Nature",
    text: "Sweeping aerial drone flyover across snow-dusted alpine peaks at sunrise, golden sunbeams piercing low valley clouds, crisp 24fps cinematic wide shot. Sound: subtle high-altitude wind.",
  },
  {
    id: "5",
    label: "Street Food Sizzle",
    category: "Social",
    text: "Overhead close-up of crispy street-market dumplings lifted with chopsticks from a cast-iron pan, fragrant steam catching warm tungsten lights, vibrant commercial food photography. Sound: lively sizzle and night market chatter.",
  },
  {
    id: "6",
    label: "Skincare UGC Hook",
    category: "E-Commerce",
    text: "Minimalist amber glass serum bottle on a travertine stone pedestal, crystal-clear water droplets splashing in slow motion around the base, soft diffused daylight, clean luxury beauty ad aesthetic.",
  },
  {
    id: "7",
    label: "Cyberpunk Portrait",
    category: "Creative",
    text: "Cinematic slow push-in on a futuristic traveler in a rain-soaked cyberpunk street, soft cyan and magenta holographic reflections across their visor, atmospheric fog and neon bokeh. Sound: rain patter and synth drone.",
  },
  {
    id: "8",
    label: "Ocean Golden Hour",
    category: "Nature",
    text: "Low-angle gliding shot over calm golden-hour ocean waves rolling gently onto wet sand, warm amber reflections shimmering across the water surface, peaceful cinematic mood. Sound: rhythmic surf and coastal breeze.",
  },
  {
    id: "9",
    label: "Cozy Rainy Café",
    category: "Lifestyle",
    text: "Warm interior shot beside a rain-streaked café window at dusk, an open notebook and steaming mug of tea under a glowing brass lamp, blurred street lights outside. Sound: soft rain tapping glass and quiet room tone.",
  },
  {
    id: "10",
    label: "Sci-Fi Orbit Reveal",
    category: "Cinematic",
    text: "Smooth orbital camera reveal around a sleek space station silhouetted against a glowing blue planet horizon as the sun rises over the atmosphere, ultra-detailed sci-fi cinematography. Sound: deep resonant space ambiance.",
  },
];

// ============================================================================
// Combined Default Config
// ============================================================================

/**
 * Complete default configuration
 * Use this as a starting point or reference
 */
export const DEFAULT_CONFIG: GeneratorConfig = {
  videoModels: DEFAULT_VIDEO_MODELS,
  imageModels: DEFAULT_IMAGE_MODELS,
  videoModes: DEFAULT_VIDEO_MODES,
  imageModes: DEFAULT_IMAGE_MODES,
  imageStyles: DEFAULT_IMAGE_STYLES,
  promptTemplates: DEFAULT_PROMPT_TEMPLATES,
  aspectRatios: {
    video: DEFAULT_VIDEO_ASPECT_RATIOS,
    image: DEFAULT_IMAGE_ASPECT_RATIOS,
  },
  durations: DEFAULT_DURATIONS,
  resolutions: DEFAULT_RESOLUTIONS,
  outputNumbers: {
    video: DEFAULT_VIDEO_OUTPUT_NUMBERS,
    image: DEFAULT_IMAGE_OUTPUT_NUMBERS,
  },
};

/**
 * Default initial values
 */
export const DEFAULT_DEFAULTS: GeneratorDefaults = {
  generationType: "video",
  videoModel: "veo-3.1",
  imageModel: "flux-pro",
  videoMode: "text-image-to-video",
  imageMode: "text-to-image",
  videoAspectRatio: "16:9",
  imageAspectRatio: "1:1",
  duration: "8s",       // veo-3.1 default
  resolution: "720P",   // default for models with resolution support
  videoOutputNumber: 1,
  imageOutputNumber: 1,
  imageStyle: "auto",
};

/**
 * Default video quality options
 */
export const DEFAULT_QUALITIES = ["standard", "high"];

/**
 * Default English texts
 */
export const DEFAULT_TEXTS_EN: GeneratorTexts = {
  videoPlaceholder:
    "Describe your scene, camera movement, lighting, and sound — or click a prompt preset below...",
  imagePlaceholder: "Describe the image you want to create...",
  aiVideo: "AI Video",
  aiImage: "AI Image",
  credits: "Credits",
  videoModels: "Video Models",
  imageModels: "Image Models",
  selectStyle: "Select Style",
  aspectRatio: "Aspect Ratio",
  videoLength: "Video Length",
  resolution: "Resolution",
  outputNumber: "Output Number",
  numberOfImages: "Number of Images",
  promptTooLong: "Prompt too long. Please shorten it.",
  start: "Start",
  end: "End",
  optional: "(Opt)",
};

/**
 * Default Chinese texts
 */
export const DEFAULT_TEXTS_ZH: GeneratorTexts = {
  videoPlaceholder: "输入你的想法来生成视频",
  imagePlaceholder: "输入你的想法来生成图片",
  aiVideo: "AI 视频",
  aiImage: "AI 图片",
  credits: "积分",
  videoModels: "视频模型",
  imageModels: "图片模型",
  selectStyle: "选择风格",
  aspectRatio: "宽高比",
  videoLength: "视频时长",
  resolution: "分辨率",
  outputNumber: "输出数量",
  numberOfImages: "图片数量",
  promptTooLong: "提示词过长，请缩短",
  start: "起始",
  end: "结束",
  optional: "(可选)",
};

// ============================================================================
// Helper Functions
// ============================================================================

/**
 * Merge user config with defaults
 * User config takes priority
 */
export function mergeConfig(userConfig?: GeneratorConfig): GeneratorConfig {
  if (!userConfig) return DEFAULT_CONFIG;

  return {
    videoModels: userConfig.videoModels ?? DEFAULT_CONFIG.videoModels,
    imageModels: userConfig.imageModels ?? DEFAULT_CONFIG.imageModels,
    videoModes: userConfig.videoModes ?? DEFAULT_CONFIG.videoModes,
    imageModes: userConfig.imageModes ?? DEFAULT_CONFIG.imageModes,
    imageStyles: userConfig.imageStyles ?? DEFAULT_CONFIG.imageStyles,
    promptTemplates: userConfig.promptTemplates ?? DEFAULT_CONFIG.promptTemplates,
    aspectRatios: {
      video: userConfig.aspectRatios?.video ?? DEFAULT_CONFIG.aspectRatios?.video,
      image: userConfig.aspectRatios?.image ?? DEFAULT_CONFIG.aspectRatios?.image,
    },
    durations: userConfig.durations ?? DEFAULT_CONFIG.durations,
    resolutions: userConfig.resolutions ?? DEFAULT_CONFIG.resolutions,
    outputNumbers: {
      video: userConfig.outputNumbers?.video ?? DEFAULT_CONFIG.outputNumbers?.video,
      image: userConfig.outputNumbers?.image ?? DEFAULT_CONFIG.outputNumbers?.image,
    },
  };
}

/**
 * Merge user defaults with system defaults
 */
export function mergeDefaults(userDefaults?: GeneratorDefaults): GeneratorDefaults {
  if (!userDefaults) return DEFAULT_DEFAULTS;

  return {
    ...DEFAULT_DEFAULTS,
    ...userDefaults,
  };
}

/**
 * Get texts for a locale
 */
export function getTexts(locale?: string, customTexts?: GeneratorTexts): GeneratorTexts {
  const baseTexts = locale === "zh" ? DEFAULT_TEXTS_ZH : DEFAULT_TEXTS_EN;

  if (!customTexts) return baseTexts;

  return {
    ...baseTexts,
    ...customTexts,
  };
}
