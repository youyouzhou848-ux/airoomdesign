import { roomOffer, ROOM_PACKS, STARTER_OFFER } from "@/config/room-billing";
import type { Metadata } from "next";
import { DesignLandingPage } from "@/components/room/design-landing-page";

export const metadata: Metadata = {
  title: "AI Virtual Staging — Furnish Empty Rooms Online for Real Estate",
  description:
    "Virtually stage empty living rooms, bedrooms, and condos in seconds. Photorealistic furniture scaling, MLS-ready HD exports, and pay-as-you-go credits.",
  alternates: { canonical: "https://www.airoomdesign.pro/ai-virtual-staging" },
};

export default function AiVirtualStagingPage() {
  return (
    <DesignLandingPage
      mode="staging"
      pageUrl="https://www.airoomdesign.pro/ai-virtual-staging"
      breadcrumbLabel="AI Virtual Staging"
      badge="Real Estate AI Virtual Staging · Pay Per Pack, Not $29/Photo"
      h1="AI Virtual Staging for Empty Listings in Seconds"
      lead="Upload photos of empty rooms and furnish them with buyer-ready Modern, Scandinavian, or Luxury Contemporary decor at a fraction of traditional $35/photo staging fees."
      directAnswer={`Furnish photos of empty properties for real estate listings. With the Pro Studio Pack, each render costs about ${roomOffer(ROOM_PACKS["pro-pack"]).perRender} when you use the whole pack.`}
      useCases={[
        {
          title: "Real Estate Agents & Brokers",
          desc: "Stage five rooms for MLS, Zillow and social media using one render per photo.",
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
          a: `The Starter Pack costs ${STARTER_OFFER.summary}, about ${STARTER_OFFER.perRender} per photo when you use the whole pack.`,
        },
        {
          q: "Are MLS and commercial listing rights included?",
          a: "Yes. Every paid credit pack includes full commercial rights for MLS, Zillow, Airbnb, and brokerage marketing.",
        },
      ]}
    />
  );
}
