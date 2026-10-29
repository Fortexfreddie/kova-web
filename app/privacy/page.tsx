import type { Metadata } from "next";

import { LegalLayout } from "@/components/LegalLayout";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Kova Digital Market Limited collects, uses, shares and retains personal data across the Kova app and kovadml.com.",
  alternates: { canonical: "/privacy/" },
};

const toc = [
  { id: "overview", label: "Overview" },
  { id: "collect", label: "What we collect" },
  { id: "use", label: "How we use it" },
  { id: "verification", label: "NIN verification" },
  { id: "sharing", label: "When we share" },
  { id: "retention", label: "Retention" },
  { id: "rights", label: "Your rights" },
  { id: "contact", label: "Contact" },
];

export default function PrivacyPage() {
  return (
    <LegalLayout
      title="Privacy policy"
      summary="What Kova collects, why we need it, who sees it and how long we keep it. Written for students, agents and vendors using Kova."
      updated="October 2026"
      toc={toc}
    >
      <section id="overview">
        <h2>1. Overview</h2>
        <p>
          Kova Digital Market Limited (&ldquo;Kova&rdquo;, &ldquo;we&rdquo;,
          &ldquo;us&rdquo;) operates the Kova mobile app and this website. This
          policy explains how we handle personal data when you create an
          account, browse listings, chat with a merchant, schedule an
          inspection, make a payment or contact support.
        </p>
        <p>
          We collect what we need to run a trusted marketplace: enough to
          identify you, connect you with the right people, keep payments on
          record and prevent fraud. We do not sell personal data.
        </p>
        <aside className="legal__callout">
          <strong>Who can use Kova?</strong>
          <p>
            You must be at least 18 years old and legally able to enter into a
            binding agreement to create an account.
          </p>
        </aside>
      </section>

      <section id="collect">
        <h2>2. What we collect</h2>
        <h3>Information you give us</h3>
        <ul>
          <li>Full name, phone number, email address and account credentials.</li>
          <li>Your selected location — city, state or region.</li>
          <li>
            Social sign-in details where you use Google, Facebook or Apple,
            such as your name, email address, profile image and provider ID.
          </li>
          <li>
            Optional profile details, profile photo and any information you put
            into a listing, announcement or message.
          </li>
          <li>
            Where verification applies: your National Identification Number
            (NIN), the legal name attached to it, and identity documents you
            submit.
          </li>
        </ul>

        <h3>Information collected automatically</h3>
        <ul>
          <li>
            Device and connection data such as language settings, IP address,
            time zone, device type and model, operating system, internet
            service provider and hardware identifiers.
          </li>
          <li>
            Usage data — the features you use, how often you use them and how
            long you spend in the app.
          </li>
          <li>
            Approximate or user-selected location. We do not collect precise GPS
            location unless you explicitly grant permission for a feature that
            needs it.
          </li>
          <li>Cookies and similar technologies on kovadml.com.</li>
        </ul>

        <h3>Transaction information</h3>
        <p>
          Payments are processed by our payment provider, Paystack. We do not
          store full card numbers. We may receive transaction data such as the
          date, time, amount, payment method and status, and we keep a receipt
          and reference in your transaction history.
        </p>
      </section>

      <section id="use">
        <h2>3. How we use your data</h2>
        <ul>
          <li>To create and secure your account and verify your identity.</li>
          <li>
            To show relevant listings and products, and to connect you with
            agents and vendors.
          </li>
          <li>To enable in-app chat, inspection scheduling and support.</li>
          <li>To process payments and maintain receipts and transaction records.</li>
          <li>
            To prevent fraud, investigate reports, enforce our terms and keep
            the marketplace safe.
          </li>
          <li>To improve the app and understand how features are used.</li>
          <li>To meet legal, tax and regulatory obligations.</li>
        </ul>
        <p>
          We rely on your consent, the performance of our agreement with you,
          our legitimate interests in operating a safe marketplace, and legal
          obligations, as applicable under Nigerian data protection law.
        </p>
      </section>

      <section id="verification">
        <h2>4. NIN verification and document review</h2>
        <p>
          On eligible merchant plans, Kova may verify your identity using your
          National Identification Number issued by the National Identity
          Management Commission (NIMC). Verification may cover your NIN, the
          legal name on it, whether it matches your account details, date of
          birth, address, gender and phone number, and other information NIMC
          or an authorised verification provider returns.
        </p>
        <p>
          We use this to confirm identity, support trust and badge eligibility,
          prevent fraud and comply with the law. We may share your NIN and
          related information with NIMC or authorised verification providers,
          who may process data outside Nigeria under appropriate safeguards.
        </p>
        <p>
          When you upload an identification document, automated tools provided
          by Dikript and other service providers may review image quality,
          consistency and signs of manipulation. You can ask for a manual review
          if a document is flagged or rejected.
        </p>
        <aside className="legal__callout">
          <strong>Public information warning.</strong>
          <p>
            Listings, announcements and profile details can be seen by other
            users. Think carefully before making your phone number, address,
            photos or financial details public.
          </p>
        </aside>
      </section>

      <section id="sharing">
        <h2>5. When we share data</h2>
        <p>We share personal data only where it is needed to run Kova:</p>
        <ul>
          <li>
            With the agent, vendor or user you choose to contact or transact
            with, as part of that interaction.
          </li>
          <li>
            With NIMC and authorised identity-verification providers for NIN
            checks.
          </li>
          <li>
            With Paystack and other payment providers to process payments and
            maintain receipts.
          </li>
          <li>
            With service providers who host, secure, analyse or support the
            platform, under contractual safeguards.
          </li>
          <li>
            With law enforcement, regulators or courts where required by law, or
            to protect users and the platform.
          </li>
          <li>
            As part of a merger, acquisition or transfer of the business, subject
            to this policy.
          </li>
        </ul>
        <p>We do not sell your personal data.</p>
      </section>

      <section id="retention">
        <h2>6. How long we keep it</h2>
        <p>
          We keep personal data for as long as your account is active and for
          as long afterwards as we reasonably need it to meet legal obligations,
          resolve disputes, prevent fraud and enforce our agreements. Specific
          examples:
        </p>
        <ul>
          <li>
            Hashed email address and phone number may be kept after account
            deletion for fraud prevention.
          </li>
          <li>
            NIN verification records and identification documents are kept in
            line with Nigerian regulatory requirements and only as long as
            needed for verification or legal compliance.
          </li>
          <li>Transaction records are kept for the period required by Nigerian law.</li>
          <li>
            Information about blocked accounts is kept for security and fraud
            prevention.
          </li>
        </ul>
      </section>

      <section id="rights">
        <h2>7. Your rights</h2>
        <p>
          Subject to applicable law, you can ask to access, review, correct or
          delete your personal data, object to or restrict certain processing,
          and request a copy of the data we hold about you. You can update much
          of your information in the app&apos;s settings.
        </p>
        <p>
          You can also object to automated decisions that affect your account,
          such as automated identity checks or fraud screening, and ask for a
          review. If you are unhappy with our response, you may complain to a
          competent data protection authority.
        </p>
        <p>
          To exercise any of these rights, email{" "}
          <a href={`mailto:${site.email}`}>{site.email}</a>. We may need to
          confirm your identity before acting. Some data may be retained where
          the law requires it, and we will explain if that applies.
        </p>
      </section>

      <section id="contact">
        <h2>8. Contact</h2>
        <p>
          Questions about this policy or your data? Email{" "}
          <a href={`mailto:${site.email}`}>{site.email}</a> or write to Kova
          Digital Market Limited, Asaba, Delta State, Nigeria.
        </p>
        <p>
          We may update this policy as the product develops. Material changes
          will be reflected on this page and, where appropriate, in the app.
        </p>
      </section>
    </LegalLayout>
  );
}
