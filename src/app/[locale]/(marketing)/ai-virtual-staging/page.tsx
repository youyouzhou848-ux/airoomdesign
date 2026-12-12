import type { Metadata } from "next";
import { DesignLandingPage } from "@/components/room/design-landing-page";

export const metadata: Metadata = {
  title: "AI Virtual Staging — Furnish Empty Rooms Online for Real Estate",
  description:
    "Virtually stage empty living rooms, bedrooms, and condos in seconds. Photorealistic furniture scaling, MLS-ready HD exports, and pay-as-you-go credits.",
  alternates: { canonical: "https://airoomdesign.pro/ai-virtual-staging" },
};

export default function AiVirtualStagingPage() {
  return (
    <DesignLandingPage
      mode="staging"
      badge="Real Estate AI Virtual Staging · Pay Per Pack, Not $29/Photo"
      h1="AI Virtual Staging for Empty Listings in Seconds"
      lead="Upload photos of empty rooms and furnish them with buyer-ready Modern, Scandinavian, or Luxury Contemporary decor at a fraction of traditional $35/photo staging fees."
      directAnswer="AI Virtual Staging on airoomdesign.pro furnishes empty real estate photos in under 10 seconds while keeping original hardwood floors, walls, baseboards, and windows untouched. Agents pay as little as $0.13 per render with one-time credit packs."
      useCases={[
        {
          title: "Real Estate Agents & Brokers",
          desc: "Stage an entire 5-room listing in under 2 minutes for MLS, Zillow, and social media ads without waiting 48 hours for editors.",
        },
        {
          title: "Property Managers & Flippers",
          desc: "Help tenants and buyers visualize furniture scale in vacant apartments and newly renovated homes.",
        },
        {
          title: "True-to-Structure Realism",
          desc: "Strict Structure Lock prevents hallucinated windows or moved walls so your listing stays honest and compliant.",
        },
      ]}
      faqs={[
        {
          q: "How much does AI virtual staging cost compared to traditional staging?",
          a: "Traditional virtual staging costs $25–$40 per photo. With our Starter Pack ($14.90 one-time for 280 credits, valid for 365 days), you can stage dozens of rooms for a fraction of the cost.",
        },
        {
          q: "Are MLS and commercial listing rights included?",
          a: "Yes. Every paid credit pack includes full commercial rights for MLS, Zillow, Airbnb, and brokerage marketing.",
        },
      ]}
    />
  );
}
