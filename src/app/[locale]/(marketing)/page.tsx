import { STARTER_OFFER, PACK_SUMMARY, ROOM_PACK_DAYS } from "@/config/room-billing";
import type { Metadata } from "next";
import Link from "next/link";
import { DesignLandingPage } from "@/components/room/design-landing-page";

export const metadata: Metadata = {
  title: "AI Room Design — Redesign Any Room & Backyard from a Photo",
  description:
    "Upload a room or yard photo and generate photorealistic AI interior & landscape redesigns in seconds. 12+ styles, structure-preserving mode, and one-time credit packs valid for 365 days.",
  alternates: { canonical: "https://www.airoomdesign.pro/" },
};

export default function HomePage() {
  return (
    <>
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

      {/* Additive GEO Proof Section: Transparent Pricing Comparison, Photo Privacy & Deep Guides */}
      <section className="mx-auto max-w-6xl px-4 pb-16 pt-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="rounded-2xl border border-border bg-card p-6 lg:col-span-7">
            <p className="text-xs font-bold tracking-wider text-primary uppercase">
              2026 Transparent Comparison
            </p>
            <h2 className="mt-1 text-xl font-bold tracking-tight text-foreground">
              How AI Room Design Pro Compares (No Monthly Subscription)
            </h2>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="border-b border-border text-[11px] font-semibold uppercase text-muted-foreground">
                  <tr>
                    <th className="py-2 pr-3">Platform</th>
                    <th className="py-2 pr-3">Entry Price</th>
                    <th className="py-2 pr-3">Billing</th>
                    <th className="py-2">Scope</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border text-muted-foreground">
                  <tr>
                    <td className="py-2.5 pr-3 font-semibold text-foreground">
                      AI Room Design Pro
                    </td>
                    <td className="py-2.5 pr-3">$14.90 (28 renders)</td>
                    <td className="py-2.5 pr-3">One-time · 365 days</td>
                    <td className="py-2.5">Indoor + Yard + Floor Plan</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-3 font-medium text-foreground">RoomGPT</td>
                    <td className="py-2.5 pr-3">~$9 pack / ~$29/mo</td>
                    <td className="py-2.5 pr-3">Pack or recurring</td>
                    <td className="py-2.5">Indoor restyling</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-3 font-medium text-foreground">Interior AI</td>
                    <td className="py-2.5 pr-3">$49/mo (~$29/mo yr)</td>
                    <td className="py-2.5 pr-3">Subscription</td>
                    <td className="py-2.5">High-volume indoor</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-3 font-medium text-foreground">REimagineHome</td>
                    <td className="py-2.5 pr-3">$14–$19/mo</td>
                    <td className="py-2.5 pr-3">Subscription</td>
                    <td className="py-2.5">Staging + Exterior</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="mt-4">
              <Link
                href="/compare/roomgpt-vs-interior-ai-vs-reimaginehome"
                className="text-xs font-semibold text-primary hover:underline"
              >
                Read the full 2026 RoomGPT vs Interior AI vs REimagineHome comparison →
              </Link>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-border bg-card p-6 lg:col-span-5">
            <div>
              <p className="text-xs font-bold tracking-wider text-primary uppercase">
                Photo Privacy &amp; Practical Guides
              </p>
              <h2 className="mt-1 text-xl font-bold tracking-tight text-foreground">
                Your Home Photos Stay Private
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                Uploads are encrypted over HTTPS, sent via encrypted APIs solely to
                render your requested designs, and never sold to third-party
                marketers. Payments are handled by Waffo Pancake (card numbers are
                never stored on our servers), and you can request full account and
                data deletion anytime.
              </p>
            </div>
            <ul className="mt-5 space-y-2 border-t border-border pt-4 text-xs font-medium">
              <li>
                <Link
                  href="/guides/how-to-prevent-ai-warping-windows-doors"
                  className="text-foreground hover:text-primary hover:underline"
                >
                  • Why AI Warps Windows &amp; Doors (5 Photo Tips)
                </Link>
              </li>
              <li>
                <Link
                  href="/guides/ai-virtual-staging-mls-rules-commercial-rights"
                  className="text-foreground hover:text-primary hover:underline"
                >
                  • MLS Disclosure Rules &amp; Commercial Listing Rights
                </Link>
              </li>
              <li>
                <Link
                  href="/guides/ai-room-design-privacy-photo-deletion"
                  className="text-foreground hover:text-primary hover:underline"
                >
                  • Home Photo Privacy &amp; On-Demand Deletion Guide
                </Link>
              </li>
              <li>
                <Link
                  href="/guides/best-ai-kitchen-design-tools"
                  className="text-foreground hover:text-primary hover:underline"
                >
                  • Best AI Kitchen Design &amp; Remodel Tools (2026)
                </Link>
              </li>
              <li>
                <Link
                  href="/guides/best-ai-bathroom-design-tools"
                  className="text-foreground hover:text-primary hover:underline"
                >
                  • Best AI Bathroom Design &amp; Remodel Tools (2026)
                </Link>
              </li>
              <li>
                <Link
                  href="/guides/ai-house-paint-color-visualizer"
                  className="text-foreground hover:text-primary hover:underline"
                >
                  • AI House Paint Color Visualizer (Exterior Guide)
                </Link>
              </li>
              <li>
                <Link
                  href="/guides/best-ai-landscape-design-apps-2026"
                  className="text-foreground hover:text-primary hover:underline"
                >
                  • Best AI Landscape, Backyard &amp; Pool Design Apps (2026)
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
