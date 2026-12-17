import { isSafeShareId, isShareKind, type ShareKind } from "@/lib/share";

export type ShowroomQuery = { page: number; q: string };
export type ShareSearchParams = Record<string, string | string[] | undefined>;

export function parseShowroomQuery(params: ShareSearchParams): ShowroomQuery {
  const page = typeof params.page === "string" ? Number(params.page) : 1;
  return {
    page: Number.isSafeInteger(page) && page > 0 ? Math.min(page, 10000) : 1,
    q: typeof params.q === "string" ? params.q.trim().slice(0, 120) : "",
  };
}

export function showroomPath(kind: ShareKind, id: string, query?: ShowroomQuery): string {
  const path = `/share/${kind}/${encodeURIComponent(id)}/`;
  const params = new URLSearchParams();
  if (query?.q) params.set("q", query.q);
  if (query && query.page > 1) params.set("page", String(query.page));
  return params.size ? `${path}?${params}` : path;
}

/** Only return to a validated local merchant route, never an arbitrary URL. */
export function showroomReturnPath(value: unknown, merchantId: string | null): string | null {
  if (typeof value !== "string" || !merchantId || value.length > 1000) return null;
  try {
    const url = new URL(value, "https://www.kovadml.com");
    if (url.origin !== "https://www.kovadml.com" || !value.startsWith("/share/")) return null;
    const segments = url.pathname.split("/").filter(Boolean);
    if (segments.length !== 3 || segments[0] !== "share") return null;
    const [, kind, id] = segments;
    if (!isShareKind(kind) || !["agent", "seller", "showroom", "invite"].includes(kind)) return null;
    if (!isSafeShareId(id) || id !== merchantId) return null;
    return showroomPath(kind, id, parseShowroomQuery(Object.fromEntries(url.searchParams)));
  } catch {
    return null;
  }
}
