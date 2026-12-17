"use client";

import { useParams } from "next/navigation";
import { SharePageSkeleton } from "@/components/showroom/LoadingSkeletons";

export default function LoadingSharePage() {
  // loading.tsx receives no props. Read the destination route, not the page
  // we're leaving, so showroom -> post navigation never shows a profile loader.
  const { kind } = useParams<{ kind: string }>();
  return <SharePageSkeleton kind={kind} />;
}
