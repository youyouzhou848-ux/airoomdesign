import { roomOffer, ROOM_PACKS, STARTER_OFFER, ROOM_PACK_DAYS } from "@/config/room-billing";
import type { Metadata } from "next";
import { DesignLandingPage } from "@/components/room/design-landing-page";

const PRO_PER_RENDER = roomOffer(ROOM_PACKS["pro-pack"]).perRender;

export const metadata: Metadata = {
  title: `Virtual Staging for Real Estate Agents — MLS-Ready AI Staging from ${PRO_PER_RENDER}/Photo`,
  description:
    "Stage vacant listings in seconds for MLS, Zillow, and Realtor.com. Keep exact walls and windows intact with Strict Structure Lock. Pay once for 365-day credits — no monthly subscription.",
  alternates: { canonical: "https://www.airoomdesign.pro/virtual-staging-for-realtors" },
};

export default function VirtualStagingForRealtorsPage() {
  const proPerRender = PRO_PER_RENDER;
  return (
    <DesignLandingPage
      mode="staging"
      pageUrl="https://www.airoomdesign.pro/virtual-staging-for-realtors"
      breadcrumbLabel="Virtual Staging for Realtors"
      badge="Built for Real Estate Agents & Brokerages · Full MLS Commercial Rights"
      h1="Virtual Staging for Real Estate Agents — Without $35/Photo Fees"
      lead="Turn empty living rooms, bedrooms, and open-concept condos into buyer-ready listings in under 30 seconds. Strict Structure Lock keeps every wall, window, and doorway true to the property."
      directAnswer={`Real estate agents use AI Room Design Pro to virtually stage vacant listings for MLS, Zillow, and social media at roughly ${proPerRender} per render with the Pro Studio Pack (or ${STARTER_OFFER.summary} for the Starter Pack). Credits stay valid for ${ROOM_PACK_DAYS} days with full commercial & MLS rights included.`}
      useCases={[
        {
          title: "Replace $30–$100/Photo Manual Staging",
          desc: `Stage an entire 5-room vacant listing in minutes instead of waiting 24–48 hours for manual editors. Starter Pack gives you ${roomOffer(ROOM_PACKS["starter-pack"]).renders} renders for ${STARTER_OFFER.price} one-time.`,
        },
        {
          title: "MLS-Honest Structure Lock",
          desc: "Strict Structure Lock preserves floor plans, baseboards, windows, and ceiling fixtures so buyers see accurate room proportions without AI architectural distortion.",
        },
        {
          title: "Zero Monthly Brokerage Lock-In",
          desc: `Buy credits when you have active listings and keep unused renders for ${ROOM_PACK_DAYS} days — no recurring $49/month seat fees during slow seasons.`,
        },
      ]}
      faqs={[
        {
          q: "Can I legally publish these virtually staged photos on MLS, Zillow, and Realtor.com?",
          a: "Yes. Every paid credit pack includes full commercial and MLS listing rights. Following standard MLS guidelines, include a brief 'Virtually Staged' disclosure alongside the original empty-room photo.",
        },
        {
          q: "How does AI Room Design Pro compare to BoxBrownie or Apply Design?",
          a: `Traditional manual virtual staging typically costs $24–$35 per single photo with a 24-hour turnaround. AI Room Design Pro renders in seconds at roughly ${STARTER_OFFER.perRender} to ${proPerRender} per image with one-time 365-day credit packs.`,
        },
        {
          q: "What if a render does not look right?",
          a: "Failed generations are automatically refunded to your credit balance, and because each render costs pennies, you can test multiple styles (Modern, Scandinavian, Luxury Contemporary) per room.",
        },
      ]}
    />
  );
}
