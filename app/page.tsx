import type { Metadata } from "next";

import { AskFirst } from "@/components/AskFirst";
import { Audience } from "@/components/Audience";
import { Download } from "@/components/Download";
import { FAQ } from "@/components/FAQ";
import { FindIt } from "@/components/FindIt";
import { Footer } from "@/components/Footer";
import { Fragments } from "@/components/Fragments";
import { FurnishIt } from "@/components/FurnishIt";
import { Hero } from "@/components/Hero";
import { Journey } from "@/components/Journey";
import { Nav } from "@/components/Nav";
import { Trust } from "@/components/Trust";
import { faqs, site } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  })),
};

const webPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Kova | Everything You Need Around Campus, In One Place",
  url: site.url,
  description: site.description,
  inLanguage: "en-NG",
  isPartOf: { "@type": "WebSite", url: site.url, name: "Kova" },
  about: {
    "@type": "Thing",
    name: "Student housing and campus marketplace in Nigeria",
  },
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />
      <Nav />
      <main id="main">
        <Hero />
        <Fragments />
        <Journey />
        <FindIt />
        <FurnishIt />
        <AskFirst />
        <Trust />
        <Audience />
        <Download />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
