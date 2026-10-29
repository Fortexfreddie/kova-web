import { AppScreen } from "@/components/AppScreens";
import { TrustFlow } from "@/components/TrustFlow";

export function Trust() {
  return (
    <section className="trust" id="trust" aria-labelledby="trust-title">
      <div className="container">
        <div className="trust__grid">
          <div className="trust__copy">
            <h2 className="display display--lg" id="trust-title">
              Discover with more confidence.
            </h2>
            <p className="body-lg">
              Ratings, reviews, profiles and better information help students
              make more informed decisions about who they buy from, rent from,
              and connect with.
            </p>

            <p className="trust__note">
              <strong>Inspect products or properties before payment.</strong>{" "}
              Always pay through the platform for secure and trackable
              transactions.
            </p>

            <TrustFlow />

            <p className="trust__fineprint">
              Upfront pricing clarity: explicit rental prices per year and
              product costs, without hidden charges or unverified third-party
              markups.
            </p>
          </div>

          <div className="trust__visual" aria-hidden="true">
            <AppScreen name="trust" />
          </div>
        </div>
      </div>
    </section>
  );
}
