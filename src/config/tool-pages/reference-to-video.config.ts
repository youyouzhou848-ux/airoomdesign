import { ToolPageConfig } from "./types";

/**
 * Reference to Video 工具页面配置
 */
export const referenceToVideoConfig: ToolPageConfig = {
  // SEO 配置
  seo: {
    title: "Reference to Video - Transform Videos with AI",
    description: "Upload a reference video and transform it into something new with AI. Change style, add effects, or create variations while maintaining the essence of your original video.",
    keywords: [
      "reference to video",
      "video to video",
      "ai video transformation",
      "video restyle",
      "video variation",
      "video editing ai",
      ],
    ogImage: "/og-reference-to-video.jpg",
  },

  // 生成器配置
  generator: {
    mode: "reference-to-video",
    uiMode: "compact",
    defaults: {
      model: "happy-wan",
      duration: 5,
      aspectRatio: "16:9",
      outputNumber: 1,
    },
    models: {
      available: [
        "happy-wan",
        "happy-wan-prime",
        "gemini-omni-flash",
        "wan-3.0",
        "veo-3.1",
        "wan2.6",
      ],
      default: "happy-wan",
    },
    features: {
      showImageUpload: true,
      showPromptInput: true,
      showModeSelector: false,
    },
    promptPlaceholder: "Describe how you want to transform the video... e.g., 'Change to anime style, add snow effect'",
    settings: {
      showDuration: false,
      showAspectRatio: true,
      showQuality: false,
      showOutputNumber: false,
      showAudioGeneration: false,
      aspectRatios: ["same-as-original", "16:9", "9:16", "1:1", "4:3"],
    },
  },

  // Landing Page 配置
  landing: {
    hero: {
      title: "Transform Your Videos with AI",
      description: "Upload a reference video and transform it into something new with AI. Change style, add effects, or create variations while maintaining the essence of your original video.",
      ctaText: "Get Started",
    },

    examples: [
      {
        thumbnail: "https://images.unsplash.com/photo-1536240478700-b869070f9279?w=600&q=80",
        title: "Style Transfer",
        prompt: "Transform video into anime style with vibrant colors",
      },
      {
        thumbnail: "https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=600&q=80",
        title: "Add Weather Effects",
        prompt: "Add rain and fog atmosphere to the scene",
      },
    ],

    features: [
      "Upload reference videos (MP4, MOV, AVI up to 100MB)",
      "AI-powered style transfer and transformation",
      "Maintain original video timing and flow",
      "Create multiple variations from one reference",
      "Support for various artistic styles and effects",
    ],

    supportedModels: [
      { name: "Wan 2.6", provider: "Alibaba", color: "#8b5cf6" },
      { name: "Seedance 1.5", provider: "ByteDance", color: "#ec4899" },
    ],
  },

  // 多语言 key 前缀
  i18nPrefix: "ToolPage.ReferenceToVideo",
};

export default referenceToVideoConfig;
