import type { Metadata } from "next";

import { LegalLayout } from "@/components/LegalLayout";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "The Terms of Service that govern use of the Kova app and kovadml.com, including accounts, verification, listings, payments, enforcement and disputes.",
  alternates: { canonical: "/terms/" },
};

const toc = [
  { id: "introduction", label: "Introduction" },
  { id: "service", label: "Description of service" },
  { id: "accounts", label: "Registration" },
  { id: "communication", label: "Communications" },
  { id: "fees", label: "Fees & payments" },
  { id: "conduct", label: "Conduct" },
  { id: "enforcement", label: "Enforcement" },
  { id: "disclaimers", label: "Disclaimers" },
  { id: "indemnity", label: "Indemnification" },
  { id: "ip", label: "Intellectual property" },
  { id: "privacy", label: "Privacy" },
  { id: "law", label: "Governing law" },
  { id: "misc", label: "Miscellaneous" },
  { id: "deletion", label: "Account deletion" },
  { id: "contact", label: "Contact" },
  { id: "acknowledgment", label: "Acknowledgment" },
];

export default function TermsPage() {
  return (
    <LegalLayout
      title="Terms of service"
      summary="The agreement between you and Kova Digital Market Limited when you use the Kova app or website."
      updated="August 2026"
      toc={toc}
    >
      <aside className="legal__callout">
        <strong>Important.</strong>
        <p>
          Please read these Terms of Service carefully before using the KOVA
          DIGITAL MARKET LIMITED app. By accessing or using KOVA DIGITAL MARKET
          LIMITED, you agree to be bound by these Terms. If you do not agree to
          these Terms, do not use the app.
        </p>
      </aside>

      <section id="introduction">
        <h2>1. Introduction and acceptance</h2>
        <p>
          These Terms of Service (&ldquo;Terms&rdquo;) govern your access to and
          use of the KOVA DIGITAL MARKET LIMITED mobile application (&ldquo;App,
          &rdquo; &ldquo;Platform,&rdquo; or &ldquo;Service&rdquo;), operated by
          KOVA DIGITAL MARKET LIMITED, with operations based in Asaba, Delta
          State, Nigeria.
        </p>
        <p>
          By creating an account, accessing, or using any part of the App, you
          confirm that:
        </p>
        <ul>
          <li>You have read, understood, and agree to be bound by these Terms</li>
          <li>You are at least 18 years of age</li>
          <li>You have the legal capacity to enter into a binding agreement</li>
          <li>You will comply with all applicable Nigerian laws and regulations</li>
        </ul>
        <p>
          KOVA DIGITAL MARKET LIMITED reserves the right to modify these Terms
          at any time. Continued use of the App after changes constitutes
          acceptance of the modified Terms.
        </p>
      </section>

      <section id="service">
        <h2>2. Description of service</h2>
        <p>
          KOVA DIGITAL MARKET LIMITED is a peer-to-peer marketplace platform
          that connects users who wish to buy, sell, rent, or exchange goods
          and services. The Platform provides:
        </p>
        <ul>
          <li>Listing creation and management tools</li>
          <li>In-app communication features</li>
          <li>Identity verification systems</li>
          <li>Transaction facilitation infrastructure</li>
          <li>Reporting and safety tools</li>
        </ul>
        <aside className="legal__callout">
          <strong>Platform role.</strong>
          <p>
            KOVA DIGITAL MARKET LIMITED acts solely as technology platform
            connecting users. KOVA DML is NOT a party to any transaction,
            agreement, dispute, or communication between users. Users transact
            directly with each other.
          </p>
        </aside>
      </section>

      <section id="accounts">
        <h2>3. Account registration and verification</h2>

        <h3>3.1 Account creation</h3>
        <p>
          To use KOVA DIGITAL MARKET LIMITED, you must create an account and
          provide accurate, complete, and current information. You are
          responsible for:
        </p>
        <ul>
          <li>Maintaining the confidentiality of your account credentials</li>
          <li>All activities that occur under your account</li>
          <li>
            Notifying KOVA DIGITAL MARKET LIMITED immediately of any
            unauthorized access
          </li>
        </ul>

        <h3>3.2 NIN-based identity verification</h3>
        <p>
          KOVA DIGITAL MARKET LIMITED requires users to complete identity
          verification using their National Identification Number (NIN) issued
          by the National Identity Management Commission (NIMC). This
          verification process includes:
        </p>
        <ul>
          <li>Submission of your valid NIN</li>
          <li>Verification of your identity through NIMC databases</li>
          <li>
            Additional verification steps as determined by KOVA DIGITAL MARKET
            LIMITED
          </li>
        </ul>
        <p>
          Verified Badge: Users who successfully complete NIN-based identity
          verification may receive a &ldquo;Verified&rdquo; or
          &ldquo;Trusted&rdquo; badge on their profile, indicating that their
          identity has been confirmed through NIMC systems.
        </p>
        <p>
          Verification Requirement: KOVA DIGITAL MARKET LIMITED reserves the
          right to require identity verification before permitting certain
          activities, including but not limited to: creating listings,
          initiating transactions, or accessing premium features.
        </p>

        <h3>3.3 Account accuracy</h3>
        <p>
          You agree to provide accurate, current, and complete information
          during registration and verification. Providing false, misleading, or
          fraudulent information may result in immediate account termination and
          potential legal action.
        </p>
      </section>

      <section id="communication">
        <h2>4. User communications</h2>
        <aside className="legal__callout">
          <strong>In-app communication only.</strong>
          <p>
            All communication between users MUST occur exclusively through the
            in-app chat features provided on the KOVA DIGITAL MARKET LIMITED
            app.
          </p>
        </aside>

        <h3>4.1 Communication rules</h3>
        <p>Users are strictly prohibited from:</p>
        <ul>
          <li>
            Sharing phone numbers, WhatsApp contacts, or other external contact
            information in listings or messages
          </li>
          <li>
            Requesting or encouraging communication outside the KOVA DIGITAL
            MARKET LIMITED app
          </li>
          <li>Attempting to circumvent in-app communication systems</li>
        </ul>

        <h3>4.2 Platform obligations</h3>
        <p>
          KOVA DIGITAL MARKET LIMITED has <strong>NO OBLIGATION</strong> to
          become involved in user-to-user communications except where:
        </p>
        <ul>
          <li>Required for platform operations and functionality</li>
          <li>Necessary for compliance with legal requirements</li>
          <li>Conducting safety reviews or investigations</li>
          <li>Enforcing platform rules and policies</li>
        </ul>

        <h3>4.3 Monitoring and enforcement</h3>
        <p>
          KOVA DIGITAL MARKET LIMITED reserves the right, but is not obligated,
          to:
        </p>
        <ul>
          <li>
            Monitor communications for compliance and safety purposes
          </li>
          <li>Review reported communications or accounts</li>
          <li>Take enforcement action against violations</li>
          <li>
            Preserve communications as required by law or for dispute
            resolution
          </li>
        </ul>
        <p>
          Users acknowledge that communications through the App may be
          reviewed, logged, or preserved for enforcement, safety, or legal
          compliance purposes.
        </p>
      </section>

      <section id="fees">
        <h2>5. Fees, payments, and commissions</h2>

        <h3>5.1 Platform fees</h3>
        <p>KOVA DIGITAL MARKET LIMITED generates revenue through:</p>
        <ul>
          <li>
            Transaction Commission: KOVA DIGITAL MARKET LIMITED collects a
            commission on applicable transactions completed through the
            Platform.
          </li>
          <li>
            Subscription Fees: KOVA DIGITAL MARKET LIMITED may charge
            subscription fees for premium features, enhanced visibility, or
            advanced account capabilities.
          </li>
          <li>
            Other Fees: Additional fees may apply for specific services as
            disclosed at the time of purchase.
          </li>
        </ul>

        <h3>5.2 Commission structure</h3>
        <p>
          Transaction commissions are calculated as a percentage of the
          transaction value and are automatically deducted from applicable
          transactions. Commission rates and applicable transaction types will
          be clearly disclosed within the App and may vary based on:
        </p>
        <ul>
          <li>Category of goods or services.</li>
          <li>Transaction value.</li>
          <li>User subscription tier.</li>
          <li>Promotional periods or special programs.</li>
        </ul>

        <h3>5.3 Payment between users</h3>
        <p>
          <strong>IMPORTANT:</strong> KOVA DIGITAL MARKET LIMITED is NOT a party
          to payments made between users. Payment arrangements, methods, and
          fulfillment are solely between the buyer and seller. KOVA DIGITAL
          MARKET LIMITED:
        </p>
        <ul>
          <li>Does not guarantee payment from buyers to sellers</li>
          <li>
            Does not hold funds in escrow unless explicitly stated for specific
            transaction types
          </li>
          <li>
            Is not responsible for payment disputes, chargebacks, or
            non-payment
          </li>
          <li>
            Does not process direct payments unless using KOVA DIGITAL MARKET
            LIMITED&apos;s integrated payment features
          </li>
        </ul>

        <h3>5.4 Taxes and regulatory obligations</h3>
        <p>
          Platform fees charged by KOVA DIGITAL MARKET LIMITED are separate from
          any taxes, duties, or regulatory fees that users may owe under
          Nigerian law. Users are solely responsible for:
        </p>
        <ul>
          <li>Determining their tax obligations</li>
          <li>
            Collecting and remitting applicable taxes (including VAT, if
            applicable)
          </li>
          <li>Complying with all tax reporting requirements</li>
          <li>Obtaining necessary business licenses or permits</li>
        </ul>
        <p>
          KOVA DIGITAL MARKET LIMITED does not provide tax advice. Consult a
          qualified tax professional regarding your tax obligations.
        </p>

        <h3>5.5 Fee changes</h3>
        <p>
          KOVA DIGITAL MARKET LIMITED reserves the right to modify fees,
          commission rates, or subscription pricing with reasonable notice to
          users. Continued use of the Platform after fee changes constitutes
          acceptance of the new fee structure.
        </p>
      </section>

      <section id="conduct">
        <h2>6. User conduct and prohibited activities</h2>

        <h3>6.1 Prohibited content and listings</h3>
        <p>
          Users may not create listings for or attempt to buy, sell, or
          exchange:
        </p>
        <ul>
          <li>Illegal goods or services under Nigerian law</li>
          <li>
            Stolen property or property obtained through fraudulent means
          </li>
          <li>
            Weapons, explosives, or hazardous materials (unless properly
            licensed)
          </li>
          <li>Drugs, controlled substances, or drug paraphernalia</li>
          <li>Counterfeit or pirated goods</li>
          <li>Adult content or services</li>
          <li>
            Pyramid schemes, multi-level marketing, or &ldquo;get rich
            quick&rdquo; schemes
          </li>
          <li>Items that violate intellectual property rights</li>
        </ul>

        <h3>6.2 Prohibited conduct</h3>
        <p>Users are prohibited from:</p>
        <ul>
          <li>Fraud, scams, or deceptive practices</li>
          <li>Harassment, threats, or abusive behavior</li>
          <li>Impersonating others or creating fake accounts</li>
          <li>Manipulating ratings, reviews, or reputation systems</li>
          <li>
            Interfering with platform operations or other users&apos; ability to
            use the Platform
          </li>
          <li>Attempting to circumvent fees or commission structures</li>
          <li>
            Using automated systems (bots, scrapers) without authorization
          </li>
          <li>Collecting user data without permission</li>
        </ul>

        <h3>6.3 Reporting misconduct</h3>
        <p>
          Users may report violations of these Terms, suspicious activity, or
          safety concerns through the in-app reporting tools. KOVA DIGITAL
          MARKET LIMITED will review reports but has no obligation to take
          specific action or provide detailed responses regarding enforcement
          decisions.
        </p>
      </section>

      <section id="enforcement">
        <h2>7. Platform rights and enforcement</h2>
        <aside className="legal__callout">
          <strong>Platform discretion.</strong>
          <p>
            KOVA DIGITAL MARKET LIMITED reserves the right, but has NO
            OBLIGATION, to intervene in disputes, transactions, negotiations, or
            communications between users except where it elects to enforce
            platform policies or where legally required.
          </p>
        </aside>

        <h3>7.1 Enforcement actions</h3>
        <p>
          KOVA DIGITAL MARKET LIMITED may, at its sole discretion and without
          prior notice:
        </p>
        <ul>
          <li>Review reports of misconduct or policy violations.</li>
          <li>Suspend or terminate user accounts.</li>
          <li>Remove listings, content, or communications.</li>
          <li>Restrict access to features or the entire Platform.</li>
          <li>Withhold or forfeit fees related to violations.</li>
          <li>Report violations to law enforcement authorities.</li>
          <li>Take legal action against users who violate these Terms.</li>
        </ul>

        <h3>7.2 No obligation to monitor</h3>
        <p>KOVA DIGITAL MARKET LIMITED has no obligation to:</p>
        <ul>
          <li>Monitor all user content, listings, or communications.</li>
          <li>Verify the accuracy of listings or user representations.</li>
          <li>Mediate disputes between users.</li>
          <li>Investigate complaints or reports.</li>
          <li>Provide specific reasons for enforcement actions.</li>
        </ul>

        <h3>7.3 Termination</h3>
        <p>
          KOVA DIGITAL MARKET LIMITED may terminate or suspend your account
          immediately, without prior notice or liability, for any reason,
          including but not limited to:
        </p>
        <ul>
          <li>Violation of these Terms.</li>
          <li>Fraudulent or suspicious activity.</li>
          <li>Requests from law enforcement.</li>
          <li>Extended periods of inactivity.</li>
          <li>Technical or security concerns.</li>
        </ul>
        <p>
          Upon termination, your right to use the Platform ceases immediately.
          KOVA DIGITAL MARKET LIMITED is not obligated to refund fees or
          maintain account data after termination.
        </p>
      </section>

      <section id="disclaimers">
        <h2>8. Disclaimers and limitation of liability</h2>

        <h3>8.1 Platform provided &ldquo;as is&rdquo;</h3>
        <p>
          THE KOVA DIGITAL MARKET LIMITED APP IS PROVIDED ON AN &ldquo;AS
          IS&rdquo; AND &ldquo;AS AVAILABLE&rdquo; BASIS WITHOUT WARRANTIES OF
          ANY KIND, EITHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO:
        </p>
        <ul>
          <li>Merchantability or fitness for a particular purpose.</li>
          <li>Uninterrupted or error-free operation.</li>
          <li>Accuracy, reliability, or quality of content.</li>
          <li>Security or freedom from viruses or harmful components.</li>
        </ul>

        <h3>8.2 No responsibility for user transactions</h3>
        <p>
          KOVA DIGITAL MARKET LIMITED EXPLICITLY DISCLAIMS ALL LIABILITY FOR:
        </p>
        <ul>
          <li>
            The quality, safety, legality, or condition of items listed
          </li>
          <li>
            The truth or accuracy of listings, descriptions, or user
            representations
          </li>
          <li>The ability of sellers to deliver goods or services</li>
          <li>The ability of buyers to pay for goods or services</li>
          <li>
            Any disputes, disagreements, or conflicts between users
          </li>
        </ul>

        <h3>8.3 Limited liability</h3>
        <p>
          TO THE MAXIMUM EXTENT PERMITTED BY NIGERIAN LAW, KOVA DIGITAL MARKET
          LIMITED TOTAL LIABILITY FOR ANY CLAIMS ARISING FROM YOUR USE OF THE
          PLATFORM SHALL NOT EXCEED THE AMOUNT OF FEES YOU PAID TO KOVA DML IN
          THE THREE (3) MONTHS PRECEDING THE CLAIM.
        </p>
        <p>KOVA DIGITAL MARKET LIMITED SHALL NOT BE LIABLE FOR:</p>
        <ul>
          <li>
            Indirect, incidental, special, consequential, or punitive damages
          </li>
          <li>Loss of profits, revenue, data, or business opportunities</li>
          <li>
            Damages resulting from user misconduct or third-party actions
          </li>
          <li>
            Losses arising from platform unavailability or technical issues
          </li>
        </ul>

        <h3>8.4 User responsibility</h3>
        <p>You acknowledge and agree that:</p>
        <ul>
          <li>You use KOVA DIGITAL MARKET LIMITED at your own risk</li>
          <li>
            You are responsible for evaluating listings, users, and
            transactions
          </li>
          <li>
            You should exercise caution and good judgment in all interactions
          </li>
          <li>
            You should verify information independently before entering
            transactions
          </li>
          <li>
            KOVA DIGITAL MARKET LIMITED is not responsible for verifying user
            claims or representations beyond NIN verification
          </li>
        </ul>
      </section>

      <section id="indemnity">
        <h2>9. Indemnification</h2>
        <p>
          You agree to indemnify, defend, and hold harmless KOVA DIGITAL MARKET
          LIMITED, its officers, directors, employees, agents, and affiliates
          from and against any and all claims, damages, losses, liabilities,
          costs, and expenses (including reasonable legal fees) arising from or
          related to:
        </p>
        <ul>
          <li>Your use of the Platform</li>
          <li>Your violation of these Terms</li>
          <li>Your violation of any law or regulation</li>
          <li>Your listings, content, or communications</li>
          <li>Your transactions or interactions with other users</li>
          <li>
            Your infringement of any intellectual property or other rights
          </li>
          <li>
            Any false, misleading, or fraudulent information you provide
          </li>
        </ul>
      </section>

      <section id="ip">
        <h2>10. Intellectual property</h2>

        <h3>10.1 Platform ownership</h3>
        <p>
          KOVA DIGITAL MARKET LIMITED and its licensors own all rights, title,
          and interest in the Platform, including all software, designs, text,
          graphics, logos, and other content. These materials are protected by
          Nigerian and international intellectual property laws.
        </p>

        <h3>10.2 User content</h3>
        <p>
          You retain ownership of content you create and post on KOVA DIGITAL
          MARKET LIMITED. However, by posting content, you grant KOVA DIGITAL
          MARKET LIMITED a worldwide, non-exclusive, royalty-free license to
          use, reproduce, modify, adapt, publish, and display such content for
          the purposes of operating and promoting the Platform.
        </p>

        <h3>10.3 Restrictions</h3>
        <p>You may not:</p>
        <ul>
          <li>
            Copy, modify, or create derivative works of the Platform
          </li>
          <li>
            Reverse engineer, decompile, or disassemble any software
          </li>
          <li>
            Remove or alter any copyright, trademark, or proprietary notices
          </li>
          <li>
            Use KOVA DIGITAL MARKET LIMITED trademarks or branding without
            written permission
          </li>
        </ul>
      </section>

      <section id="privacy">
        <h2>11. Privacy and data protection</h2>
        <p>
          Your use of KOVA DIGITAL MARKET LIMITED is also governed by our
          Privacy Policy, which describes how we collect, use, and protect your
          personal information, including information obtained through NIN
          verification.
        </p>
        <p>By using KOVA DIGITAL MARKET LIMITED, you consent to:</p>
        <ul>
          <li>
            Collection and processing of your personal data as described in the
            Privacy Policy
          </li>
          <li>Verification of your identity through NIMC databases</li>
          <li>
            Storage and processing of communications sent through the Platform
          </li>
          <li>
            Sharing of information as required by law or for platform
            operations
          </li>
        </ul>
      </section>

      <section id="law">
        <h2>12. Governing law and dispute resolution</h2>

        <h3>12.1 Governing law</h3>
        <p>
          These Terms shall be governed by and construed in accordance with the
          laws of the Federal Republic of Nigeria, without regard to conflict of
          law principles.
        </p>

        <h3>12.2 Arbitration</h3>
        <p>
          Any dispute arising out of or in connection with these Terms,
          including any question regarding its existence, validity or
          termination, shall be referred to and finally resolved by arbitration
          under the Arbitration and Conciliation Act (Cap. A18) of the Republic
          of Nigeria. The number of arbitrators shall be one. The seat of
          arbitration shall be Warri, Delta State, Nigeria. The language to be
          used in the arbitral proceedings shall be English.
        </p>

        <h3>12.3 Waiver of court proceedings</h3>
        <p>
          By agreeing to these Terms, you waive your right to pursue disputes in
          court and agree that all disputes shall be resolved exclusively
          through arbitration as set forth in Section 12.2 above. This
          arbitration agreement is binding and enforceable under Nigerian law.
        </p>

        <h3>12.4 Dispute resolution between users</h3>
        <p>
          KOVA DIGITAL MARKET LIMITED is NOT OBLIGATED to mediate, arbitrate, or
          resolve disputes between users. Users are encouraged to resolve
          disputes directly or seek independent legal advice. KOVA DIGITAL
          MARKET LIMITED may, at its discretion, provide dispute resolution
          assistance, but such assistance does not create any obligation or
          liability on the part of KOVA DIGITAL MARKET LIMITED.
        </p>
      </section>

      <section id="misc">
        <h2>13. Miscellaneous provisions</h2>

        <h3>13.1 Entire agreement</h3>
        <p>
          These Terms, together with the Privacy Policy and any other policies
          referenced herein, constitute the entire agreement between you and
          KOVA DIGITAL MARKET LIMITED regarding your use of the Platform.
        </p>

        <h3>13.2 Severability</h3>
        <p>
          If any provision of these Terms is found to be invalid or
          unenforceable, the remaining provisions shall continue in full force
          and effect.
        </p>

        <h3>13.3 Waiver</h3>
        <p>
          KOVA DIGITAL MARKET LIMITED&apos;s failure to enforce any right or
          provision of these Terms shall not constitute a waiver of such right
          or provision.
        </p>

        <h3>13.4 Assignment</h3>
        <p>
          You may not assign or transfer these Terms or your account without
          KOVA DIGITAL MARKET LIMITED&apos;s prior written consent. KOVA DIGITAL
          MARKET LIMITED may assign or transfer these Terms without restriction.
        </p>

        <h3>13.5 Force majeure</h3>
        <p>
          KOVA DIGITAL MARKET LIMITED shall not be liable for any failure or
          delay in performance due to causes beyond its reasonable control,
          including but not limited to acts of God, war, strikes, natural
          disasters, or government actions.
        </p>

        <h3>13.6 Survival</h3>
        <p>
          Provisions that by their nature should survive termination shall
          survive, including but not limited to: intellectual property rights,
          disclaimers, limitations of liability, indemnification, and governing
          law provisions.
        </p>
      </section>

      <section id="deletion">
        <h2>14. Account deletion</h2>
        <p>
          Deleting your Kova account does not automatically remove your product
          posts, conversations, or transaction records. Kova may retain this
          information where necessary for transaction history, dispute
          resolution, fraud prevention, or legal compliance, in accordance with
          applicable data protection laws.
        </p>
      </section>

      <section id="contact">
        <h2>15. Contact information</h2>
        <p>
          <strong>KOVA DIGITAL MARKET LIMITED Support.</strong>
        </p>
        <p>
          For questions, concerns, or support regarding these Terms or the
          Platform:
        </p>
        <ul>
          <li>
            Email: <a href="mailto:admin@kovadml.com">admin@kovadml.com</a>
          </li>
        </ul>
        <p>
          <strong>Note:</strong> Support inquiries should be submitted through
          the designated support portal. KOVA DIGITAL MARKET LIMITED is not
          obligated to respond to inquiries sent through other channels.
        </p>
      </section>

      <section id="acknowledgment">
        <h2>16. Acknowledgment and agreement</h2>
        <p>
          By using KOVA DIGITAL MARKET LIMITED, you acknowledge that you have
          read, understood, and agree to be bound by these Terms of Service. You
          further acknowledge that:
        </p>
        <ul>
          <li>
            KOVA DIGITAL MARKET LIMITED is a platform connecting users and is
            not party to user transactions
          </li>
          <li>
            Communication must occur exclusively through in-app features
          </li>
          <li>
            KOVA DIGITAL MARKET LIMITED collects commissions and fees as
            described herein
          </li>
          <li>
            KOVA DIGITAL MARKET LIMITED has no obligation to intervene in user
            disputes or transactions
          </li>
          <li>
            You are responsible for your own tax obligations under Nigerian law
          </li>
          <li>Platform fees are separate from taxes you may owe</li>
          <li>
            KOVA DIGITAL MARKET LIMITED may enforce policies at its discretion
            without prior notice
          </li>
          <li>You use KOVA DIGITAL MARKET LIMITED at your own risk</li>
        </ul>
        <p>Last updated: August 1, 2026. Version 1.0.</p>
      </section>
    </LegalLayout>
  );
}
