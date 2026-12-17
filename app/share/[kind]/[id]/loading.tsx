"use client";

import { useParams, usePathname } from "next/navigation";
import { SharePageSkeleton } from "@/components/showroom/LoadingSkeletons";

export default function LoadingSharePage() {
  // loading.tsx receives no props. Read the destination route, not the page
  // we're leaving, so showroom -> post navigation never shows a profile loader.
  const { kind, category } = useParams<{ kind: string; category?: string }>();
  const pathname = usePathname();
  const view = category ? "category" : pathname.endsWith("/search/") || pathname.endsWith("/search") ? "search" : undefined;
  return <SharePageSkeleton kind={kind} view={view} />;
}
