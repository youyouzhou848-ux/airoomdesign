import { RENDER_COST, TRIAL_TERMS, PACK_SUMMARY } from "@/config/room-billing";
import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { ChevronDown, ChevronRight } from "lucide-react";
import { LocaleLink } from "@/i18n/navigation";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "FAQ — AI Room Design Pro",
  description:
    "Frequently asked questions about AI Room Design Pro — interior redesign, backyard landscape design, virtual staging, one-time credit packs ($14.90 / $39.90 / $99.90), 365-day credit validity, and 14-day refunds.",
  alternates: {
    canonical: "https://www.airoomdesign.pro/faq",
  },
};

const FAQ_CATEGORIES = [
  {
    title: "About AI Room Design Pro",
    items: [
      {
        q: "What is AI Room Design Pro?",
        a: "AI Room Design Pro (airoomdesign.pro) is an independent AI interior design, backyard & landscape visualization, real estate virtual staging, and exterior makeover platform. Upload a photo of any room or yard and generate photorealistic redesigns in 12+ architectural styles.",
      },
      {
        q: "Which AI models power the image generation?",
        a: "We integrate third-party AI image generation models including Nano Banana 2 (Gemini Image), GPT Image, and Flux Kontext Pro via encrypted APIs. AI Room Design Pro is an independent platform and is not affiliated with Google, OpenAI, or Black Forest Labs.",
      },
      {
        q: "Will AI Room Design Pro preserve my existing walls, windows, and doors?",
        a: "Yes. You can choose Strict or Balanced preservation modes so the AI keeps your camera angle, walls, windows, doors, and floor plan intact while restyling furniture, finishes, plants, and lighting.",
      },
      {
        q: "What spaces can I redesign?",
        a: "You can redesign indoor rooms (living rooms, bedrooms, kitchens, bathrooms, home offices), outdoor yards (backyards, front yards, patios, gardens), empty rooms (virtual staging for real estate), and house exteriors.",
      },
    ],
  },
  {
    title: "Pricing, Credits & Billing",
    items: [
      {
        q: "Do I need a monthly subscription?",
        a: "No. AI Room Design Pro sells one-time credit packs only—there are no recurring subscriptions and no auto-renewal charges.",
      },
      {
        q: "What credit packs are available?",
        a: `${RENDER_COST}. ${PACK_SUMMARY}`,
      },
      {
        q: "Can I try a design before buying a pack?",
        a: TRIAL_TERMS,
      },
      {
        q: "How long are purchased credits valid?",
        a: "All credits purchased from one-time credit packs are valid for 365 days from the date of purchase.",
      },
      {
        q: "Who processes payments?",
        a: "All checkouts, taxes/VAT, and receipts are securely processed by our Merchant of Record, Waffo Pancake (Waffo.com Limited).",
      },
    ],
  },
  {
    title: "Refunds & Commercial Rights",
    items: [
      {
        q: "What is your refund policy?",
        a: "We offer a 14-day refund for unused credits from the date of purchase. Credits already spent on image renders are non-refundable. Email youyouzhou848@gmail.com with your account email and order ID; eligible refunds are processed to your original payment method within 3–5 business days.",
      },
      {
        q: "Can I use generated renders for real estate listings or client presentations?",
        a: "Yes. Every paid credit pack includes commercial usage rights so real estate agents, interior designers, landscapers, and Airbnb hosts can use generated renders in listings, pitches, and marketing materials.",
      },
      {
        q: "How do I report inappropriate content or request data deletion?",
        a: "Email youyouzhou848@gmail.com with your request. Safety reports are reviewed within 24–48 hours, and personal data access or deletion requests are fulfilled within 30 days.",
      },
    ],
  },
];

export default async function FAQPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_CATEGORIES.flatMap((cat) =>
      cat.items.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.a,
        },
      }))
    ),
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <section className="border-b border-border/60 py-14 md:py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl space-y-4 text-center">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center justify-center gap-1.5 text-xs text-muted-foreground"
            >
              <LocaleLink href="/" className="hover:text-foreground">
                Home
              </LocaleLink>
              <ChevronRight className="h-3.5 w-3.5" />
              <span className="font-medium text-foreground">FAQ</span>
            </nav>
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
              Frequently Asked Questions
            </h1>
            <p className="text-base text-muted-foreground md:text-lg">
              Everything you need to know about AI Room Design Pro, one-time credit packs, 365-day credit validity, and commercial rights.
            </p>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-14">
        <div className="mx-auto max-w-3xl space-y-12">
          {FAQ_CATEGORIES.map((category) => (
            <div key={category.title}>
              <h2 className="mb-5 text-2xl font-bold">{category.title}</h2>
              <div className="space-y-3">
                {category.items.map((item) => (
                  <details
                    key={item.q}
                    className="group rounded-2xl border border-border/70 bg-card transition-colors hover:border-emerald-500/40"
                  >
                    <summary className="flex cursor-pointer list-none items-center justify-between px-5 py-4">
                      <span className="pr-4 text-sm font-medium sm:text-base">{item.q}</span>
                      <ChevronDown className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" />
                    </summary>
                    <div className="border-t border-border/60 px-5 pb-5 pt-4 text-sm leading-relaxed text-muted-foreground">
                      {item.a}
                    </div>
                  </details>
                ))}
              </div>
            </div>
          ))}

          <div className="rounded-3xl border border-emerald-500/30 bg-emerald-500/10 p-8 text-center">
            <h3 className="mb-2 text-xl font-bold">Still have questions?</h3>
            <p className="mx-auto mb-5 max-w-md text-sm text-muted-foreground">
              Contact our support team directly and we will respond within 1–2 business days.
            </p>
            <a
              href="mailto:youyouzhou848@gmail.com"
              className="inline-flex items-center rounded-xl bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white transition-all hover:bg-emerald-500"
            >
              Email Support (youyouzhou848@gmail.com)
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
