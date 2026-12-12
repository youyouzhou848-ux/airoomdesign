import { useTranslations } from "next-intl";
import type { Locale } from "@/config/i18n-config";
import { buildAlternates } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const alternates = buildAlternates("/terms-of-service", locale);

  return {
    title: "Terms of Service",
    alternates: {
      canonical: alternates.canonical,
      languages: alternates.languages,
    },
  };
}

export default function TermsOfServicePage() {
    const t = useTranslations("Terms");

    return (
        <div className="container mx-auto px-4 py-12 max-w-4xl">
            <h1 className="text-3xl font-bold mb-8">Terms of Service</h1>
            <div className="prose dark:prose-invert">
                <p className="text-sm text-gray-600 dark:text-gray-400">
                    Last updated: {new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
                </p>

                <section>
                    <h2>1. Acceptance of Terms</h2>
                    <p>
                        By accessing and using NanoVideo, you accept and agree to be bound by the terms and provision of this agreement.
                        If you do not agree to these terms, please do not use our service.
                    </p>
                    <p>
                        <strong>Eligibility and Age Requirement:</strong> The video generation features of NanoVideo are
                        intended for adults only. You must be at least 18 years of age to use the generation features.
                        By using these features, you represent and warrant that you meet this age requirement.
                    </p>
                </section>

                <section>
                    <h2>2. Acceptable Use Policy</h2>
                    <p>
                        Your use of NanoVideo is subject to our{" "}
                        <a href="/acceptable-use-policy" className="text-blue-600 dark:text-blue-400 hover:underline">
                            Acceptable Use Policy
                        </a>, which prohibits certain types of content including but not limited to:
                    </p>
                    <ul>
                        <li>NSFW, sexually explicit, or adult content</li>
                        <li>Violent, graphic, or harmful content</li>
                        <li>Hate speech, discrimination, or harassment</li>
                        <li>Any content that sexualizes, exploits, or depicts minors in a sexual or suggestive manner (CSAM)</li>
                        <li>Misinformation, fraud, or deceptive content, including deepfakes and impersonation</li>
                        <li>Content that violates privacy or intellectual property rights</li>
                        <li>Content that promotes illegal activities</li>
                    </ul>
                    <p>
                        <strong>Important:</strong> We strictly enforce these policies. Violations may result in immediate
                        account suspension or termination without refund.
                    </p>
                </section>

                <section>
                    <h2>3. Content Prohibitions</h2>
                    <p>
                        <strong>You must not use NanoVideo to generate:</strong>
                    </p>
                    <ul>
                        <li>
                            <strong>NSFW or Adult Content:</strong> Any form of nudity, pornography, sexually explicit material,
                            or erotic content is strictly prohibited. This includes deepfake pornography and sexualized
                            depictions of real people.
                        </li>
                        <li>
                            <strong>Payment-Provider Prohibited Content:</strong> Content that violates our payment
                            provider&apos;s acceptable use policies or payment processing guidelines. As a compliant
                            merchant, we adhere to our payment provider&apos;s content safety requirements.
                        </li>
                        <li>
                            <strong>Other Prohibited Content:</strong> See our{" "}
                            <a href="/acceptable-use-policy" className="text-blue-600 dark:text-blue-400 hover:underline">
                                Acceptable Use Policy
                            </a>{" "}
                            for a complete list of prohibited content types.
                        </li>
                    </ul>
                </section>

                <section>
                    <h2>4. Content Moderation</h2>
                    <p>
                        NanoVideo employs automated content moderation systems to screen all video generation requests.
                        This helps ensure compliance with our policies and legal requirements.
                    </p>
                    <p>
                        <strong>By using our service, you acknowledge and agree that:</strong>
                    </p>
                    <ul>
                        <li>All video generation requests are subject to automated content moderation</li>
                        <li>Requests flagged as potentially violating our policies may be blocked or reviewed</li>
                        <li>We reserve the right to reject any request without prior notice or explanation</li>
                        <li>We may report violations to law enforcement or payment processors when required</li>
                        <li>We are not liable for any losses resulting from content moderation decisions</li>
                    </ul>
                </section>

                <section>
                    <h2>5. Use License</h2>
                    <p>
                        Permission is granted to temporarily download one copy of the materials (information or software)
                        on NanoVideo&apos;s website for personal, non-commercial transitory viewing only.
                        This is the grant of a license, not a transfer of title, and under this license you may not:
                    </p>
                    <ul>
                        <li>modify or copy the materials</li>
                        <li>use the materials for any commercial purpose or for any public display</li>
                        <li>attempt to reverse engineer any software contained on the website</li>
                        <li>remove any copyright or other proprietary notations from the materials</li>
                    </ul>
                </section>

                <section>
                    <h2>6. Disclaimer</h2>
                    <p>
                        The materials on NanoVideo&apos;s website are provided &quot;as is&quot;. NanoVideo makes no warranties,
                        expressed or implied, and hereby disclaims and negates all other warranties including, without limitation,
                        implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement
                        of intellectual property or other violation of rights.
                    </p>
                    <p>
                        <strong>AI-Generated Content Disclaimer:</strong> NanoVideo uses artificial intelligence to generate videos.
                        AI-generated content may contain errors, inaccuracies, or unintended elements. You are responsible for
                        reviewing all generated content before use or distribution. We are not liable for any damages arising
                        from the use of AI-generated content.
                    </p>
                </section>

                <section>
                    <h2>7. Limitations</h2>
                    <p>
                        In no event shall NanoVideo or its suppliers be liable for any damages (including, without limitation,
                        damages for loss of data or profit, or due to business interruption) arising out of the use or inability
                        to use the materials on NanoVideo&apos;s website, even if NanoVideo or an authorized representative
                        has been notified orally or in writing of the possibility of such damage.
                    </p>
                </section>

                <section>
                    <h2>8. Credits, Billing, Expiry and Refunds</h2>
                    <p>
                        <strong>Credits:</strong> NanoVideo operates on a credit basis. Credits from monthly and yearly
                        subscriptions are granted per billing cycle and expire at the end of each cycle. Credits from
                        one-time credit packs are valid for <strong>365 days</strong> from the date of purchase.
                    </p>
                    <p>
                        <strong>Billing:</strong> Subscription plans renew automatically each billing cycle until cancelled.
                        You may cancel at any time; cancellation takes effect at the end of the current billing cycle and
                        you keep access to your plan features until then. Plan changes take effect as described on our
                        pricing page.
                    </p>
                    <p>
                        <strong>Refunds:</strong> We offer refunds for unused credits within 14 days of purchase. To
                        request a refund, contact <a href="mailto:support@nanovideo.ai">support@nanovideo.ai</a> with your
                        account email and order details. Refunds are processed to the original payment method; amounts
                        already consumed are non-refundable. Refunds are not provided for account termination due to
                        violation of these Terms or our Acceptable Use Policy.
                    </p>

                    <h2>9. Account Suspension and Termination</h2>
                    <p>
                        We reserve the right to suspend or terminate your account at any time, with or without cause,
                        with or without notice, effective immediately. Grounds for termination include, but are not limited to:
                    </p>
                    <ul>
                        <li>Violation of these Terms of Service</li>
                        <li>Violation of our Acceptable Use Policy</li>
                        <li>Attempts to gain unauthorized access to our systems</li>
                        <li>Abuse of our services or resources</li>
                        <li>Chargebacks, fraud, or payment disputes</li>
                    </ul>
                    <p>
                        Upon termination, your right to use the service will immediately cease. All provisions of the Terms
                        which by their nature should survive termination shall survive, including ownership provisions,
                        warranty disclaimers, indemnity, and limitations of liability.
                    </p>
                </section>

                <section>
                    <h2>10. Governing Law</h2>
                    <p>
                        These terms and any policies related thereto shall be governed by and construed in accordance with
                        the laws of the jurisdiction in which NanoVideo is established, without regard to its conflict
                        of law provisions.
                    </p>
                </section>

                <section>
                    <h2>11. Changes to Terms</h2>
                    <p>
                        NanoVideo reserves the right to revise these terms at any time. We will notify users of any
                        material changes via email or prominent notice on our website. Continued use of the service after
                        such changes constitutes acceptance of the new terms.
                    </p>
                </section>

                <section>
                    <h2>12. Contact Information</h2>
                    <p>
                        Questions about these Terms of Service should be sent to us at:
                    </p>
                    <p>
                        <strong>Email:</strong>{" "}
                        <a href="mailto:support@nanovideo.ai" className="text-blue-600 dark:text-blue-400 hover:underline">
                            support@nanovideo.ai
                        </a>
                        <br />
                        <strong>Website:</strong>{" "}
                        <a href="https://nanovideo.ai" className="text-blue-600 dark:text-blue-400 hover:underline">
                            https://nanovideo.ai
                        </a>
                    </p>
                </section>
            </div>
        </div>
    );
}
