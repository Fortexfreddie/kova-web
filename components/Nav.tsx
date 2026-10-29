"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { StoreBadges } from "@/components/StoreBadges";
import { nav } from "@/lib/site";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const dialog = document.getElementById(
      "mobile-menu",
    ) as HTMLDialogElement | null;
    if (!dialog) return;
    if (menuOpen && !dialog.open) dialog.showModal();
    if (!menuOpen && dialog.open) dialog.close();
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header" data-scrolled={scrolled}>
      <div className="container nav">
        <Link className="nav__brand" href="/#top" aria-label="Kova home">
          <img src="/brand/kova-logo-main.svg" alt="Kova" width="118" height="27" />
        </Link>

        <nav className="nav__links" aria-label="Primary">
          {nav.map((item) => (
            <Link className="nav__link" href={item.href} key={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="nav__right">
          <Link className="btn btn--brand nav__cta" href="/#download">
            Get the app
            <Arrow />
          </Link>
          <button
            className="nav__menu-btn"
            type="button"
            aria-label="Open navigation"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen(true)}
          >
            <svg width="18" height="14" viewBox="0 0 18 14" fill="none" aria-hidden="true">
              <path
                d="M1 1h16M1 7h16M1 13h16"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      </div>

      <dialog
        className="mobile-menu"
        id="mobile-menu"
        aria-label="Site navigation"
        onClose={() => setMenuOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeMenu();
        }}
      >
        <div className="mobile-menu__inner">
          <div className="mobile-menu__top">
            <Link href="/#top" onClick={closeMenu} aria-label="Kova home">
              <img src="/brand/kova-logo-main.svg" alt="Kova" width="105" height="24" />
            </Link>
            <button
              className="mobile-menu__close"
              type="button"
              aria-label="Close navigation"
              onClick={closeMenu}
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                <path
                  d="M2.5 2.5l13 13M15.5 2.5l-13 13"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>

          <nav className="mobile-menu__links" aria-label="Mobile">
            {nav.map((item) => (
              <Link
                className="mobile-menu__link"
                href={item.href}
                key={item.href}
                onClick={closeMenu}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="mobile-menu__footer">
            <Link
              className="btn btn--brand"
              href="/#download"
              onClick={closeMenu}
            >
              Get the app
              <Arrow />
            </Link>
            <StoreBadges className="mobile-menu__badges" />
          </div>
        </div>
      </dialog>
    </header>
  );
}

export function Arrow() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path d="M2.5 9.5L9.5 2.5M9.5 2.5H4M9.5 2.5V8" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

export function ArrowRight() {
  return (
    <svg width="14" height="10" viewBox="0 0 14 10" fill="none" aria-hidden="true">
      <path d="M1 5h12M9 1l4 4-4 4" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

export function Chevron({ direction }: { direction: "left" | "right" }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d={direction === "left" ? "M10 2.5 4.5 8l5.5 5.5" : "M6 2.5 11.5 8 6 13.5"}
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
