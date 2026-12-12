// ============================================
// 导航配置
// 统一管理所有导航菜单项
// ============================================

export interface NavItem {
  id: string;
  title: string;
  href: string;
  icon?: string; // Lucide 图标名称
  badge?: string; // 标签文字，如 "New", "Beta"
  requiresAuth?: boolean; // 是否需要登录
}

export interface NavGroup {
  id: string;
  title?: string; // 分组标题（可选）
  items: NavItem[];
}

// 左侧导航菜单 (工具页和管理页使用)
export const sidebarNavigation: NavGroup[] = [
  {
    id: "video",
    title: "VIDEO",
    items: [
      {
        id: "txt2vid",
        title: "Text to Video",
        href: "/text-to-video",
        icon: "Type",
      },
      {
        id: "img2vid",
        title: "Image to Video",
        href: "/image-to-video",
        icon: "ImagePlay",
      },
      {
        id: "ref2vid",
        title: "Reference Video",
        href: "/reference-to-video",
        icon: "Video",
      },
    ],
  },
  // 未来 IMAGE 分组扩展示例
  // {
  //   id: "image",
  //   title: "IMAGE",
  //   items: [
  //     { id: "txt2img", title: "Text to Image", href: "/text-to-image", icon: "Image" },
  //   ],
  // },
  {
    id: "user",
    items: [
      {
        id: "creations",
        title: "My Creations",
        href: "/my-creations",
        icon: "FolderOpen",
        requiresAuth: true,
      },
    ],
  },
  {
    id: "account",
    items: [
      {
        id: "credits",
        title: "Credits",
        href: "/credits",
        icon: "Gem",
      },
      {
        id: "settings",
        title: "Account",
        href: "/settings",
        icon: "User",
        requiresAuth: true,
      },
    ],
  },
];

// 落地页顶部导航 - Models 下拉菜单 (Pollo-style multi-model hub)
export const headerModels = [
  { id: "happywan", title: "Happy Wan 1.0", subtitle: "45s Clips & 70 References", href: "/happy-wan", badge: "Hot" },
  { id: "omni", title: "Gemini Omni 1.2 Flash", subtitle: "15s Budget Video + Audio", href: "/gemini-omni-flash", badge: "New" },
  { id: "veo", title: "Veo 3.1", subtitle: "Native Audio & Keyframes", href: "/veo-3-1", badge: "Popular" },
  { id: "veo-lite", title: "Veo 3.1 Lite", subtitle: "6 Credits Flat · Fast Drafts", href: "/veo-3-1-lite" },
  { id: "wan3", title: "Wan 3.0", subtitle: "1080p Audio & Reference", href: "/wan-3" },
  { id: "seedance25", title: "Seedance 2.5", subtitle: "Long-Form Coherent Motion", href: "/seedance-2-5" },
  { id: "kling4", title: "Kling 4.0", subtitle: "Cinematic Motion Control", href: "/kling-4" },
  { id: "flux31", title: "FLUX 3.1 Video", subtitle: "BFL 4K Video + Sound", href: "/flux-3-1-video", badge: "Soon" },
  { id: "sora", title: "Sora 2", subtitle: "Classic Multi-Scene", href: "/sora-2" },
];

// 落地页顶部导航 - Tools 下拉菜单
export const headerTools = [
  {
    id: "txt2vid",
    title: "Text to Video",
    href: "/text-to-video",
    icon: "Type",
  },
  {
    id: "img2vid",
    title: "Image to Video",
    href: "/image-to-video",
    icon: "ImagePlay",
  },
  {
    id: "ref2vid",
    title: "Reference to Video",
    href: "/reference-to-video",
    icon: "Video",
  },
  {
    id: "veo31-json",
    title: "Veo 3.1 JSON Prompt",
    href: "/tools/veo-3-1-json-prompt-generator",
    icon: "Sparkles",
    badge: "Free",
  },
  {
    id: "wan3-prompt",
    title: "Wan 3.0 Prompt Generator",
    href: "/tools/wan-3-prompt-generator",
    icon: "Sparkles",
    badge: "Free",
  },
  {
    id: "happywan-compare",
    title: "HappyWan vs Prime",
    href: "/compare/happy-wan-vs-prime",
    icon: "Video",
    badge: "Compare",
  },
];

// 落地页顶部导航 - 文档链接
export const headerDocs = {
  id: "docs",
  title: "Docs",
  href: "https://docs.nanovideo.ai",
  external: true,
};

// 用户菜单项 (HeaderSimple 组件使用)
export const userMenuItems = [
  { id: "creations", title: "My Creations", href: "/my-creations", icon: "FolderOpen" },
  { id: "credits", title: "Credits", href: "/credits", icon: "Gem" },
  { id: "settings", title: "Account", href: "/settings", icon: "User" },
];
