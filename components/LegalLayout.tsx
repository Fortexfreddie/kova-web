import type { ReactNode } from "react";

import { Footer } from "@/components/Footer";
import { LegalToc } from "@/components/LegalToc";
import { Nav } from "@/components/Nav";

type TocItem = { id: string; label: string };

type LegalLayoutProps = {
  title: string;
  summary: string;
  updated: string;
  toc: TocItem[];
  children: ReactNode;
};

export function LegalLayout({
  title,
  summary,
  updated,
  toc,
  children,
}: LegalLayoutProps) {
  return (
    <>
      <Nav />
      <main id="main" className="legal">
        <div className="container">
          <header className="legal__head">
            <h1 className="display display--xl">{title}</h1>
            <p className="legal__summary">{summary}</p>
            <p className="legal__meta">
              Last updated {updated} · Kova Digital Market Limited
            </p>
          </header>

          <div className="legal__grid">
            <LegalToc items={toc} />

            <article className="legal__body">{children}</article>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
