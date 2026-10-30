import { ImageResponse } from "next/og";

import { resolveShare } from "@/lib/share/data";
import { ogFallbackResponse, shareOgElement } from "@/lib/share/og";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const CACHE_CONTROL =
  "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ kind: string; id: string }> },
) {
  const { kind, id } = await params;
  const share = await resolveShare(kind, id);

  if (share.status !== "ok" || !share.image) {
    return ogFallbackResponse();
  }

  try {
    return new ImageResponse(shareOgElement(share), {
      width: 1200,
      height: 630,
      headers: { "Cache-Control": CACHE_CONTROL },
    });
  } catch {
    return ogFallbackResponse();
  }
}
