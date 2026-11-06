import type { Metadata } from "next";

import { DeleteAccountFlow } from "@/components/DeleteAccountFlow";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Delete your account",
  description:
    "Confirm with a 4-digit code sent to your email, then request deletion of your Kova account.",
  alternates: { canonical: "/account/delete/" },
  robots: { index: false, follow: true },
};

export default function DeleteAccountPage() {
  return (
    <>
      <Nav />
      <main id="main" className="account-delete">
        <div className="container">
          <header className="account-delete__head">
            <h1 className="display account-delete__title">
              Delete your Kova account
            </h1>
            <p className="body-lg">
              We will email a 4-digit code to confirm it is you. Deleting
              removes your profile, saved items and notification settings.
            </p>
          </header>

          <DeleteAccountFlow />

          <div className="account-delete__info">
            <section>
              <h2>What gets deleted</h2>
              <ul>
                <li>Your profile, name, photo, phone number and email address.</li>
                <li>
                  Your merchant profile, verification records and payment
                  details.
                </li>
                <li>Saved items and the merchants you follow.</li>
                <li>Notification settings, push tokens and connected devices.</li>
              </ul>
            </section>

            <section>
              <h2>What stays</h2>
              <p>
                Listings and posts stay in Kova without your name attached.
                Conversations and messages stay so the other person keeps their
                history, also without your profile attached. Transactions stay
                with your name removed, for accounting and dispute records, as
                described in the <a href="/privacy/">privacy policy</a>.
              </p>
            </section>

            <section>
              <h2>If the app is easier</h2>
              <p>
                You can also delete your account inside the Kova app. If you
                cannot get in, email{" "}
                <a href={`mailto:${site.email}`}>{site.email}</a>.
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
