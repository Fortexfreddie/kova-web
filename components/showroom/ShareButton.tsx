"use client";

import { useState } from "react";
import { Icon } from "./Icons";
import styles from "./Showroom.module.css";

export function ShareButton({ url, title }: { url: string; title: string }) {
  const [message, setMessage] = useState("");
  async function share() {
    try {
      if (navigator.share) {
        await navigator.share({ title, url });
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(url);
        setMessage("Link copied");
      } else {
        setMessage(url);
      }
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") return;
      setMessage("Could not share. Copy the link from your address bar.");
    }
  }
  return (
    <div className={styles.shareControl}>
      <button type="button" onClick={share} className={styles.textButton}><Icon name="share" width="17" height="17" /> Share</button>
      <span className={styles.shareMessage} role="status">{message}</span>
    </div>
  );
}
