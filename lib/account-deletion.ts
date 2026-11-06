/**
 * Account deletion transport for the website.
 *
 * The browser talks to same-origin route handlers. Those handlers forward to
 * the Kova API with the deployment's server-side base URL, and set the `purpose`
 * value and bearer header themselves, so the browser never chooses them.
 */

export type DeletionErrorCode =
  | "INVALID_EMAIL"
  | "INVALID_CODE"
  | "SESSION_EXPIRED"
  | "RATE_LIMITED"
  | "UNAVAILABLE"
  | "UNKNOWN";

export type RequestResult = { ok: true } | { ok: false; code: DeletionErrorCode };
export type VerifyResult =
  | { ok: true; token: string }
  | { ok: false; code: DeletionErrorCode };
export type DeleteResult = { ok: true } | { ok: false; code: DeletionErrorCode };

const DEFAULT_API_BASE = "https://api.kovadml.com/api/v1";
const API_TIMEOUT_MS = 5000;

export const API_BASE = (
  process.env.KOVA_API_BASE_URL?.trim() || DEFAULT_API_BASE
).replace(/\/+$/, "");

export const NO_STORE_HEADERS = { "Cache-Control": "no-store" };

const STATUS_BY_CODE: Record<DeletionErrorCode, number> = {
  INVALID_EMAIL: 400,
  INVALID_CODE: 401,
  SESSION_EXPIRED: 401,
  RATE_LIMITED: 429,
  UNAVAILABLE: 503,
  UNKNOWN: 502,
};

export function statusFor(code: DeletionErrorCode): number {
  return STATUS_BY_CODE[code];
}

export function jsonError(code: DeletionErrorCode): Response {
  return Response.json(
    { code },
    { status: statusFor(code), headers: NO_STORE_HEADERS },
  );
}

export function jsonOk(body: Record<string, unknown> = {}): Response {
  return Response.json({ ok: true, ...body }, { headers: NO_STORE_HEADERS });
}

export function jsonForbidden(): Response {
  return Response.json(
    { code: "UNKNOWN" },
    { status: 403, headers: NO_STORE_HEADERS },
  );
}

export function isJsonRequest(request: Request): boolean {
  const type = (request.headers.get("content-type") ?? "")
    .split(";")[0]
    .trim()
    .toLowerCase();
  return type === "application/json";
}

/**
 * The flow is same-origin only. Browsers that omit `Origin` on same-origin
 * requests are allowed; anything from another host is refused.
 */
export function isSameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true;

  try {
    return new URL(origin).host === new URL(request.url).host;
  } catch {
    return false;
  }
}

type ApiOutcome =
  | { kind: "empty" }
  | { kind: "body"; body: unknown }
  | { kind: "status"; status: number };

type ApiRequest = {
  method: "POST" | "DELETE";
  body?: string;
  headers?: Record<string, string>;
};

async function callApi(path: string, request: ApiRequest): Promise<ApiOutcome> {
  let response: Response;

  try {
    response = await fetch(`${API_BASE}${path}`, {
      method: request.method,
      body: request.body,
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        ...request.headers,
      },
      signal: AbortSignal.timeout(API_TIMEOUT_MS),
      cache: "no-store",
    });
  } catch {
    return { kind: "status", status: 0 };
  }

  if (!response.ok) return { kind: "status", status: response.status };

  const text = await response.text();
  if (!text) return { kind: "empty" };

  try {
    return { kind: "body", body: JSON.parse(text) as unknown };
  } catch {
    return { kind: "status", status: 502 };
  }
}

function readDeletionToken(body: unknown): string | null {
  if (typeof body !== "object" || body === null) return null;
  const token = (body as Record<string, unknown>).deletion_token;
  return typeof token === "string" && token.length > 0 ? token : null;
}

export async function requestDeletionCode(
  email: string,
): Promise<RequestResult> {
  const outcome = await callApi("/auth/request-account-deletion", {
    method: "POST",
    body: JSON.stringify({ email }),
  });

  if (outcome.kind === "empty" || outcome.kind === "body") return { ok: true };
  if (outcome.status === 0 || outcome.status === 503) {
    return { ok: false, code: "UNAVAILABLE" };
  }
  if (outcome.status === 400) return { ok: false, code: "INVALID_EMAIL" };
  if (outcome.status === 429) return { ok: false, code: "RATE_LIMITED" };
  return { ok: false, code: "UNKNOWN" };
}

export async function verifyDeletionCode(
  email: string,
  otp: string,
): Promise<VerifyResult> {
  const outcome = await callApi("/auth/verify/otp", {
    method: "POST",
    body: JSON.stringify({ email, otp, purpose: "ACCOUNT DELETION" }),
  });

  if (outcome.kind === "body") {
    const token = readDeletionToken(outcome.body);
    return token ? { ok: true, token } : { ok: false, code: "UNKNOWN" };
  }
  if (outcome.kind === "empty") return { ok: false, code: "UNKNOWN" };
  if (outcome.status === 0 || outcome.status === 503) {
    return { ok: false, code: "UNAVAILABLE" };
  }
  if (outcome.status === 400 || outcome.status === 401 || outcome.status === 404 || outcome.status === 422) {
    return { ok: false, code: "INVALID_CODE" };
  }
  if (outcome.status === 429) return { ok: false, code: "RATE_LIMITED" };
  return { ok: false, code: "UNKNOWN" };
}

export async function deleteAccount(token: string): Promise<DeleteResult> {
  const outcome = await callApi("/users/user", {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });

  if (outcome.kind === "empty" || outcome.kind === "body") return { ok: true };
  if (outcome.status === 0 || outcome.status === 503) {
    return { ok: false, code: "UNAVAILABLE" };
  }
  if (outcome.status === 401 || outcome.status === 403) {
    return { ok: false, code: "SESSION_EXPIRED" };
  }
  return { ok: false, code: "UNKNOWN" };
}
