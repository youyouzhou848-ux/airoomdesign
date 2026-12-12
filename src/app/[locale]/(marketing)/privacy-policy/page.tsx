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
    title: "Privacy Policy",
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
        <p>
          Last updated: {new Date().getFullYear()}
        </p>

        <h2>1. Introduction</h2>
        <p>
          Welcome to NanoVideo. We respect your privacy and are committed to protecting
          your personal data. This policy explains what we collect, how we use it, who we
          share it with, and the rights you have over your data.
        </p>

        <h2>2. Data We Collect</h2>
        <p>
          We collect information you provide directly to us when you create an account,
          generate videos, or contact support:
        </p>
        <ul>
          <li><strong>Account data:</strong> your email address and basic profile information.</li>
          <li><strong>User content:</strong> the prompts and reference images you submit, and the videos generated from them.</li>
          <li><strong>Billing data:</strong> order, credit and transaction records. Full payment details (card numbers) are processed by our payment provider and are not stored on our servers.</li>
          <li><strong>Technical data:</strong> server logs, session cookies and basic device/browser information needed to operate the service and prevent abuse.</li>
        </ul>

        <h2>3. How We Use Your Data</h2>
        <p>
          We use your data to provide and improve our services, including generating AI
          videos, maintaining your account and credit history, processing orders,
          preventing abuse, screening content for policy compliance, and responding to
          support requests.
        </p>

        <h2>4. Third-Party Sharing and Disclosure</h2>
        <p>
          We do not sell your personal data. We share it only with the following
          categories of third-party providers, to the extent needed to operate the
          service:
        </p>
        <ul>
          <li>
            <strong>Payment processing:</strong> our merchant-of-record payment provider
            (Waffo Pancake) processes orders and payments and receives the billing
            information you enter at checkout (for example your email and payment
            details). We receive only order and credit records needed to deliver your
            purchases.
          </li>
          <li>
            <strong>Cloud hosting and storage:</strong> our website, application servers
            and database are hosted by infrastructure providers (such as Vercel, Inc. and
            our managed database provider) to run the platform and store your account
            and content data.
          </li>
          <li>
            <strong>AI model providers:</strong> to generate videos, the prompts and
            reference images you submit are transmitted to third-party AI model
            providers (such as OpenAI, Google, ByteDance and Alibaba) whose models power
            the generation features.
          </li>
          <li>
            <strong>Email delivery:</strong> transactional emails (such as account
            verification) are sent through an email delivery provider (Resend).
          </li>
          <li>
            <strong>Analytics:</strong> if enabled, privacy-respecting product analytics
            may collect aggregated usage statistics to help us improve the service.
          </li>
          <li>
            <strong>Legal requirements:</strong> we may disclose data where required by
            law, regulation, or valid legal process, or to protect the rights, property
            and safety of our users and the public.
          </li>
        </ul>
        <p>
          These providers process data on our behalf or as independent controllers under
          their own privacy policies. We encourage you to review the applicable
          provider&apos;s policy for details of its processing.
        </p>

        <h2>5. Data Retention</h2>
        <p>
          We retain account and transaction records for as long as your account is
          active or as needed to provide the service, comply with legal obligations,
          resolve disputes, and enforce our agreements. Generated videos and prompts are
          retained in your history and may be deleted when you remove them or close your
          account, subject to backup cycles.
        </p>

        <h2>6. Your Data Rights</h2>
        <p>You have the following rights over your personal data:</p>
        <ul>
          <li><strong>Access:</strong> request a copy of the personal data we hold about you.</li>
          <li><strong>Correction:</strong> request correction of inaccurate or incomplete information.</li>
          <li><strong>Deletion:</strong> request deletion of your personal data, subject to legal retention requirements.</li>
          <li><strong>Account closure:</strong> request closure of your account and deletion of data associated with it.</li>
          <li><strong>Objection and restriction:</strong> object to or request restriction of certain processing.</li>
        </ul>
        <p>
          To exercise any of these rights, email us at support@nanovideo.ai from the
          email address registered to your account. We will verify your identity and
          respond within 30 days. You may also delete generated content directly from
          your account dashboard at any time.
        </p>

        <h2>7. International Transfers</h2>
        <p>
          Our service providers operate globally, so your data may be processed in
          countries other than your own. Where required, we rely on appropriate
          safeguards for such transfers.
        </p>

        <h2>8. Data Security</h2>
        <p>
          We implement appropriate technical and organizational security measures to
          protect your personal information, including encrypted transport (HTTPS),
          access controls, and hashed credentials.
        </p>

        <h2>9. Children&apos;s Privacy</h2>
        <p>
          The service is not directed to children. You must be at least 18 years of age
          to use the video generation features, and we do not knowingly collect personal
          data from minors. If you believe a minor has provided us personal data, please
          contact us and we will delete it.
        </p>

        <h2>10. Changes to This Policy</h2>
        <p>
          We may update this policy from time to time. Material changes will be notified
          on this page with an updated &quot;Last updated&quot; date.
        </p>

        <h2>11. Contact Us</h2>
        <p>
          If you have questions about this policy or want to exercise your data rights,
          please contact us at support@nanovideo.ai.
        </p>
      </div>
    </div>
  );
}
