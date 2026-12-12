import type { Metadata } from "next";
import { getCurrentUser } from "@/lib/auth";
import { RoomPricingClient } from "@/components/room/room-pricing-client";

export const metadata: Metadata = {
  title: "Pricing & One-Time Credit Packs | AI Room Design Pro",
  description:
    "Pay-as-you-go one-time credit packs for AI Room Design, AI Landscape Design, and Virtual Staging. Starting at $14.90 with no recurring subscription.",
  alternates: { canonical: "https://www.airoomdesign.pro/pricing" },
};

export default async function PricingPage() {
  const user = await getCurrentUser();
  return <RoomPricingClient isLoggedIn={!!user} />;
}
