import Link from "next/link";
import type { ReactNode } from "react";

import { Icon } from "./Icons";
import styles from "./Showroom.module.css";

export function ShowroomShell({ children, backHref, backLabel = "Back to showroom", name, pendingBack = false }: {
  children: ReactNode;
  backHref?: string;
  backLabel?: string;
  name?: string;
  pendingBack?: boolean;
}) {
  return (
    <div className={styles.shell}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          {backHref ? (
            <Link href={backHref} prefetch={false} className={styles.backLink}>
              <Icon name="arrow-left" /><span>{backLabel}</span>
            </Link>
          ) : pendingBack ? (
            <span className={styles.backLink} aria-hidden="true">
              <Icon name="arrow-left" />
              <span className={`${styles.skeleton} ${styles.loadingBack}`} />
            </span>
          ) : (
            <Link href="/" aria-label="Kova home" className={styles.brand}>
              <img src="/brand/kova-logo-main.svg" alt="Kova" width="102" height="24" />
            </Link>
          )}
          {backHref || pendingBack ? (
            <Link href="/" aria-label="Kova home" className={styles.brand}>
              <img src="/brand/kova-logo-main.svg" alt="Kova" width="88" height="21" />
            </Link>
          ) : (
            <Link href="/#download" className={styles.headerApp}>Discover Kova <Icon name="arrow-right" width="15" height="15" /></Link>
          )}
        </div>
      </header>
      <main id="main" className={styles.main}>{children}</main>
      <footer className={styles.footer}>
        <span>{name || "Kova showroom"}</span>
        <Link href="/" className={styles.powered}>Powered by <img src="/brand/kova-logo-main.svg" alt="Kova" width="55" height="13" /></Link>
        <div className={styles.footerLinks}><Link href="/privacy/">Privacy</Link><Link href="/terms/">Terms</Link></div>
      </footer>
    </div>
  );
}
