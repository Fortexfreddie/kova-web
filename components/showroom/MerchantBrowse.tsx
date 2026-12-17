import Link from "next/link";
import { Suspense } from "react";

import { ShareAppLinks } from "@/components/ShareAppLinks";
import type { ResolvedMerchantShare } from "@/lib/share/data";
import { showroomCategoryPath, showroomPath, showroomSearchPath, type ShowroomQuery } from "@/lib/share/navigation";
import { Icon } from "./Icons";
import { ListingsSkeleton } from "./LoadingSkeletons";
import { MerchantListings } from "./MerchantListings";
import { SearchScreen } from "./SearchScreen";
import { ShowroomShell } from "./ShowroomShell";
import styles from "./Showroom.module.css";

type BrowseProps = { merchant: ResolvedMerchantShare; query: ShowroomQuery; category?: string | null };

export function MerchantSearch({ merchant, query, category }: BrowseProps) {
  const name = merchant.handle || merchant.title;
  const backHref = category ? showroomCategoryPath(merchant.kind, merchant.id, category) : showroomPath(merchant.kind, merchant.id);
  const action = showroomSearchPath(merchant.kind, merchant.id);
  return (
    <>
      <ShareAppLinks appUrl={merchant.appUrl} />
      <SearchScreen key={`${action}:${category ?? ""}`} name={name} category={category} action={action} backHref={backHref} query={query.q} itemLabel={merchant.eyebrow === "Agent" ? "properties" : merchant.eyebrow === "Seller" ? "products" : "listings"}>
        {query.q ? (
          <Suspense key={`${category}:${query.q}:${query.page}`} fallback={<ListingsSkeleton search searchStatus />}>
            <MerchantListings merchant={merchant} query={query} view="search" category={category} />
          </Suspense>
        ) : null}
      </SearchScreen>
    </>
  );
}

export function MerchantCategory({ merchant, query, category }: BrowseProps & { category: string }) {
  const name = merchant.handle || merchant.title;
  const backHref = showroomPath(merchant.kind, merchant.id);
  return (
    <ShowroomShell name={name} backHref={backHref} headerContent={
      <div className={styles.browseTools}>
        <Link href={backHref} prefetch={false} className={styles.browseMerchant}>{name}</Link>
        <Link href={showroomSearchPath(merchant.kind, merchant.id, undefined, category)} prefetch={false} className={styles.iconLink} aria-label={`Search in ${category}`}><Icon name="search" width="23" height="23" /></Link>
      </div>
    }>
      <ShareAppLinks appUrl={merchant.appUrl} />
      <section className={`${styles.catalogue} ${styles.browseContent}`} aria-labelledby="category-title">
        <div className={styles.browseHeading}>
          <h1 id="category-title" className={styles.browseTitle}>{category}</h1>
          <p>Browse this category from {name}.</p>
        </div>
        <Suspense key={`${category}:${query.page}`} fallback={<ListingsSkeleton search />}>
          <MerchantListings merchant={merchant} query={{ ...query, q: "" }} view="category" category={category} />
        </Suspense>
      </section>
    </ShowroomShell>
  );
}
