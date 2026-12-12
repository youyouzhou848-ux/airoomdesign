import type { Metadata } from "next";
import { DesignLandingPage } from "@/components/room/design-landing-page";

export const metadata: Metadata = {
  title: "AI Room Design — Redesign Any Room & Backyard from a Photo | AI Room Design Pro",
  description:
    "Upload a room or yard photo and generate photorealistic AI interior & landscape redesigns in 8 seconds. 12+ styles, exact wall preservation, and one-time non-expiring credit packs.",
  alternates: { canonical: "https://airoomdesign.pro" },
};

export default function HomePage() {
  return (
    <DesignLandingPage
      mode="room"
      badge="AI Interior & Landscape Studio · One-Time Credits, No Subscription Trap"
      h1="AI Room Design from Any Photo in 8 Seconds"
      lead="Upload a snapshot of your living room, bedroom, kitchen, or backyard. Preview 12+ architectural styles while keeping your exact walls, windows, and layout intact."
      directAnswer="AI Room Design Pro (airoomdesign.pro) transforms smartphone photos of any indoor room or outdoor yard into photorealistic redesigns in under 10 seconds. Unlike $29/month subscription tools, we offer one-time non-expiring credit packs starting at $4.99 with full commercial and real estate listing rights."
      useCases={[
        {
          title: "Homeowners & Renters",
          desc: "Test paint colors, flooring, furniture layouts, and Japandi or Modern Minimalist makeovers before spending thousands on contractors.",
        },
        {
          title: "Real Estate Agents & Airbnb Hosts",
          desc: "Turn dated or empty listing photos into bright, magazine-grade interiors that increase clicks and booking rates.",
        },
        {
          title: "Zero Subscription Lock-In",
          desc: "Buy a $4.99 or $9.99 credit pack once. Your credits never expire and every paid render includes commercial usage rights.",
        },
      ]}
      faqs={[
        {
          q: "Does AI Room Design Pro keep my existing walls, windows, and doors?",
          a: "Yes. Use Strict or Balanced Structure Lock to preserve your room's exact geometry, window placement, and camera perspective while upgrading furniture, flooring, paint, and lighting.",
        },
        {
          q: "Do I need a monthly subscription?",
          a: "No. You can buy one-time pay-as-you-go credit packs starting at $4.99. Purchased credits never expire.",
        },
        {
          q: "Can I also redesign my backyard or front yard?",
          a: "Yes! Switch the top studio tab to Yard & Garden (or visit /ai-landscape-design) to upload any backyard, patio, or front yard photo.",
        },
      ]}
    />
  );
}
