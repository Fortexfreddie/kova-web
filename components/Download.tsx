import { StoreBadges } from "@/components/StoreBadges";
import { site } from "@/lib/site";

export function Download() {
  return (
    <section className="download" id="download" aria-labelledby="download-title">
      <div className="container">
        <div className="download__card">
          <div className="download__copy">
            <h2 className="display display--lg" id="download-title">
              Everything you need around campus, in one app.
            </h2>
            <p className="download__lede">
              Kova is in its final build, launching soon on iOS and Android.
            </p>
          </div>

          <div className="download__actions">
            <StoreBadges label={null} />

            <div className="download__socials">
              <a
                className="download__social"
                href={site.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Follow Kova on Instagram"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  aria-hidden="true"
                >
                  <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>

              <a
                className="download__social"
                href={site.facebook}
                target="_blank"
                rel="noreferrer"
                aria-label="Follow Kova on Facebook"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>

              <a
                className="download__social"
                href={`mailto:${site.email}`}
                aria-label={`Email Kova at ${site.email}`}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="m3 7 9 6 9-6" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
