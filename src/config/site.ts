export interface SiteConfig {
  name: string;
  description: string;
  url: string;
  ogImage: string;
  links: {
    github?: string;
    twitter?: string;
    discord?: string;
  };
  auth: {
    enableGoogleLogin: boolean;
    enableMagicLinkLogin: boolean;
    defaultProvider: "google" | "email";
  };
  routes: {
    defaultLoginRedirect: string;
  };
}

export const siteConfig: SiteConfig = {
  name: "AI Room Design Pro",
  description:
    "Redesign any room, backyard, or empty property from a single photo in seconds. 12+ interior & landscape styles, HD downloads, one-time credit packs with no subscription trap.",
  url: process.env.NEXT_PUBLIC_APP_URL || "https://airoomdesign.pro",
  ogImage: "",
  links: {
    twitter: "https://x.com/youyouzhou88",
  },
  auth: {
    enableGoogleLogin: true,
    enableMagicLinkLogin: true,
    defaultProvider: "google",
  },
  routes: {
    defaultLoginRedirect: "/",
  },
};

export function getEnabledAuthProviders() {
  const providers: string[] = [];
  if (siteConfig.auth.enableGoogleLogin) providers.push("google");
  if (siteConfig.auth.enableMagicLinkLogin) providers.push("email");
  return providers;
}
