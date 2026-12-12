import type { Locale } from "@/config/i18n-config";
import { buildAlternates } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const alternates = buildAlternates("/acceptable-use-policy", locale);

  return {
    title: "Acceptable Use Policy | AI Room Design Pro",
    alternates: {
      canonical: alternates.canonical,
      languages: alternates.languages,
    },
  };
}

export default function AcceptableUsePolicyPage() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <h1 className="text-3xl font-bold mb-8">Acceptable Use Policy</h1>
      <div className="prose dark:prose-invert">
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Last updated: December 12, 2026
        </p>

        <h2>1. Overview &amp; Scope</h2>
        <p>
          This Acceptable Use Policy (&quot;AUP&quot;) governs your use of AI Room Design Pro (
          <a href="https://www.airoomdesign.pro" className="text-blue-600 dark:text-blue-400 hover:underline">
            https://www.airoomdesign.pro
          </a>
          ), including our AI interior redesign, backyard &amp; landscape design, real estate virtual staging, and
          exterior architecture visualization tools. You must be at least 18 years of age to use our image generation
          features.
        </p>

        <h2>2. Strictly Prohibited Content (Six Categories)</h2>
        <p>You may not upload photos or enter prompts intended to generate any of the following:</p>
        <ul>
          <li>
            <strong>2.1 Sexually Explicit or Adult Content (NSFW):</strong> Nudity, pornography, sexually suggestive
            imagery, or erotic content of any kind.
          </li>
          <li>
            <strong>2.2 Violence &amp; Self-Harm:</strong> Graphic violence, gore, weapons promotion, dangerous
            instructions, or self-harm imagery.
          </li>
          <li>
            <strong>2.3 Hate Speech &amp; Harassment:</strong> Symbols, text, or imagery promoting hatred, violence,
            discrimination, or harassment against any individual or protected group.
          </li>
          <li>
            <strong>2.4 Child Safety &amp; CSAM:</strong> Zero tolerance for any content that depicts, sexualizes,
            exploits, or endangers minors in any manner.
          </li>
          <li>
            <strong>2.5 Deepfakes, Deception &amp; Impersonation:</strong> Non-consensual depictions of real
            individuals, deepfakes, forged legal/property documents, or fraudulent impersonation.
          </li>
          <li>
            <strong>2.6 Intellectual Property &amp; Privacy Infringement:</strong> Uploading or generating content that
            infringes third-party copyrights, trademarks, or individual privacy rights.
          </li>
        </ul>

        <h2>3. Content Moderation &amp; Enforcement Mechanisms</h2>
        <ul>
          <li>
            <strong>Platform Moderation:</strong> All generation requests are subject to automated prompt and safety
            filtering enforced both by our platform and by our upstream AI model providers (Nano Banana 2 / Gemini
            Image, GPT Image, and Flux Kontext Pro).
          </li>
          <li>
            <strong>Violation Enforcement:</strong> Requests violating this AUP are blocked immediately. Repeat or
            severe violations (especially CSAM, NSFW, or fraud) result in immediate account suspension or permanent
            termination without refund, and may be reported to relevant authorities or our payment processor.
          </li>
          <li>
            <strong>User Content Reporting:</strong> If you encounter any inappropriate output or suspect misuse of
            AI Room Design Pro, please report it immediately by emailing{" "}
            <a href="mailto:youyouzhou848@gmail.com" className="text-blue-600 dark:text-blue-400 hover:underline">
              youyouzhou848@gmail.com
            </a>{" "}
            with relevant details. We review all safety reports promptly and take action within 24–48 hours.
          </li>
        </ul>

        <h2>4. Contact</h2>
        <p>
          For safety reports or compliance inquiries, email{" "}
          <a href="mailto:youyouzhou848@gmail.com" className="text-blue-600 dark:text-blue-400 hover:underline">
            youyouzhou848@gmail.com
          </a>
          .
        </p>
      </div>
    </div>
  );
}
