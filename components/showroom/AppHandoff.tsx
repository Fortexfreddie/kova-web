"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { androidIntentUrlFor } from "@/lib/share";
import { Icon } from "./Icons";
import styles from "./Showroom.module.css";

const subscribe = () => () => {};
const getPlatform = () => /Android/i.test(navigator.userAgent);
const getServerPlatform = () => false;

export function AppHandoff({ appUrl, compact = false }: { appUrl: string; compact?: boolean }) {
  const android = useSyncExternalStore(subscribe, getPlatform, getServerPlatform);
  return (
    <aside className={compact ? styles.appCompact : styles.appBanner} aria-label="Continue in Kova">
      <div>
        <p className={styles.appTitle}>{compact ? "Continue with this listing in Kova." : "Connect with this merchant in Kova."}</p>
        <p className={styles.appNote}>Chat and payments happen in the app. Launching soon on iOS and Android.</p>
      </div>
      {android ? (
        <a href={androidIntentUrlFor(appUrl)} className={styles.primaryButton}>Open in Kova <Icon name="arrow-right" width="17" height="17" /></a>
      ) : (
        <Link href="/#download" className={styles.primaryButton}>Get the Kova app <Icon name="arrow-right" width="17" height="17" /></Link>
      )}
    </aside>
  );
}
