import { isSafeShareId, isShareKind, type ShareKind } from "@/lib/share";

export type ShowroomQuery = { page: number; q: string };
export type ShareSearchParams = Record<string, string | string[] | undefined>;

export function isMerchantShareKind(value: string): value is Extract<ShareKind, "agent" | "seller" | "showroom" | "invite"> {
  return ["agent", "seller", "showroom", "invite"].includes(value);
}

export function parseShowroomCategory(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const category = value.trim().replace(/\s+/g, " ");
  return category && category.length <= 120 && ![".", ".."].includes(category) && !/[\u0000-\u001f\u007f]/.test(value) ? category : null;
}

/** Decode a category URL segment once before using it as a label or filter. */
export function parseShowroomCategorySegment(value: unknown): string | null {
  if (typeof value !== "string") return null;
  try {
    return parseShowroomCategory(decodeURIComponent(value));
  } catch {
    return null;
  }
}

export function parseShowroomQuery(params: ShareSearchParams): ShowroomQuery {
  const page = typeof params.page === "string" ? Number(params.page) : 1;
  return {
    page: Number.isSafeInteger(page) && page > 0 ? Math.min(page, 10000) : 1,
    q: typeof params.q === "string" ? params.q.trim().slice(0, 120) : "",
  };
}

export function showroomPath(kind: ShareKind, id: string, query?: ShowroomQuery, basePath?: "/"): string {
  const path = basePath ?? `/share/${kind}/${encodeURIComponent(id)}/`;
  const params = new URLSearchParams();
  if (query?.q) params.set("q", query.q);
  if (query && query.page > 1) params.set("page", String(query.page));
  return params.size ? `${path}?${params}` : path;
}

export function showroomSearchPath(kind: ShareKind, id: string, query?: ShowroomQuery, category?: string | null, basePath?: "/"): string {
  const params = new URLSearchParams();
  if (category) params.set("category", category);
  if (query?.q) params.set("q", query.q);
  if (query && query.page > 1) params.set("page", String(query.page));
  const path = `${showroomPath(kind, id, undefined, basePath)}search/`;
  return params.size ? `${path}?${params}` : path;
}

export function showroomCategoryPath(kind: ShareKind, id: string, category: string, page = 1, basePath?: "/"): string {
  const path = `${showroomPath(kind, id, undefined, basePath)}category/${encodeURIComponent(category)}/`;
  return page > 1 ? `${path}?page=${page}` : path;
}

/** Only return to a validated local merchant route, never an arbitrary URL. */
export function showroomReturnPath(value: unknown, merchantId: string | null, basePath?: "/"): string | null {
  if (typeof value !== "string" || !merchantId || value.length > 1000) return null;
  try {
    const url = new URL(value, "https://www.kovadml.com");
    if (url.origin !== "https://www.kovadml.com" || !value.startsWith("/share/")) return null;
    const segments = url.pathname.split("/").filter(Boolean);
    if (segments[0] !== "share") return null;
    const [, kind, id] = segments;
    if (!isShareKind(kind) || !isMerchantShareKind(kind)) return null;
    if (!isSafeShareId(id) || id !== merchantId) return null;
    const query = parseShowroomQuery(Object.fromEntries(url.searchParams));
    if (segments.length === 3) return showroomPath(kind, id, query, basePath);
    if (segments.length === 4 && segments[3] === "search") {
      return showroomSearchPath(kind, id, query, parseShowroomCategory(url.searchParams.get("category")), basePath);
    }
    if (segments.length === 5 && segments[3] === "category") {
      const category = parseShowroomCategorySegment(segments[4]);
      return category ? showroomCategoryPath(kind, id, category, query.page, basePath) : null;
    }
    return null;
  } catch {
    return null;
  }
}
