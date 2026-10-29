import type { Metadata } from "next";

import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { ShareLanding } from "@/components/ShareLanding";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Open this Kova link",
  description:
    "Open the Kova link you were sent to see the apartment, product or showroom that was shared with you.",
  robots: {
    index: false,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "en_NG",
    url: `${site.shareOrigin}/share/`,
    siteName: "Kova",
    title: "Open this Kova link",
    description:
      "Open the Kova link you were sent to see the apartment, product or showroom that was shared with you.",
    images: [
      {
        url: `${site.shareOrigin}/og.jpg`,
        width: 1200,
        height: 630,
        alt: "Kova — everything you need around campus, in one place.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Open this Kova link",
    description:
      "Open the Kova link you were sent to see the apartment, product or showroom that was shared with you.",
    images: [`${site.shareOrigin}/og.jpg`],
  },
};

export default function SharePage() {
  return (
    <>
      <Nav />
      <main id="main">
        <ShareLanding />
      </main>
      <Footer />
    </>
  );
}
