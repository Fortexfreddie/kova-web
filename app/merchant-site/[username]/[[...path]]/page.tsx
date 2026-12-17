import type { Metadata } from "next";
import { headers } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { cache } from "react";

import { ShareDetail } from "@/components/ShareDetail";
import { MerchantCategory, MerchantSearch } from "@/components/showroom/MerchantBrowse";
import { MerchantShowroom } from "@/components/showroom/MerchantShowroom";
import { PostDetail } from "@/components/showroom/PostDetail";
import { ShowroomShell } from "@/components/showroom/ShowroomShell";
import styles from "@/components/showroom/Showroom.module.css";
import { findMerchantByUsername, resolveShare, type MerchantUsernameResolution } from "@/lib/share/data";
import { buildShareMetadata } from "@/lib/share/metadata";
import { parseShowroomCategory, parseShowroomQuery, showroomSearchPath, type ShareSearchParams } from "@/lib/share/navigation";
import { MERCHANT_SUBDOMAIN_ROOT, merchantSubdomainUsername, merchantUsernameFromHost, parseMerchantSubdomainPage, type MerchantSubdomainPage } from "@/lib/share/subdomains";
import { site } from "@/lib/site";

export const dynamic = "force-dynamic";

type SubdomainPageProps = {
  params: Promise<{ username: string; path?: string[] }>;
  searchParams: Promise<ShareSearchParams>;
};
type UnavailableUsername = Extract<MerchantUsernameResolution, { status: "unavailable" }>;

// Render-scoped memoisation keeps metadata + page from counting a post twice.
// Lookup and profile data are deliberately not cached across requests.
const loadSubdomainShare = cache(async (username: string, kind: "showroom" | "product" | "property" | "post", id: string) => {
  if (merchantUsernameFromHost((await headers()).get("host")) !== username) notFound();
  const merchant = await findMerchantByUsername(username);
  if (merchant.status !== "ok") return merchant;
  const share = await resolveShare(kind, kind === "showroom" ? merchant.id : id);
  if (share.status === "ok") {
    if (share.entity === "post" && share.merchantId !== merchant.id) notFound();
    if (share.entity === "merchant" && merchantSubdomainUsername(share.handle?.slice(1)) !== username) {
      return { status: "unavailable", reason: "not_found" } as const;
    }
  }
  return { status: "resolved", share } as const;
});

function pageRoute(path?: string[]): MerchantSubdomainPage {
  const route = parseMerchantSubdomainPage(path);
  if (!route) notFound();
  return route;
}

export async function generateMetadata({ params }: SubdomainPageProps): Promise<Metadata> {
  const { username, path } = await params;
  const route = pageRoute(path);
  const result = await loadSubdomainShare(username, route.view === "post" ? route.kind : "showroom", route.view === "post" ? route.id : "");
  if (result.status === "unavailable") {
    return buildShareMetadata({ status: "unavailable", kind: "showroom", id: username,
      canonicalUrl: `https://${username}.${MERCHANT_SUBDOMAIN_ROOT}/`,
      reason: result.reason === "ambiguous" ? "not_found" : result.reason });
  }
  const metadata = buildShareMetadata(result.share);
  if (result.share.status !== "ok" || route.view === "showroom" || route.view === "post") return metadata;
  const name = result.share.handle || result.share.title;
  const title = route.view === "search" ? `Search ${name} · Kova` : `${route.category} · ${name} · Kova`;
  return { ...metadata, title: { absolute: title } };
}

export default async function MerchantSubdomainPage({ params, searchParams }: SubdomainPageProps) {
  const { username, path } = await params;
  const route = pageRoute(path);
  const [result, paramsQuery] = await Promise.all([
    loadSubdomainShare(username, route.view === "post" ? route.kind : "showroom", route.view === "post" ? route.id : ""),
    searchParams,
  ]);
  if (result.status === "unavailable") return <UnavailableShowroom reason={result.reason} />;
  const share = result.share;
  if (share.status !== "ok") return <ShareDetail share={share} />;
  if (share.entity === "post") {
    return <PostDetail post={share} from={typeof paramsQuery.from === "string" ? paramsQuery.from : undefined} basePath="/" />;
  }
  const query = parseShowroomQuery(paramsQuery);
  if (route.view === "search") {
    return <MerchantSearch merchant={share} query={query} category={parseShowroomCategory(paramsQuery.category)} basePath="/" />;
  }
  if (route.view === "category") return <MerchantCategory merchant={share} query={query} category={route.category} basePath="/" />;
  if (query.q) redirect(showroomSearchPath(share.kind, share.id, query, undefined, "/"));
  return <MerchantShowroom merchant={share} query={query} basePath="/" />;
}

function UnavailableShowroom({ reason }: { reason: UnavailableUsername["reason"] }) {
  const copy = reason === "error"
    ? { title: "We couldn’t load this showroom.", detail: "Please try again in a moment." }
    : reason === "ambiguous"
      ? { title: "This showroom address isn’t available yet.", detail: "More than one merchant uses this username. Use their original Kova share link for now." }
      : { title: "Showroom not found.", detail: "Check the username in the address, or ask the merchant for their Kova share link." };
  return <ShowroomShell>
    <section className={`${styles.catalogue} ${styles.unavailableContent}`}>
      <div className={`${styles.emptyState} ${styles.unavailableState}`}>
        <h1>{copy.title}</h1><p>{copy.detail}</p>
        {reason === "error" ? <a href="" className={styles.secondaryButton}>Try again</a> : <a href={site.url} className={styles.secondaryButton}>Go to Kova</a>}
      </div>
    </section>
  </ShowroomShell>;
}
