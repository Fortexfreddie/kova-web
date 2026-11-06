import Link from "next/link";

import { site } from "@/lib/site";

const columns = [
  {
    title: "Ecosystem",
    links: [
      { label: "How it works", href: "/#app" },
      { label: "Apartments", href: "/#apartments" },
      { label: "Marketplace", href: "/#marketplace" },
      { label: "Trust & safety", href: "/#trust" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/#about" },
      { label: "For agents & vendors", href: "/#merchants" },
      { label: "FAQ", href: "/#faq" },
      { label: "Contact", href: `mailto:${site.email}` },
    ],
  },
  {
    title: "Legal & policies",
    links: [
      { label: "Privacy policy", href: "/privacy/" },
      { label: "Terms & conditions", href: "/terms/" },
      { label: "Delete account", href: "/account/delete/" },
      { label: "Safety guidelines", href: "/#trust" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="site-footer" id="about">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <Link className="footer__logo" href="/#top" aria-label="Kova home">
              <img
                src="/brand/kova-logo-main.svg"
                alt="Kova"
                width="140"
                height="32"
                loading="lazy"
              />
            </Link>

            <p className="footer__positioning">
              Buy. Sell. Rent. List. Discover.
            </p>

            <p className="footer__desc">
              The student-focused marketplace and discovery platform for
              Nigerian universities and campus communities.
            </p>

            <div className="footer__contact">
              <a href={`mailto:${site.email}`}>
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
                {site.email}
              </a>
            </div>

            <div className="footer__socials">
              <a
                href={site.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Kova on Facebook"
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
                href={site.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Kova on Instagram"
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
            </div>
          </div>

          {columns.map((column) => (
            <div className="footer__col" key={column.title}>
              <h2>{column.title}</h2>
              <ul>
                {column.links.map((link) => (
                  <li key={link.label}>
                    {link.href.startsWith("/") ? (
                      <Link href={link.href}>{link.label}</Link>
                    ) : (
                      <a href={link.href}>{link.label}</a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="footer__bottom">
          <span>© 2026 Kova Digital Market Limited. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}
