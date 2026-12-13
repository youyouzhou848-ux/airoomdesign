import { STARTER_OFFER } from "@/config/room-billing";
import type { Metadata } from "next";
import { getCurrentUser } from "@/lib/auth";
import { RoomPricingClient } from "@/components/room/room-pricing-client";

export const metadata: Metadata = {
  title: "Pricing & One-Time Credit Packs | AI Room Design Pro",
  description:
    `One-time packs for room redesign, landscaping and virtual staging. Start at ${STARTER_OFFER.summary}. No subscription.`,
  alternates: { canonical: "https://www.airoomdesign.pro/pricing" },
};

export default async function PricingPage() {
  const user = await getCurrentUser();
  return <RoomPricingClient isLoggedIn={!!user} />;
}
