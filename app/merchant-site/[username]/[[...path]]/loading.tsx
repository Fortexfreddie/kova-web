"use client";

import { useParams } from "next/navigation";

import { SharePageSkeleton } from "@/components/showroom/LoadingSkeletons";
import { parseMerchantSubdomainPage } from "@/lib/share/subdomains";

export default function MerchantSubdomainLoading() {
  const { path } = useParams<{ path?: string[] }>();
  const route = parseMerchantSubdomainPage(path);
  return <SharePageSkeleton kind={route?.view === "post" ? route.kind : "showroom"} view={route?.view === "search" || route?.view === "category" ? route.view : undefined} />;
}
