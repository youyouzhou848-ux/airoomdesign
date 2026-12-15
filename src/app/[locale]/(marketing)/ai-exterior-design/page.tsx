import type { Metadata } from "next";
import { DesignLandingPage } from "@/components/room/design-landing-page";

export const metadata: Metadata = {
  title: "AI Exterior Design — Redesign House Facade, Siding & Curb Appeal",
  description:
    "Upload a photo of your house exterior and preview new siding colors, modern farmhouse makeovers, lighting, and roof upgrades instantly with AI.",
  alternates: { canonical: "https://www.airoomdesign.pro/ai-exterior-design" },
};

export default function AiExteriorDesignPage() {
  return (
    <DesignLandingPage
      mode="exterior"
      pageUrl="https://www.airoomdesign.pro/ai-exterior-design"
      breadcrumbLabel="AI Exterior Design"
      badge="AI House Exterior & Curb Appeal Generator"
      h1="AI Exterior Design for Instant Curb Appeal"
      lead="Upload a front elevation photo of your home. Preview Modern Farmhouse, Luxury Contemporary, Coastal, or Mid-Century siding, trim, and exterior lighting before painting."
      directAnswer="AI Exterior Design lets homeowners test exterior paint palettes, board-and-batten siding, black window trim, and architectural lighting directly on a photo of their actual house in seconds."
      useCases={[
        {
          title: "Exterior Paint & Siding Previews",
          desc: "Compare white, charcoal, sage, and cedar accents on your real home facade before committing to a $10,000 paint job.",
        },
        {
          title: "Porch & Entryway Upgrades",
          desc: "Visualize new front doors, warm sconce lighting, stone veneer columns, and clean modern house numbers.",
        },
        {
          title: "Combine with AI Landscape Design",
          desc: "Upgrade your facade here, then switch to AI Landscape Design to plan matching front-yard walkways and greenery.",
        },
      ]}
      faqs={[
        {
          q: "Does it keep my roof pitch and window positions?",
          a: "Yes. Select Strict or Balanced Structure Lock to keep your roofline, windows, and driveway in place while updating finishes and colors.",
        },
      ]}
    />
  );
}
