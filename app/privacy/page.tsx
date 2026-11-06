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
  { id: "public-profile", label: "Public profile" },
  { id: "required", label: "Required information" },
  { id: "optional", label: "Optional information" },
  { id: "nin", label: "NIN verification" },
  { id: "documents", label: "Document review" },
  { id: "social-login", label: "Social login" },
  { id: "automatic", label: "Automatic collection" },
  { id: "transactions", label: "Transaction data" },
  { id: "cookies", label: "Cookies" },
  { id: "principles", label: "Principles" },
  { id: "rights", label: "Your rights" },
  { id: "retention", label: "Retention" },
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
      <section id="public-profile">
        <h2>Public profile information</h2>
        <p>
          While posting an announcement on the Service, you can decide to
          provide additional personal information on yourself. For example, you
          can decide to make available your CV or any photos of you or bearing
          your personal information.
        </p>
        <p>
          You acknowledge that by providing your personal data in the
          announcement you are making such data publicly available. In
          addition, you acknowledge and agree that we will make public some
          personal data from your profile to provide the Service — it will
          enable us to facilitate communication and transactions between the
          users.
        </p>
        <aside className="legal__callout">
          <strong>Privacy warning.</strong>
          <p>
            You should carefully consider risks associated with the fact that
            you make certain information — in particular, your phone number,
            address, photos, passport and financial details or exact location —
            publicly available.
          </p>
        </aside>
      </section>

      <section id="required">
        <h2>Required information</h2>
        <p>
          To use Kova Digital Market Limited, you must provide the following
          information:
        </p>
        <ul>
          <li>Full name</li>
          <li>Phone number</li>
          <li>Email address</li>
          <li>Account password / credentials</li>
          <li>Selected location (city, state, or region)</li>
          <li>
            Authentication method (Google / Facebook / Apple sign-in, where
            used)
          </li>
        </ul>
      </section>

      <section id="optional">
        <h2>Optional / conditional information</h2>
        <p>
          The following information may be optional or required depending on
          your verification status:
        </p>
        <ul>
          <li>
            NIN verification details (required for verified status or to access
            restricted features)
          </li>
          <li>Profile photo</li>
          <li>
            Additional identity documents (if requested for verification
            purposes)
          </li>
          <li>Any information needed depending on verification status</li>
        </ul>
        <aside className="legal__callout">
          <strong>Note.</strong>
          <p>
            We may limit access to certain features based on your verification
            status or the information you choose to provide.
          </p>
        </aside>
      </section>

      <section id="nin">
        <h2>NIN-based identity verification</h2>
        <p>
          Kova Digital Market Limited may verify your identity using your
          National Identification Number (NIN) issued by the National Identity
          Management Commission (NIMC).
        </p>
        <p>We may verify:</p>
        <ul>
          <li>National Identification Number (NIN)</li>
          <li>Full legal name on NIN</li>
          <li>Whether the name matches the account registration details</li>
          <li>Date of birth</li>
          <li>Address</li>
          <li>Gender</li>
          <li>Phone number</li>
          <li>Other information associated with your NIN that NIMC may provide</li>
        </ul>

        <h3>This verification may be used for:</h3>
        <ul>
          <li>Identity verification and authentication</li>
          <li>Credibility and trust scoring</li>
          <li>Fraud prevention and detection</li>
          <li>Account security</li>
          <li>Verified badge eligibility</li>
          <li>Compliance with legal and regulatory requirements</li>
        </ul>

        <p>
          We may share your NIN and related information with NIMC or authorized
          third-party verification service providers to validate your identity
          with governmental sources. These service providers may process or
          store your data outside of the borders of your country in accordance
          with appropriate data protection safeguards.
        </p>
      </section>

      <section id="documents">
        <h2>Automated document review</h2>
        <p>
          When you upload an identification document for verification purposes
          — such as posting in restricted categories, recovering your account,
          or accessing certain features — we may use automated tools powered by
          artificial intelligence (AI) to assess and moderate the submitted
          content. These tools are provided by Dikript and other service
          providers and may process your data outside your country, subject to
          appropriate safeguards under Google&apos;s Data Processing Terms.
        </p>
        <p>
          The AI system analyzes image quality, content consistency, and
          potential manipulation to help ensure authenticity and safety. We
          retain documents only as long as needed for verification or to meet
          legal requirements.
        </p>
        <aside className="legal__callout">
          <strong>Your right.</strong>
          <p>
            You have the right to request a manual review if your document is
            flagged or rejected by the AI system. Please contact support if you
            wish to exercise this right.
          </p>
        </aside>
      </section>

      <section id="social-login">
        <h2>Social login services</h2>

        <h3>Sign in with Google</h3>
        <p>
          When you log in with Google, we get your name, email address, profile
          picture and Google ID. We use your personal data from Google in
          accordance with this Privacy Policy.
        </p>

        <h3>Sign in with Facebook</h3>
        <p>
          When you decide to log in using Facebook/Meta, we get personal data
          from your Facebook account. This includes your profile image, name,
          and Facebook ID. Unless you opt-out on the Facebook Login screen, we
          will also collect other data, such as email address.
        </p>

        <h3>Sign in with Apple</h3>
        <p>
          When you decide to log in with Apple, we get Apple ID, name and email
          from your account. You can use Hide My Email function during signing
          in with Apple, and it will create and share a unique, random email
          address that will forward our messages to your personal email.
        </p>
      </section>

      <section id="automatic">
        <h2>Data we collect automatically</h2>

        <h3>Data about how you found us</h3>
        <p>
          We collect data about your referring URL (that is, the place on the
          Web where you were when you tapped on our ad).
        </p>

        <h3>Device and location data</h3>
        <p>
          Device Data: We collect data from your device including language
          settings, IP address, time zone, type and model of device, device
          settings, operating system, Internet service provider, mobile
          carrier, hardware ID, and Meta ID.
        </p>
        <p>
          <strong>Location Data:</strong>
        </p>
        <ul>
          <li>
            User-selected location input (city, state, or region you provide)
          </li>
          <li>
            Approximate location data submitted by you when creating listings
            or updating your profile
          </li>
        </ul>
        <p>
          <strong>We use location information for:</strong>
        </p>
        <ul>
          <li>Localized listings and search results</li>
          <li>Search relevance based on your area</li>
          <li>Fraud prevention and detection</li>
          <li>Platform operations and security</li>
          <li>Compliance with regional regulations</li>
        </ul>
        <p>
          <strong>
            We do not automatically collect precise GPS location data unless you
            explicitly grant permission for specific features that require it.
          </strong>
        </p>

        <h3>Usage data</h3>
        <p>
          We record how you interact with our Service. For example, we log the
          features and content you interact with, how often you use the
          Service, how long you are on the Service, and what sections you use.
        </p>
      </section>

      <section id="transactions">
        <h2>Transaction data</h2>
        <p>
          When you make payments through the Service, you need to provide
          financial account data to our third-party service providers. We do
          not collect or store full credit card number data, though we may
          receive credit card-related data, data about the transaction,
          including: date, time and amount of the transaction, the type of
          payment method used.
        </p>
      </section>

      <section id="cookies">
        <h2>Cookies and similar technologies</h2>
        <p>
          We use cookies and similar technologies to collect certain data to
          enhance your experience and improve the functionality of our Service.
          For more details about cookies and how we use them, please see our
          Cookies Policy.
        </p>
      </section>

      <section id="principles">
        <h2>Data protection principles</h2>
        <p>
          In our data protection practices we strive, in particular, to provide
          that personal data is:
        </p>
        <ul>
          <li>
            Processed in accordance with specific, legitimate and lawful
            purpose consented to by you
          </li>
          <li>
            Adequate, accurate and without prejudice to the dignity of human
            person
          </li>
          <li>Stored only for the period within which it is reasonably needed</li>
          <li>
            Secured against reasonably foreseeable hazards and breaches such as
            theft, cyberattack, viral attack, dissemination, manipulations of
            any kind, damage by rain, fire or exposure to other natural
            elements
          </li>
        </ul>
      </section>

      <section id="rights">
        <h2>Your privacy rights</h2>

        <h3>
          Accessing / reviewing / updating / correcting your personal data
        </h3>
        <p>
          You may review, edit, or change the personal data that you had
          previously provided to Kova Digital Market Limited in the settings
          section in the app.
        </p>
        <p>
          You may also request a copy of your personal data collected during
          your use of the Service.
        </p>

        <h3>Deleting your personal data</h3>
        <p>
          You can request erasure of your personal data by sending us an email
          at <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
        <p>
          When you request deletion of your personal data, we will use
          reasonable efforts to honor your request. In some cases, we may be
          legally required to keep some of the data for a certain time; in such
          event, we will fulfill your request after we have complied with our
          obligations.
        </p>

        <h3>Objecting to or restricting the use of your personal data</h3>
        <p>
          You can ask us to stop using all or some of your personal data or
          limit our use thereof (including for direct marketing purposes and AI
          processing).
        </p>

        <h3>
          The right to lodge a complaint with supervisory authority
        </h3>
        <p>
          We would love you to contact us directly, so we could address your
          concerns. Nevertheless, you have the right to lodge a complaint with
          a competent data protection supervisory authority.
        </p>

        <h3>Objecting to processing made through automated means</h3>
        <p>
          If your Account is identified as suspicious through automated
          decision-making (including automated identity verification or fraud
          detection), it may be blocked to ensure the safety and integrity of
          our platform. You have the right to object to this processing at any
          time by contacting us. Additionally, you may request a review of any
          automated decisions impacting your Account.
        </p>

        <aside className="legal__callout">
          <p>
            To exercise any of your privacy rights, please send a request to{" "}
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </p>
        </aside>
      </section>

      <section id="retention">
        <h2>Data retention</h2>
        <p>
          We will store your personal data for as long as it is reasonably
          necessary for achieving the purposes set forth in this Privacy Policy
          (including providing the Service to you), which includes (but is not
          limited to) the period during which you have a Kova Digital Market
          Limited account.
        </p>
        <p>
          We will also retain and use your personal data as necessary to comply
          with our legal obligations, resolve disputes, and enforce our
          agreements. Specific retention periods:
        </p>
        <ul>
          <li>
            Hashed email address and phone number: Retained after account
            deletion for fraud prevention
          </li>
          <li>
            NIN verification records: Retained in accordance with Nigerian
            regulatory requirements
          </li>
          <li>
            Identification documents: Retained for the period required by law
            or as long as necessary for verification purposes
          </li>
          <li>
            Transaction records: Retained for the period required by Nigerian
            law
          </li>
          <li>
            Account blocking information: Retained for security and fraud
            prevention purposes
          </li>
        </ul>
      </section>

      <section id="contact">
        <h2>Contact information</h2>
        <ul>
          <li>
            Email: <a href="mailto:support@kovadml.com">support@kovadml.com</a>
          </li>
          <li>Location: Warri, Delta State, Nigeria</li>
          <li>
            Data Protection Officer:{" "}
            <a href="mailto:isaiahjennifer73@gmail.com">
              isaiahjennifer73@gmail.com
            </a>
          </li>
        </ul>
      </section>
    </LegalLayout>
  );
}
