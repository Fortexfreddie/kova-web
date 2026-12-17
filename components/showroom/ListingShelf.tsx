"use client";

import { useRef } from "react";
import type { ReactNode } from "react";
import { Icon } from "./Icons";
import styles from "./Showroom.module.css";

export function ListingShelf({ title, count, children }: { title: string; count: number; children: ReactNode }) {
  const rail = useRef<HTMLDivElement>(null);
  function scroll(direction: number) {
    const element = rail.current;
    if (!element) return;
    element.scrollBy({ left: element.clientWidth * 0.8 * direction, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }
  return (
    <section className={styles.categorySection} aria-label={title}>
      <div className={styles.categoryHeader}>
        <h2>{title}</h2>
        {count > 2 ? <div className={styles.railControls}>
          <button type="button" className={styles.roundButton} onClick={() => scroll(-1)} aria-label={`Scroll ${title} left`}><Icon name="chevron-left" width="16" height="16" /></button>
          <button type="button" className={styles.roundButton} onClick={() => scroll(1)} aria-label={`Scroll ${title} right`}><Icon name="chevron-right" width="16" height="16" /></button>
        </div> : null}
      </div>
      <div ref={rail} className={styles.shelf} tabIndex={0} role="region" aria-label={`${title} listings`}>{children}</div>
    </section>
  );
}
