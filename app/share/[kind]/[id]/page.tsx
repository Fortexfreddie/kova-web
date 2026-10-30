import type { Metadata } from "next";

import { ShareDetail } from "@/components/ShareDetail";
import { resolveShare } from "@/lib/share/data";
import { buildShareMetadata } from "@/lib/share/metadata";

export const dynamic = "force-dynamic";

type SharePageProps = {
  params: Promise<{ kind: string; id: string }>;
};

export async function generateMetadata({
  params,
}: SharePageProps): Promise<Metadata> {
  const { kind, id } = await params;
  return buildShareMetadata(await resolveShare(kind, id));
}

export default async function ShareDetailPage({ params }: SharePageProps) {
  const { kind, id } = await params;
  const share = await resolveShare(kind, id);

  return <ShareDetail share={share} />;
}
