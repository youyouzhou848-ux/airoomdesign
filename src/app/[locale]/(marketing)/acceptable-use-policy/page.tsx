import { type Locale } from "@/config/i18n-config";
import { buildAlternates } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const alternates = buildAlternates("/acceptable-use-policy", locale);

  return {
    title: "Acceptable Use Policy",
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
          Last updated: {new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
        </p>

        <section>
          <h2>1. Overview</h2>
          <p>
            This Acceptable Use Policy ("AUP") outlines the rules and guidelines for using NanoVideo,
            an AI-powered video generation platform. By using our service, you agree to comply with this policy.
            Violations may result in account suspension or termination.
          </p>
          <p>
            The video generation features of NanoVideo are intended for adults only.
            You must be at least 18 years of age to use the generation features.
          </p>
        </section>

        <section>
          <h2>2. Prohibited Content</h2>
          <p>You must not use NanoVideo to generate content that:</p>

          <h3>2.1 Sexually Explicit Content (NSFW)</h3>
          <ul>
            <li>Contains nudity, pornography, or sexually explicit material</li>
            <li>Depicts sexual acts or sexual violence</li>
            <li>Generates erotic or fetishistic content</li>
            <li>Creates deepfake pornography or sexualized images/videos of real people</li>
          </ul>

          <h3>2.2 Violence and Harm</h3>
          <ul>
            <li>Depicts graphic violence, gore, or bloodshed</li>
            <li>Shows real-world atrocities, torture, or abuse</li>
            <li>Encourages self-harm or suicide</li>
            <li>Promotes dangerous activities or illegal acts</li>
          </ul>

          <h3>2.3 Hate Speech and Discrimination</h3>
          <ul>
            <li>Contains hate speech or discriminatory language</li>
            <li>Promotes racism, sexism, homophobia, or other forms of discrimination</li>
            <li>Attacks or disparages based on race, religion, disability, age, nationality, veteran status,
              sexual orientation, gender or gender identity</li>
          </ul>

          <h3>2.4 Harassment and Bullying</h3>
          <ul>
            <li>Targets individuals for harassment or bullying</li>
            <li>Creates content intended to mock, shame, or attack specific people</li>
            <li>Facilitates doxxing or privacy violations</li>
          </ul>

          <h3>2.5 Misinformation and Fraud</h3>
          <ul>
            <li>Creates deepfakes intended to deceive or defraud</li>
            <li>Generates fake news, misinformation, or propaganda</li>
            <li>Impersonates individuals or organizations for fraudulent purposes</li>
            <li>Creates deceptive political content</li>
          </ul>

          <h3>2.6 Privacy and Rights Violations</h3>
          <ul>
            <li>Uses real people's likeness without consent</li>
            <li>Violates privacy rights or publicity rights</li>
            <li>Infringes on intellectual property rights</li>
            <li>Contains confidential or private information</li>
          </ul>

          <h3>2.7 Illegal Activities</h3>
          <ul>
            <li>Promotes or facilitates illegal activities</li>
            <li>Creates content related to illegal drugs, weapons, or regulated goods</li>
            <li>Assists in cybercrime or fraud</li>
          </ul>

          <h3>2.8 Child Safety (CSAM) and Minors</h3>
          <ul>
            <li>
              Generates any content that sexualizes, depicts nudity of, or exploits minors
              (child sexual abuse material, "CSAM") — this prohibition is absolute, with no
              exceptions for artistic, educational, or fictional context
            </li>
            <li>Depicts minors in sexual, suggestive, or violent contexts</li>
            <li>
              Attempts to circumvent these protections by mislabeling prompts or ages
            </li>
          </ul>
          <p>
            Suspected CSAM is treated with the highest severity: the request is blocked,
            the account is terminated, and, where required by law, the incident is
            reported to the relevant authorities and child-safety organizations.
          </p>
        </section>

        <section>
          <h2>3. Content Moderation</h2>
          <p>
            NanoVideo uses automated content moderation systems to screen all video
            generation requests and prevent the creation of prohibited content.
          </p>
          <p>
            <strong>Important:</strong> We reserve the right to:
          </p>
          <ul>
            <li>Block or reject any video generation request without prior notice</li>
            <li>Review and moderate user-generated content</li>
            <li>Report violations to law enforcement when required by law</li>
            <li>Cooperate with payment processors and regulatory authorities</li>
          </ul>
        </section>

        <section>
          <h2>4. User Responsibilities</h2>
          <p>As a user of NanoVideo, you agree to:</p>
          <ul>
            <li>Use the service only for lawful purposes</li>
            <li>Comply with all applicable laws and regulations</li>
            <li>Confirm that you are at least 18 years of age before using the generation features</li>
            <li>Respect the rights and dignity of others</li>
            <li>Provide accurate information when creating your account</li>
            <li>Secure your account and prevent unauthorized access</li>
            <li>Take responsibility for content you create using our service</li>
          </ul>
        </section>

        <section>
          <h2>5. Enforcement and Consequences</h2>
          <p>
            Violations of this Acceptable Use Policy may result in:
          </p>
          <ul>
            <li><strong>Warning:</strong> First-time violations may receive a warning</li>
            <li><strong>Content Removal:</strong> Prohibited content will be deleted</li>
            <li><strong>Account Suspension:</strong> Temporary suspension of service access</li>
            <li><strong>Account Termination:</strong> Permanent account closure for severe or repeated violations</li>
            <li><strong>Legal Action:</strong> We may cooperate with law enforcement for illegal activities</li>
          </ul>
          <p>
            We reserve the right to take action we deem appropriate to protect our platform, users, and the public.
          </p>
        </section>

        <section>
          <h2>6. Reporting Violations (Content Report)</h2>
          <p>
            If you believe someone is using NanoVideo to violate this policy, send a
            <strong> Content Report </strong>to:
            <a href="mailto:support@nanovideo.ai">support@nanovideo.ai</a>
          </p>
          <p>Please include where possible:</p>
          <ul>
            <li>The link to the content or generation in question</li>
            <li>A screenshot or copy of the content</li>
            <li>The account name or order information involved</li>
            <li>A short description of the policy section you believe was violated</li>
          </ul>
          <p>How we handle reports:</p>
          <ul>
            <li>
              <strong>Initial triage:</strong> every report is acknowledged and triaged; suspected
              policy-violating content may be screened through our automated content moderation system.
            </li>
            <li>
              <strong>Human review:</strong> flagged content is reviewed by a human moderator before any
              enforcement decision on borderline cases.
            </li>
            <li>
              <strong>Actions:</strong> where a violation is confirmed we may remove the content, restrict
              the feature used, suspend the account, or permanently terminate the account for severe or
              repeated violations.
            </li>
            <li>
              <strong>Records:</strong> we retain moderation and enforcement records as required for
              compliance with payment partner and regulatory obligations.
            </li>
          </ul>
          <p>
            We review all reports and take appropriate action. Abuse of the reporting system is itself a
            violation of this policy.
          </p>
        </section>

        <section>
          <h2>7. Policy Updates</h2>
          <p>
            We may update this Acceptable Use Policy from time to time. Significant changes will be announced
            via email or prominent notice on our platform. Continued use of the service after changes constitutes
            acceptance of the updated policy.
          </p>
        </section>

        <section>
          <h2>8. Contact Us</h2>
          <p>
            For questions about this policy or to report violations, contact us at:
          </p>
          <p>
            <strong>Email:</strong> <a href="mailto:support@nanovideo.ai">support@nanovideo.ai</a><br />
            <strong>Website:</strong> <a href="https://nanovideo.ai">https://nanovideo.ai</a>
          </p>
        </section>
      </div>
    </div>
  );
}
