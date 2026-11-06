import {
  isJsonRequest,
  isSameOrigin,
  jsonError,
  jsonForbidden,
  jsonOk,
  verifyDeletionCode,
} from "@/lib/account-deletion";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return jsonForbidden();
  if (!isJsonRequest(request)) return jsonError("INVALID_CODE");

  let email: unknown;
  let otp: unknown;

  try {
    const body = (await request.json()) as Record<string, unknown>;
    email = body.email;
    otp = body.otp;
  } catch {
    return jsonError("INVALID_CODE");
  }

  if (typeof email !== "string" || !email.trim()) {
    return jsonError("INVALID_CODE");
  }
  if (typeof otp !== "string" || !/^[0-9]{4}$/.test(otp.trim())) {
    return jsonError("INVALID_CODE");
  }

  const result = await verifyDeletionCode(email.trim(), otp.trim());
  if (!result.ok) return jsonError(result.code);

  return jsonOk({ token: result.token });
}
