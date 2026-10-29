import type { Metadata } from "next";

import { LegalLayout } from "@/components/LegalLayout";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "The terms that govern use of the Kova app and kovadml.com, including accounts, verification, listings, payments and disputes.",
  alternates: { canonical: "/terms/" },
};

const toc = [
  { id: "acceptance", label: "Acceptance" },
  { id: "service", label: "The service" },
  { id: "accounts", label: "Accounts & verification" },
  { id: "communication", label: "In-app communication" },
  { id: "listings", label: "Listings & conduct" },
  { id: "payments", label: "Payments & fees" },
  { id: "safety", label: "Safety" },
  { id: "ip", label: "Content & IP" },
  { id: "liability", label: "Liability" },
  { id: "law", label: "Governing law" },
];

export default function TermsPage() {
  return (
    <LegalLayout
      title="Terms and conditions"
      summary="The agreement between you and Kova Digital Market Limited when you use the Kova app or website."
      updated="October 2026"
      toc={toc}
    >
      <section id="acceptance">
        <h2>1. Acceptance</h2>
        <p>
          By creating an account or using the Kova app or kovadml.com, you agree
          to these Terms and our Privacy Policy. If you do not agree, do not use
          the service.
        </p>
        <p>
          You must be at least 18, legally able to enter a binding agreement and
          compliant with applicable Nigerian law. We may update these Terms; the
          current version will always be on this page, and continued use after a
          change means you accept it.
        </p>
      </section>

      <section id="service">
        <h2>2. The service</h2>
        <p>
          Kova is a peer-to-peer marketplace that connects people who want to
          rent, buy, sell or exchange goods and services, with a focus on
          Nigerian campuses. The platform provides listing tools, in-app
          communication, identity verification, inspection scheduling, payment
          infrastructure and reporting tools.
        </p>
        <aside className="legal__callout">
          <strong>Kova is not a party to your deal.</strong>
          <p>
            Agents, vendors and buyers transact directly with each other. Kova
            does not own the properties or products listed, does not guarantee a
            transaction and is not a party to any agreement between users.
          </p>
        </aside>
      </section>

      <section id="accounts">
        <h2>3. Accounts and verification</h2>
        <ul>
          <li>
            Provide accurate, current and complete information, and keep your
            login credentials secure.
          </li>
          <li>
            You are responsible for activity under your account. Tell us
            immediately if you suspect unauthorised access.
          </li>
          <li>
            We may require phone or NIN-based identity verification before
            certain activities or features. Verification uses NIMC records and
            authorised providers, as described in our Privacy Policy.
          </li>
          <li>
            Verified merchants may carry a blue or gold badge depending on their
            plan and checks completed. Badges confirm identity checks, not the
            quality or condition of a property or product.
          </li>
          <li>
            False, misleading or fraudulent information can lead to suspension
            or termination.
          </li>
        </ul>
      </section>

      <section id="communication">
        <h2>4. In-app communication</h2>
        <p>
          All communication between users should happen through Kova&apos;s
          in-app chat. Do not share external contact details in listings or
          messages, ask anyone to move a conversation off the app, or try to
          circumvent in-app communication.
        </p>
        <p>
          We may review, log or preserve communications where needed for safety,
          enforcement, dispute resolution or legal compliance. We are not
          obliged to monitor every conversation or to mediate between users.
        </p>
      </section>

      <section id="listings">
        <h2>5. Listings and conduct</h2>
        <p>You may not list or attempt to trade:</p>
        <ul>
          <li>Illegal goods or services under Nigerian law.</li>
          <li>Stolen property or property obtained by fraud.</li>
          <li>Weapons, explosives or hazardous materials without proper licensing.</li>
          <li>Drugs, controlled substances or drug paraphernalia.</li>
          <li>Counterfeit or pirated goods, or items that infringe intellectual property.</li>
          <li>Adult content or services.</li>
          <li>Pyramid schemes, multi-level marketing or get-rich-quick schemes.</li>
        </ul>
        <p>You also agree not to:</p>
        <ul>
          <li>Commit fraud, harass others, threaten or abuse anyone.</li>
          <li>Impersonate another person or create fake accounts.</li>
          <li>Manipulate ratings, reviews or reputation systems.</li>
          <li>Interfere with the platform or other users&apos; access to it.</li>
          <li>Circumvent fees or use unauthorised bots, scrapers or data collection.</li>
        </ul>
        <p>
          Report violations through the in-app reporting tools. We review reports
          and may act at our discretion, but we do not have to take a particular
          action or disclose every enforcement decision.
        </p>
      </section>

      <section id="payments">
        <h2>6. Payments, fees and taxes</h2>
        <p>
          Kova may earn revenue from transaction commissions, merchant
          subscription fees and other disclosed fees. Applicable rates and
          plan details are shown in the app before you commit.
        </p>
        <p>
          Payments made through Kova&apos;s integrated payment features are
          processed by Paystack. Unless expressly stated for a specific
          transaction type, Kova does not hold funds in escrow and is not
          responsible for payment disputes, chargebacks or non-payment between
          users.
        </p>
        <p>
          Fees are separate from taxes. You are responsible for your own tax
          obligations, licences and regulatory compliance. We may change fees or
          subscription pricing with reasonable notice; continued use after a
          change means you accept it.
        </p>
      </section>

      <section id="safety">
        <h2>7. Safety</h2>
        <p>
          Inspect a property before you pay. Check the address, the water, the
          power and the terms. Meet in a safe place, keep the conversation in
          the app, and use in-app payment features where available so the
          transaction has a record.
        </p>
        <p>
          Verification reduces risk but does not eliminate it. You are
          responsible for evaluating listings, people and transactions, and for
          using your own judgement.
        </p>
      </section>

      <section id="ip">
        <h2>8. Content and intellectual property</h2>
        <p>
          Kova and its licensors own the platform, including its software,
          design, text, graphics and logos. You may not copy, modify, reverse
          engineer or redistribute the platform, or use our branding without
          written permission.
        </p>
        <p>
          You keep ownership of the content you post. By posting it, you give
          Kova a worldwide, non-exclusive, royalty-free licence to use,
          reproduce, adapt and display that content to operate and promote the
          platform.
        </p>
      </section>

      <section id="liability">
        <h2>9. Suspension, liability and disclaimers</h2>
        <p>
          We may suspend or terminate accounts, remove content or restrict
          access where we believe these Terms have been broken, where there is
          fraud or risk, or where the law requires it. You may stop using Kova at
          any time.
        </p>
        <p>
          The service is provided &ldquo;as is&rdquo; and &ldquo;as
          available&rdquo;. To the fullest extent permitted by Nigerian law, Kova
          disclaims liability for the quality, safety, legality or accuracy of
          listings; for the ability of users to pay or deliver; and for disputes
          between users. Our total liability for claims relating to the platform
          will not exceed the fees you paid to Kova in the three months before
          the claim.
        </p>
        <p>
          You agree to indemnify Kova against claims, losses and costs arising
          from your use of the platform, your content, your violation of these
          Terms or your infringement of another person&apos;s rights.
        </p>
      </section>

      <section id="law">
        <h2>10. Governing law and disputes</h2>
        <p>
          These Terms are governed by the laws of the Federal Republic of
          Nigeria. Disputes arising from these Terms or the platform will be
          resolved by arbitration under the Arbitration and Conciliation Act
          (Cap. A18), with one arbitrator, seated in Delta State, Nigeria, in
          English. By accepting these Terms, you agree to that process.
        </p>
        <p>
          Kova is not obliged to mediate disputes between users. You are
          encouraged to resolve them directly or seek independent legal advice.
        </p>
        <p>
          If any provision is found unenforceable, the rest remains in effect. A
          failure to enforce a right is not a waiver of it. These Terms, the
          Privacy Policy and any policies referenced here form the whole
          agreement between you and Kova.
        </p>
        <p>
          Questions? Email <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
      </section>
    </LegalLayout>
  );
}
