import { isSafeShareId } from "@/lib/share";
import { parseShowroomCategorySegment } from "@/lib/share/navigation";

export const MERCHANT_SUBDOMAIN_ROOT = "kovadml.com";
export const MERCHANT_SUBDOMAIN_ROUTE = "/merchant-site";

// Infrastructure and first-party product hosts must never become showrooms.
const reserved = new Set([
  "www", "api", "minio", "admin", "app", "apps", "auth", "assets", "cdn",
  "static", "media", "mail", "email", "smtp", "imap", "pop", "webmail",
  "support", "help", "docs", "status", "dev", "staging", "preview", "test",
  "localhost", "ns1", "ns2", "ftp", "autoconfig", "autodiscover",
]);

/** A username must already fit a single DNS label; never invent a lossy slug. */
export function merchantSubdomainUsername(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const username = value.trim().toLowerCase();
  return /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(username)
    && !username.startsWith("xn--") && !reserved.has(username)
    ? username : null;
}

/** Read the actual Host, not a caller-supplied forwarded-host header. */
export function merchantUsernameFromHost(host: string | null, allowLocalhost = process.env.NODE_ENV !== "production"): string | null {
  if (!host || !/^[a-z0-9.-]+(?::[0-9]{1,5})?$/i.test(host)) return null;
  const hostname = host.toLowerCase().replace(/:[0-9]+$/, "").replace(/\.$/, "");
  const roots = allowLocalhost ? [MERCHANT_SUBDOMAIN_ROOT, "localhost"] : [MERCHANT_SUBDOMAIN_ROOT];
  for (const root of roots) {
    if (hostname.endsWith(`.${root}`)) {
      return merchantSubdomainUsername(hostname.slice(0, -(root.length + 1)));
    }
  }
  return null;
}

export type MerchantSubdomainPage =
  | { view: "showroom" }
  | { view: "search" }
  | { view: "category"; category: string }
  | { view: "post"; kind: "product" | "property" | "post"; id: string };

export function parseMerchantSubdomainPage(path: string[] = []): MerchantSubdomainPage | null {
  if (path.length === 0) return { view: "showroom" };
  if (path.length === 1 && path[0] === "search") return { view: "search" };
  if (path.length === 2 && path[0] === "category") {
    const category = parseShowroomCategorySegment(path[1]);
    return category ? { view: "category", category } : null;
  }
  if (path.length === 3 && path[0] === "share"
    && (path[1] === "product" || path[1] === "property" || path[1] === "post")
    && isSafeShareId(path[2])) {
    return { view: "post", kind: path[1], id: path[2] };
  }
  return null;
}

/** Only page routes are rewritten. APIs, media, legal pages and assets stay put. */
export function merchantSubdomainRewrite(host: string | null, pathname: string, allowLocalhost = process.env.NODE_ENV !== "production"): string | null {
  const username = merchantUsernameFromHost(host, allowLocalhost);
  if (!username) return null;
  if (pathname === "/" || /^\/search\/?$/.test(pathname)
    || /^\/category\/[^/]+\/?$/.test(pathname)
    || /^\/share\/(?:product|property|post)\/[^/]+\/?$/.test(pathname)) {
    return `${MERCHANT_SUBDOMAIN_ROUTE}/${username}${pathname}`;
  }
  return null;
}
