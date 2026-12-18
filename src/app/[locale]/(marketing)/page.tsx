import { STARTER_OFFER, PACK_SUMMARY, ROOM_PACK_DAYS } from "@/config/room-billing";
import type { Metadata } from "next";
import { DesignLandingPage } from "@/components/room/design-landing-page";

export const metadata: Metadata = {
  title: "AI Room Design — Redesign Any Room & Backyard from a Photo",
  description:
    "Upload a room or yard photo and generate photorealistic AI interior & landscape redesigns in seconds. 12+ styles, structure-preserving mode, and one-time credit packs valid for 365 days.",
  alternates: { canonical: "https://www.airoomdesign.pro/" },
};

export default function HomePage() {
  return (
    <DesignLandingPage
      mode="room"
      pageUrl="https://www.airoomdesign.pro/"
      previewSubject="AI Room Design"
      badge="AI Interior & Landscape Studio · One-Time Credits, No Subscription Trap"
      h1="AI Room Design from Any Photo"
      lead="Upload a snapshot of your living room, bedroom, kitchen, or backyard. Preview 12+ architectural styles with structure-preserving mode designed to retain your walls, windows, and camera perspective."
      directAnswer={`Turn indoor or outdoor photos into realistic design previews. One-time packs start at ${STARTER_OFFER.summary}. Paid renders include commercial and real estate listing rights.`}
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
          desc: `Start at ${STARTER_OFFER.summary}. Purchased credits are valid for ${ROOM_PACK_DAYS} days.`,
        },
      ]}
      faqs={[
        {
          q: "Does AI Room Design Pro preserve my existing walls, windows, and doors?",
          a: "Yes — Structure-Preserving (Strict) and Balanced modes are designed to retain your room's walls, window placement, and camera perspective while upgrading furniture, flooring, paint, and lighting. AI outputs can vary slightly on complex angles.",
        },
        {
          q: "Do I need a monthly subscription?",
          a: `No. Choose a one-time pack. ${PACK_SUMMARY} Purchased credits are valid for ${ROOM_PACK_DAYS} days.`,
        },
        {
          q: "Can I also redesign my backyard or front yard?",
          a: "Yes! Switch the top studio tab to Yard & Garden (or visit /ai-landscape-design) to upload any backyard, patio, or front yard photo.",
        },
      ]}
    />
  );
}
