import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";

import "@fontsource-variable/nunito-sans/wght.css";
import "@fontsource-variable/nunito-sans/wght-italic.css";
import "./globals.css";

import { LaunchDialog } from "@/components/LaunchDialog";
import { PageMotion } from "@/components/PageMotion";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Kova | Everything You Need Around Campus, In One Place",
    template: "%s · Kova",
  },
  description: site.description,
  applicationName: "Kova",
  keywords: [
    "Kova",
    "student accommodation Nigeria",
    "campus marketplace",
    "student apartments",
    "Nigerian universities",
    "student vendors",
    "property agents",
    "campus housing",
  ],
  authors: [{ name: site.legalName }],
  creator: site.legalName,
  publisher: site.legalName,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_NG",
    url: site.url,
    siteName: "Kova",
    title: "Kova | Everything You Need Around Campus, In One Place",
    description:
      "Find apartments, discover products, connect with vendors, and get what you need to live and thrive as a student.",
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "Kova — everything you need around campus, in one place.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kova | Everything You Need Around Campus, In One Place",
    description:
      "Find apartments, discover products, connect with vendors, and get what you need to live and thrive as a student.",
    images: ["/og.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  category: "technology",
};

export const viewport: Viewport = {
  themeColor: "#F7F8F9",
  colorScheme: "light",
};

const organisationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Kova",
  legalName: site.legalName,
  url: site.url,
  logo: `${site.url}/brand/kova-logo-main.svg`,
  email: site.email,
  description: site.description,
  sameAs: [site.instagram, site.facebook],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Asaba",
    addressRegion: "Delta State",
    addressCountry: "NG",
  },
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Kova",
  url: site.url,
  inLanguage: "en-NG",
  publisher: { "@type": "Organization", name: site.legalName, url: site.url },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-NG" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.classList.add("js")`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organisationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
      </head>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        {children}
        <LaunchDialog />
        <PageMotion />
      </body>
    </html>
  );
}
