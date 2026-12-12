import type { Locale } from "@/config/i18n-config";
import { buildAlternates } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const alternates = buildAlternates("/privacy-policy", locale);

  return {
    title: "Privacy Policy | AI Room Design Pro",
    alternates: {
      canonical: alternates.canonical,
      languages: alternates.languages,
    },
  };
}

export default function PrivacyPolicyPage() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <h1 className="text-3xl font-bold mb-8">Privacy Policy</h1>
      <div className="prose dark:prose-invert">
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Last updated: December 12, 2026
        </p>

        <h2>1. Introduction</h2>
        <p>
          Welcome to AI Room Design Pro (
          <a href="https://www.airoomdesign.pro" className="text-blue-600 dark:text-blue-400 hover:underline">
            https://www.airoomdesign.pro
          </a>
          ). We respect your privacy and are committed to protecting your personal data. This Privacy Policy explains
          what data we collect when you use our AI interior redesign, landscape design, virtual staging, and exterior
          visualization tools, how we use it, who we share it with, and your rights.
        </p>

        <h2>2. Data We Collect</h2>
        <ul>
          <li><strong>Account data:</strong> your email address, name, and avatar provided when signing in with Google.</li>
          <li><strong>Uploaded photos &amp; prompts:</strong> room, house exterior, or yard photos you upload and the style prompts you select to generate redesigned architectural images.</li>
          <li><strong>Billing data:</strong> one-time credit pack order IDs, credit balances, and transaction history. Full payment card details are processed directly by our Merchant of Record and are never stored on our servers.</li>
          <li><strong>Technical data:</strong> standard server logs, session cookies, and anonymized performance metrics needed to operate and secure the Service.</li>
        </ul>

        <h2>3. How We Use Your Data</h2>
        <p>
          We use your data strictly to generate AI room and landscape redesign images, manage your account and
          non-expiring credit balance, fulfill one-time credit pack orders, prevent abuse, and respond to customer
          support requests.
        </p>

        <h2>4. Third-Party Sharing and Disclosure</h2>
        <p>
          We do not sell your personal data. We share data only with essential infrastructure and service providers:
        </p>
        <ul>
          <li>
            <strong>Payment processing:</strong> Waffo Pancake (Waffo.com Limited) acts as our Merchant of Record and
            processes checkout payments, taxes, and refunds. We receive only order and credit delivery records.
          </li>
          <li>
            <strong>Cloud hosting and database:</strong> Vercel, Inc. and our managed PostgreSQL provider (Neon) host
            the application and store account and credit records.
          </li>
          <li>
            <strong>AI image generation providers:</strong> uploaded room/yard photos and design prompts are sent via
            encrypted APIs to third-party AI image generation models solely to produce your requested redesigns.
          </li>
          <li>
            <strong>Legal compliance:</strong> we may disclose information when required by applicable law or valid
            legal process.
          </li>
        </ul>

        <h2>5. Data Retention</h2>
        <p>
          We retain account and billing records while your account is active or as required by tax and accounting laws.
          You may request deletion of your account and associated data at any time.
        </p>

        <h2>6. Your Data Rights</h2>
        <p>You have the right to request access, correction, deletion, or closure of your account data.</p>
        <p>
          To exercise any of these rights, email{" "}
          <a href="mailto:youyouzhou848@gmail.com" className="text-blue-600 dark:text-blue-400 hover:underline">
            youyouzhou848@gmail.com
          </a>{" "}
          from your registered account email. We will verify your request and respond within 30 days.
        </p>

        <h2>7. Data Security &amp; Children&apos;s Privacy</h2>
        <p>
          We use HTTPS encryption, secure OAuth authentication, and strict access controls. AI Room Design Pro is not
          directed to individuals under 18, and we do not knowingly collect data from minors.
        </p>

        <h2>8. Contact Us</h2>
        <p>
          If you have any questions about this Privacy Policy or your personal data, please contact us at{" "}
          <a href="mailto:youyouzhou848@gmail.com" className="text-blue-600 dark:text-blue-400 hover:underline">
            youyouzhou848@gmail.com
          </a>
          .
        </p>
      </div>
    </div>
  );
}
