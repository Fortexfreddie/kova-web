"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

import { AppScreen } from "@/components/AppScreens";
import { Arrow, ArrowRight } from "@/components/Nav";
import { androidIntentUrl, parseSharePath } from "@/lib/share";
import { site } from "@/lib/site";

type Platform = "android" | "ios" | "other";

const screenByKind = {
  property: "explore",
  product: "market",
  agent: "trust",
  seller: "trust",
  invite: "trust",
} as const;

function detectPlatform(): Platform {
  const { userAgent, maxTouchPoints, platform } = navigator;

  if (/Android/i.test(userAgent)) return "android";
  if (
    /iPad|iPhone|iPod/i.test(userAgent) ||
    (platform === "MacIntel" && maxTouchPoints > 1)
  ) {
    return "ios";
  }

  return "other";
}

// The share target and platform only exist in the browser. Reading them through
// useSyncExternalStore keeps the static HTML and the hydrated page in sync
// without setting state inside an effect.
const subscribeToLocation = (onChange: () => void) => {
  window.addEventListener("popstate", onChange);
  return () => window.removeEventListener("popstate", onChange);
};
const getPathname = () => window.location.pathname;
const getServerPathname = () => "";
const subscribeToNothing = () => () => {};
const getServerPlatform = (): Platform => "other";

export function ShareLanding() {
  const pathname = useSyncExternalStore(
    subscribeToLocation,
    getPathname,
    getServerPathname,
  );
  const platform = useSyncExternalStore(
    subscribeToNothing,
    detectPlatform,
    getServerPlatform,
  );
  const [copied, setCopied] = useState(false);

  // `/share/` is the shared static route, not a share target of its own.
  const ready =
    pathname !== "" && pathname !== "/share" && pathname !== "/share/";
  const target = parseSharePath(pathname);

  useEffect(() => {
    if (!copied) return;

    const timer = window.setTimeout(() => setCopied(false), 2400);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const isAndroid = target !== null && platform === "android";

  const openHref = target
    ? platform === "android"
      ? androidIntentUrl(target)
      : "/#download"
    : ready
      ? "/"
      : "/#download";

  const openLabel = isAndroid
    ? "Open in the Kova app"
    : target || !ready
      ? "Get the Kova app"
      : "Browse Kova";

  const title = target
    ? `Open this ${target.label.toLowerCase()} in the Kova app.`
    : ready
      ? "This link is incomplete."
      : "Open this link in the Kova app.";

  const lede = target
    ? "The app opens the exact page that was shared, with its photos, price and details."
    : ready
      ? "Ask whoever sent it to share it again, or browse Kova for apartments, products and vendors."
      : "Kova links open straight to the apartment, product or showroom that was shared with you.";

  const note = target
    ? platform === "android"
      ? "If Kova doesn't open, copy the link and paste it into Chrome."
      : platform === "ios"
        ? "Kova is launching soon on iOS. Copy the link to open it in the app once it is installed."
        : "Kova is launching soon on Android and iOS. Copy the link to open it later."
    : ready
      ? null
      : "Kova is launching soon on Android and iOS.";

  async function copyLink() {
    const value = target?.url ?? `${site.shareOrigin}/`;

    try {
      await navigator.clipboard.writeText(value);
    } catch {
      // Clipboard access is blocked in some webviews. Fall back to a hidden
      // field so the button still works there.
      const field = document.createElement("textarea");
      field.value = value;
      field.setAttribute("readonly", "");
      field.style.position = "fixed";
      field.style.opacity = "0";
      document.body.appendChild(field);
      field.select();
      document.execCommand("copy");
      document.body.removeChild(field);
    }

    setCopied(true);
  }

  return (
    <section className="share" aria-labelledby="share-title">
      <div className="container share__grid">
        <div className="share__copy">
          <h1 className="display share__title" id="share-title">
            {title}
          </h1>

          <p className="share__lede">{lede}</p>

          <div className="share__actions">
            <a className="btn btn--brand" href={openHref}>
              {openLabel}
              {ready && !target ? <ArrowRight /> : <Arrow />}
            </a>

            {target ? (
              <button
                className="share__copy-link"
                type="button"
                onClick={copyLink}
              >
                {copied ? "Link copied" : "Copy link"}
              </button>
            ) : null}
          </div>

          {target ? (
            <p className="share__meta">
              {target.label} <span>#{target.id}</span>
            </p>
          ) : null}

          {note ? <p className="share__note">{note}</p> : null}

          <span className="share__sr" role="status" aria-live="polite">
            {copied ? "Link copied to clipboard." : ""}
          </span>
        </div>

        <div className="share__stage" aria-hidden="true">
          <AppScreen name={target ? screenByKind[target.kind] : "explore"} />
        </div>
      </div>
    </section>
  );
}
