import { site } from "@/lib/site";

/**
 * Share links are the public links the Flutter app shares into WhatsApp,
 * Instagram and the rest. They always live on `www.kovadml.com` so Android
 * App Links can hand them to the installed app.
 *
 * Format: https://www.kovadml.com/share/<kind>/<id>
 */
export const shareKinds = [
  "property",
  "product",
  "agent",
  "seller",
  "showroom",
  "invite",
] as const;

export type ShareKind = (typeof shareKinds)[number];

export type ShareTarget = {
  kind: ShareKind;
  id: string;
  label: string;
  /** The matching go_router location in the Flutter app. */
  appPath: string;
  /** The canonical web link shared from the app. */
  url: string;
};

const kindLabels: Record<ShareKind, string> = {
  property: "Apartment listing",
  product: "Marketplace item",
  agent: "Agent showroom",
  seller: "Seller showroom",
  showroom: "Showroom",
  invite: "Kova invite",
};

const appPaths: Record<ShareKind, (id: string) => string> = {
  property: (id) => `/property/${id}`,
  product: (id) => `/product/${id}`,
  agent: (id) => `/agent/${id}`,
  seller: (id) => `/seller/${id}`,
  // The app shares a generic showroom link today. Merchant type decides the
  // route: PROPERTY -> /agent/:id, PRODUCT -> /seller/:id. Resolve the type
  // from the id before routing; prefer the typed agent/seller links when known.
  showroom: () => "/explore",
  // Invites do not carry enough information to pick a showroom yet. The
  // Flutter app can resolve the merchant role from the id before routing.
  invite: () => "/explore",
};

// UUIDs, numeric ids and simple slugs are all accepted. Keep this strict so a
// malformed link cannot be reflected back into the page.
const safeId = /^[A-Za-z0-9_-]{1,128}$/;

export function isShareKind(value: string): value is ShareKind {
  return (shareKinds as readonly string[]).includes(value);
}

export function shareUrl(kind: ShareKind, id: string): string {
  return `${site.shareOrigin}/share/${kind}/${encodeURIComponent(id)}`;
}

export function parseSharePath(pathname: string): ShareTarget | null {
  const segments = pathname.replace(/\/+$/, "").split("/").filter(Boolean);

  if (segments.length !== 3 || segments[0] !== "share") return null;

  const [, kind, rawId] = segments;
  if (!isShareKind(kind)) return null;

  let id: string;
  try {
    id = decodeURIComponent(rawId);
  } catch {
    return null;
  }

  if (!safeId.test(id)) return null;

  return {
    kind,
    id,
    label: kindLabels[kind],
    appPath: appPaths[kind](id),
    url: shareUrl(kind, id),
  };
}

/**
 * Explicit Android intent so the "Open in the app" button still works when a
 * link is opened inside a webview or when App Links have not been verified
 * yet. Falls back to the launch band if the app is not installed.
 */
export function androidIntentUrl(target: ShareTarget): string {
  const { host, pathname } = new URL(target.url);
  const fallback = encodeURIComponent(`${site.shareOrigin}/#download`);

  return `intent://${host}${pathname}#Intent;scheme=https;package=${site.androidPackage};S.browser_fallback_url=${fallback};end`;
}
