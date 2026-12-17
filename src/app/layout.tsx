import "@/styles/globals.css";

import { siteConfig } from "@/config/site";

export const metadata = {
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "AI room design",
    "AI interior design",
    "AI landscape design",
    "AI backyard design",
    "AI virtual staging",
    "room redesign from photo",
    "AI exterior design",
  ],
  authors: [
    {
      name: "AI Room Design Pro",
    },
  ],
  creator: "AI Room Design Pro",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    title: siteConfig.name,
    description: siteConfig.description,
    siteName: siteConfig.name,
  },
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
  metadataBase: new URL(siteConfig.url),
  other: {
    "websitelaunches-verification": "d92fee3ff22dbc613fc7cda7009da6bd",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
