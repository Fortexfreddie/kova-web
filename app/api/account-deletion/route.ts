import {
  NO_STORE_HEADERS,
  deleteAccount,
  isSameOrigin,
  jsonError,
  jsonForbidden,
} from "@/lib/account-deletion";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function DELETE(request: Request) {
  if (!isSameOrigin(request)) return jsonForbidden();

  const header = request.headers.get("authorization") ?? "";
  const token = header.startsWith("Bearer ") ? header.slice(7).trim() : "";

  if (!token) return jsonError("SESSION_EXPIRED");

  const result = await deleteAccount(token);
  if (!result.ok) return jsonError(result.code);

  return new Response(null, { status: 204, headers: NO_STORE_HEADERS });
}
