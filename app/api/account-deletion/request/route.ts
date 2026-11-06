import {
  isJsonRequest,
  isSameOrigin,
  jsonError,
  jsonForbidden,
  jsonOk,
  requestDeletionCode,
} from "@/lib/account-deletion";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return jsonForbidden();
  if (!isJsonRequest(request)) return jsonError("INVALID_EMAIL");

  let email: unknown;

  try {
    const body = (await request.json()) as Record<string, unknown>;
    email = body.email;
  } catch {
    return jsonError("INVALID_EMAIL");
  }

  if (typeof email !== "string" || !email.trim()) {
    return jsonError("INVALID_EMAIL");
  }

  const result = await requestDeletionCode(email.trim());
  if (result.ok) return jsonOk();

  return jsonError(result.code);
}
