import { roomOffer, ROOM_PACKS, STARTER_OFFER, ROOM_PACK_DAYS } from "@/config/room-billing";
import type { Metadata } from "next";
import { DesignLandingPage } from "@/components/room/design-landing-page";

export const metadata: Metadata = {
  title: "Airbnb Room Makeover AI — Upgrade Short-Term Rental Interiors Before Buying Furniture",
  description:
    "Upload photos of your Airbnb, VRBO, or short-term rental to preview high-converting Boutique Hotel, Coastal, or Japandi makeovers in seconds. One-time packs valid 365 days.",
  alternates: { canonical: "https://www.airoomdesign.pro/airbnb-room-makeover-ai" },
};

export default function AirbnbRoomMakeoverPage() {
  return (
    <DesignLandingPage
      mode="room"
      pageUrl="https://www.airoomdesign.pro/airbnb-room-makeover-ai"
      breadcrumbLabel="Airbnb Room Makeover AI"
      badge="For Airbnb & VRBO Hosts · Boost Click-Through & Nightly Rates"
      h1="Airbnb Room Makeover AI — Preview High-Converting Interiors"
      lead="Test paint colors, accent walls, lighting, and furniture concepts on your actual rental rooms before spending thousands on decor. Keep your exact room layout while visualizing boutique-hotel upgrades."
      directAnswer={`Airbnb and VRBO hosts use AI Room Design Pro to plan bedroom, living room, patio, and kitchen upgrades from smartphone photos. One-time packs start at ${STARTER_OFFER.summary} (about ${STARTER_OFFER.perRender} per render) and stay valid for ${ROOM_PACK_DAYS} days with no monthly subscription.`}
      useCases={[
        {
          title: "Plan Profitable Room Upgrades",
          desc: "Compare Modern Coastal, Japandi, Mid-Century Modern, and Cozy Cabin looks on your real room geometry before ordering furniture or hiring painters.",
        },
        {
          title: "Pitch Investors & Co-Hosts Visually",
          desc: "Generate photorealistic before-and-after renovation mockups for property owners, contractors, or STR co-hosting proposals in under 30 seconds.",
        },
        {
          title: "Indoor + Outdoor Curb Appeal",
          desc: "Switch between Interior, Patio, Deck, and Backyard modes using the exact same credit balance to upgrade both bedrooms and outdoor lounging spaces.",
        },
      ]}
      faqs={[
        {
          q: "Can I redesign bedrooms, kitchens, and outdoor patios with one pack?",
          a: `Yes. One credit balance works across all interior rooms, kitchens, bathrooms, backyards, patios, and exterior paint visualizers for ${ROOM_PACK_DAYS} days.`,
        },
        {
          q: "How many room concepts can I test with the Starter Pack?",
          a: `The Starter Pack (${STARTER_OFFER.price} one-time) includes ${roomOffer(ROOM_PACKS["starter-pack"]).renders} high-resolution renders — enough to test 4–5 design styles across every room of a typical Airbnb listing.`,
        },
      ]}
    />
  );
}
