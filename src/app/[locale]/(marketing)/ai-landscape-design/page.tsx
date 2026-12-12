import type { Metadata } from "next";
import { DesignLandingPage } from "@/components/room/design-landing-page";

export const metadata: Metadata = {
  title: "AI Landscape Design — Free Backyard & Front Yard Generator from Photo",
  description:
    "Upload a photo of your backyard, front yard, or patio and generate photorealistic AI landscape designs in seconds. Modern Patio, Tropical Resort, English Garden & Xeriscape styles.",
  alternates: { canonical: "https://airoomdesign.pro/ai-landscape-design" },
};

export default function AiLandscapeDesignPage() {
  return (
    <DesignLandingPage
      mode="landscape"
      badge="AI Landscape & Yard Generator · Backyard, Front Yard & Patio"
      h1="AI Landscape Design from Your Yard Photo"
      lead="Upload a quick photo of your backyard, front lawn, or empty patio. Instantly visualize modern pavers, cedar pergolas, lush gardens, or low-water xeriscapes before hiring a landscaper."
      directAnswer="AI Room Design Pro's AI Landscape Design tool turns a single smartphone photo of your backyard, front yard, or patio into a photorealistic landscape plan in seconds—preserving your house facade, fences, and terrain slope while adding pavers, pergolas, fire pits, and climate-friendly plants."
      useCases={[
        {
          title: "Backyard & Patio Makeovers",
          desc: "Preview cedar pergolas, sunken fire pits, outdoor kitchens, and large-format pavers on your exact backyard footprint.",
        },
        {
          title: "Front Yard Curb Appeal",
          desc: "Visualize walkways, ornamental borders, evening pathway lighting, and drought-tolerant xeriscape conversions before digging.",
        },
        {
          title: "Landscapers & Contractors",
          desc: "Show homeowners 3 visual concepts during the first site visit to close landscaping quotes faster—using one-time credit packs starting at $14.90 (280 credits, valid for 365 days).",
        },
      ]}
      faqs={[
        {
          q: "Will the AI landscape generator keep my house and fence lines?",
          a: "Yes. Our architectural preservation prompt locks your house exterior, roofline, fence boundaries, and ground slope while transforming lawn, hardscaping, and plants.",
        },
        {
          q: "Which garden styles are included?",
          a: "Modern Outdoor Patio, Tropical Resort Yard, English Cottage Garden, Low-Water Xeriscape Desert, Japandi Zen Garden, and Modern Farmhouse.",
        },
        {
          q: "Can I use generated yard renders for client proposals?",
          a: "Yes. All paid credit packs include full commercial usage rights with zero watermarks.",
        },
      ]}
    />
  );
}
