"use client";

import { useSyncExternalStore } from "react";

import { AppScreen } from "@/components/AppScreens";
import { Arrow, ArrowRight } from "@/components/Nav";
import { androidIntentUrl, parseSharePath } from "@/lib/share";

type Platform = "android" | "ios" | "other";

const screenByKind = {
  property: "explore",
  product: "market",
  agent: "trust",
  seller: "trust",
  showroom: "trust",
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

  // `/share/` is the shared static route, not a share target of its own.
  const ready =
    pathname !== "" && pathname !== "/share" && pathname !== "/share/";
  const target = parseSharePath(pathname);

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
          </div>
        </div>

        <div className="share__stage" aria-hidden="true">
          <AppScreen name={target ? screenByKind[target.kind] : "explore"} />
        </div>
      </div>
    </section>
  );
}
