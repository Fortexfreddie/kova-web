import Link from "next/link";
import type { ReactNode } from "react";
import { Icon } from "./Icons";
import styles from "./Showroom.module.css";

export function ListingShelf({ title, href, children }: { title: string; href: string; children: ReactNode }) {
  return (
    <section className={styles.categorySection} aria-label={title}>
      <Link href={href} prefetch={false} className={`${styles.categoryHeader} ${styles.categoryLink}`} aria-label={`View all ${title}`}>
        <h2>{title}</h2>
        <span className={styles.categoryArrow} aria-hidden="true"><Icon name="arrow-right" width="15" height="15" /></span>
      </Link>
      <div className={styles.shelf} tabIndex={0} role="region" aria-label={`${title} listings`}>{children}</div>
    </section>
  );
}
