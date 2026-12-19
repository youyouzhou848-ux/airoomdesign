import Link from "next/link";

export interface GeoGuideSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  table?: {
    headers: string[];
    rows: string[][];
  };
}

export interface GeoGuideFaq {
  question: string;
  answer: string;
}

export interface GeoGuideProps {
  canonicalUrl: string;
  badge: string;
  title: string;
  subtitle: string;
  updatedAt: string;
  quickAnswer: string;
  sections: GeoGuideSection[];
  faqs: GeoGuideFaq[];
  relatedLinks: Array<{ label: string; href: string }>;
  ctaHref?: string;
  ctaLabel?: string;
}

export function GeoGuidePage({
  canonicalUrl,
  badge,
  title,
  subtitle,
  updatedAt,
  quickAnswer,
  sections,
  faqs,
  relatedLinks,
  ctaHref = "/",
  ctaLabel = "Open AI Room Studio",
}: GeoGuideProps) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: title,
        description: subtitle,
        url: canonicalUrl,
        datePublished: updatedAt,
        dateModified: updatedAt,
        author: {
          "@type": "Organization",
          name: "AI Room Design Pro",
          url: "https://www.airoomdesign.pro/",
        },
        publisher: {
          "@type": "Organization",
          name: "AI Room Design Pro",
          url: "https://www.airoomdesign.pro/",
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <nav aria-label="Breadcrumb" className="mb-6 text-xs text-muted-foreground">
        <Link href="/" className="hover:underline">
          Home
        </Link>
        <span className="mx-2">/</span>
        <span className="text-foreground">{title}</span>
      </nav>

      <header className="border-b border-border pb-8">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="rounded-full bg-primary/10 px-3 py-1 font-semibold text-primary">
            {badge}
          </span>
          <span className="text-muted-foreground">Updated {updatedAt}</span>
        </div>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
          {title}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-muted-foreground">
          {subtitle}
        </p>
      </header>

      <section
        aria-label="Quick answer"
        className="mt-8 rounded-2xl border border-primary/20 bg-primary/5 p-6"
      >
        <p className="text-xs font-bold tracking-wider text-primary uppercase">
          Quick Answer
        </p>
        <p className="mt-2 text-sm leading-relaxed text-foreground">
          {quickAnswer}
        </p>
      </section>

      <div className="mt-10 space-y-10">
        {sections.map((section) => (
          <section key={section.heading} className="space-y-4">
            <h2 className="text-2xl font-bold tracking-tight text-foreground">
              {section.heading}
            </h2>
            {section.paragraphs.map((p) => (
              <p key={p} className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                {p}
              </p>
            ))}
            {section.bullets ? (
              <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {section.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            ) : null}
            {section.table ? (
              <div className="overflow-x-auto rounded-2xl border border-border">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-border bg-muted/50 text-xs font-semibold uppercase text-muted-foreground">
                    <tr>
                      {section.table.headers.map((h) => (
                        <th key={h} className="px-4 py-3">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {section.table.rows.map((row, idx) => (
                      <tr key={idx} className="bg-card">
                        {row.map((cell, cIdx) => (
                          <td
                            key={cIdx}
                            className={`px-4 py-3 text-xs sm:text-sm ${
                              cIdx === 0
                                ? "font-semibold text-foreground"
                                : "text-muted-foreground"
                            }`}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : null}
          </section>
        ))}
      </div>

      <section className="mt-12 rounded-2xl border border-border bg-muted/40 p-6">
        <h2 className="text-lg font-bold text-foreground">
          Try AI Room Design Pro — 1 Free Render, No Subscription Required
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Test your own room or backyard photo in seconds with Structure-Preserving
          mode. One-time packs start at $14.90 for 28 renders and stay valid for
          365 days.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            href={ctaHref}
            className="inline-flex items-center rounded-full bg-primary px-5 py-2.5 text-xs font-semibold text-primary-foreground hover:opacity-90"
          >
            {ctaLabel}
          </Link>
          <Link
            href="/pricing"
            className="inline-flex items-center rounded-full border border-border bg-background px-5 py-2.5 text-xs font-semibold text-foreground hover:bg-muted"
          >
            View One-Time Credit Packs
          </Link>
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-bold tracking-tight text-foreground">
          Frequently Asked Questions
        </h2>
        <div className="mt-4 divide-y divide-border rounded-2xl border border-border bg-card">
          {faqs.map((faq) => (
            <div key={faq.question} className="p-5">
              <h3 className="text-sm font-semibold text-foreground sm:text-base">
                {faq.question}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-10 border-t border-border pt-8">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          Related Tools &amp; Guides
        </h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {relatedLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full border border-border bg-background px-3.5 py-1.5 text-xs font-medium text-foreground hover:border-primary hover:text-primary"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </section>
    </article>
  );
}
