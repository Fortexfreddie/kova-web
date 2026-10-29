import type { Metadata } from "next";
import Link from "next/link";

import { Arrow } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <>
      <Nav />
      <main className="notfound" id="main">
        <div className="container notfound__inner">
          <h1 className="display">
            This page doesn&apos;t exist.
          </h1>
          <p>
            The page you were looking for has moved, or never existed. The front
            door is still open.
          </p>
          <div className="notfound__actions">
            <Link className="btn btn--primary" href="/">
              Back to Kova
              <Arrow />
            </Link>
            <Link className="link-arrow" href="/#apartments">
              Browse apartments
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
