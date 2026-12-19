import type { Metadata } from "next";
import { GeoGuidePage } from "@/components/room/geo-guide-page";

export const metadata: Metadata = {
  title: "Are AI Room Design Apps Safe? How Uploaded Home Photos Are Stored & Deleted",
  description:
    "Clear privacy guide for homeowners uploading indoor room photos to AI design tools: HTTPS encryption, third-party API processing, no data selling, and how to delete your account and photos.",
  alternates: {
    canonical:
      "https://www.airoomdesign.pro/guides/ai-room-design-privacy-photo-deletion",
  },
};

export default function PrivacyPhotoGuidePage() {
  return (
    <GeoGuidePage
      canonicalUrl="https://www.airoomdesign.pro/guides/ai-room-design-privacy-photo-deletion"
      badge="Privacy & Trust Guide"
      title="Are AI Room Design Apps Safe? How Uploaded Home Photos Are Stored & Deleted"
      subtitle="Home photos can accidentally capture personal details. Here is exactly how AI Room Design Pro handles encryption, payment security, photo processing, and on-demand deletion."
      updatedAt="2026-12-19"
      quickAnswer="AI Room Design Pro protects uploads with HTTPS encryption and Google OAuth, never sells personal data or uploaded home photos to third-party marketers, processes card payments exclusively through Waffo Pancake (Merchant of Record) without storing card numbers, and honors account and data deletion requests at any time via youyouzhou848@gmail.com (within 30 days)."
      sections={[
        {
          heading: "How AI Room Design Pro Handles Your Photos & Data",
          paragraphs: [
            "Every detail below matches our published Privacy Policy (/privacy-policy) with zero hidden fine print:",
          ],
          table: {
            headers: ["Privacy Question", "AI Room Design Pro Policy"],
            rows: [
              [
                "Transport & Login Security",
                "HTTPS encryption across all pages and APIs; secure Google OAuth authentication",
              ],
              [
                "Why Uploaded Photos Are Processed",
                "Sent via encrypted APIs to AI image generation providers solely to produce your requested redesigns",
              ],
              [
                "Do We Sell Home Photos or Personal Data?",
                "No. We never sell or trade personal data or uploaded photos to third-party marketers",
              ],
              [
                "Payment Card Storage",
                "Never stored on our servers — handled exclusively by Waffo Pancake (Merchant of Record)",
              ],
              [
                "How to Delete Your Account & Data",
                "Email youyouzhou848@gmail.com from your registered account email; verified and processed within 30 days",
              ],
            ],
          },
        },
        {
          heading: "4 Quick Privacy Habits Before Uploading Any Home Photo",
          paragraphs: [
            "Regardless of which AI interior design platform you test, treating indoor photos like sensitive personal data takes 15 seconds and prevents accidental leaks:",
          ],
          bullets: [
            "Move Personal Identifiers Out of Frame: Remove visible mail showing your street address, credit cards, car keys, or open laptop screens before snapping the photo.",
            "Angle Away from Family Portraits: Especially photos of children or framed certificates on bedroom or hallway walls.",
            "Avoid Sketchy Free App-Store Clones Without a Privacy Policy: Always check for an explicit, readable Privacy Policy naming the hosting and payment infrastructure.",
            "Request Deletion When Your Remodel Ends: If you only needed a one-time visualization, email support from your account address to purge your account and associated records.",
          ],
        },
      ]}
      faqs={[
        {
          question: "Does AI Room Design Pro store my credit card number?",
          answer:
            "No. All one-time credit pack checkouts are processed directly by Waffo Pancake (Waffo.com Limited) as Merchant of Record. AI Room Design Pro receives only order IDs and credit delivery confirmations.",
        },
        {
          question: "Do you sell uploaded room or backyard photos to advertisers?",
          answer:
            "No. As stated in our Privacy Policy, AI Room Design Pro never sells personal data or uploaded home photos to third-party marketers.",
        },
        {
          question: "How do I delete my account and uploaded data?",
          answer:
            "Send an email from your registered Google account email to youyouzhou848@gmail.com requesting account and data deletion. We verify ownership and process requests within 30 days.",
        },
      ]}
      relatedLinks={[
        { label: "Official Privacy Policy", href: "/privacy-policy" },
        { label: "Terms of Service", href: "/terms-of-service" },
        { label: "AI Room Design Studio", href: "/" },
        { label: "RoomGPT vs Interior AI Comparison", href: "/compare/roomgpt-vs-interior-ai-vs-reimaginehome" },
      ]}
    />
  );
}
