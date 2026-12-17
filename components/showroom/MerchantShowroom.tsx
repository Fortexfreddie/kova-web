import Link from "next/link";
import { Suspense } from "react";

import { ShareAppLinks } from "@/components/ShareAppLinks";
import { getMerchantPosts, type MerchantPost, type ResolvedMerchantShare } from "@/lib/share/data";
import { showroomPath, type ShowroomQuery } from "@/lib/share/navigation";
import { AppHandoff } from "./AppHandoff";
import { Icon } from "./Icons";
import { ListingImage } from "./ListingImage";
import { ListingShelf } from "./ListingShelf";
import { ShareButton } from "./ShareButton";
import { ShowroomShell } from "./ShowroomShell";
import { ListingsSkeleton } from "./LoadingSkeletons";
import styles from "./Showroom.module.css";

export function MerchantShowroom({ merchant, query }: { merchant: ResolvedMerchantShare; query: ShowroomQuery }) {
  const path = showroomPath(merchant.kind, merchant.id);
  const displayName = merchant.handle?.replace(/^@/, "") || merchant.title;
  const stats = merchant.facts.filter((fact) => ["Posts", "Followers", "Deals", "Rating"].includes(fact.label));
  const initials = merchant.title.split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase();
  const badge = merchant.verifiedType ? `/brand/verified-${merchant.verifiedType}.svg` : null;

  return (
    <ShowroomShell name={displayName}>
      <ShareAppLinks appUrl={merchant.appUrl} />
      <section className={styles.profile} aria-labelledby="showroom-name">
        <div className={styles.profileTools}>
          <a href="#showroom-search" className={styles.roundButton} aria-label={`Search ${displayName}`}><Icon name="search" /></a>
          <ShareButton url={merchant.canonicalUrl} title={`${displayName} on Kova`} />
        </div>
        <div className={styles.avatar}>
          <ListingImage src={merchant.image?.url ?? null} alt={merchant.title} avatar initials={initials} eager />
          {badge ? <img className={styles.verifiedBadge} src={badge} alt={`${merchant.verifiedType === "gold" ? "Gold" : "Blue"} verified merchant`} width="25" height="25" /> : null}
        </div>
        <h1 id="showroom-name" className={styles.profileName}>{displayName}</h1>
        <p className={styles.profileCategory}>{merchant.category || merchant.eyebrow}</p>
        <details className={styles.profileDetails}>
          <summary>About this {merchant.eyebrow === "Agent" ? "agent" : "seller"}<Icon name="chevron-right" width="13" height="13" /></summary>
          <div className={styles.profileDetailsBody}>
            <p>{merchant.title}{merchant.handle ? <span> {merchant.handle}</span> : null}</p>
            <dl className={styles.profileStats}>{stats.map((stat) => <div key={stat.label}><dt>{stat.label}</dt><dd>{stat.value}</dd></div>)}</dl>
          </div>
        </details>
      </section>

      <section className={styles.catalogue} aria-label="Showroom listings">
        <div className={styles.catalogueTop}>
          <h2 className={styles.catalogueTitle}>{query.q ? "Search listings" : "Listings"}</h2>
          <form action={path} method="get" className={styles.searchForm} role="search">
            <Icon name="search" width="18" height="18" />
            <label className={styles.srOnly} htmlFor="showroom-search">Search this showroom</label>
            <input id="showroom-search" type="search" name="q" defaultValue={query.q} placeholder={merchant.eyebrow === "Agent" ? "Search properties" : "Search this showroom"} maxLength={120} />
            <button type="submit" className={styles.searchSubmit} aria-label="Search listings"><Icon name="arrow-right" width="17" height="17" /></button>
          </form>
        </div>
        <Suspense key={`${query.page}:${query.q}`} fallback={<ListingsSkeleton search={Boolean(query.q)} />}>
          <MerchantListings merchant={merchant} query={query} />
        </Suspense>
      </section>
      <div className={styles.handoffWrap}><AppHandoff appUrl={merchant.appUrl} /></div>
    </ShowroomShell>
  );
}

async function MerchantListings({ merchant, query }: { merchant: ResolvedMerchantShare; query: ShowroomQuery }) {
  const result = await getMerchantPosts(merchant.id, query.page, query.q);
  const basePath = showroomPath(merchant.kind, merchant.id);
  const returnPath = showroomPath(merchant.kind, merchant.id, query);
  if (result.status !== "ok") return <div className={styles.emptyState}><h2>We couldn’t load the listings.</h2><p>The showroom is here, but its listings aren’t loading right now.</p><a href={returnPath} className={styles.secondaryButton}>Try again</a></div>;
  const groups = new Map<string, MerchantPost[]>();
  for (const post of result.posts) {
    const category = post.category || (post.type === "PROPERTY" ? "Properties" : "Products");
    groups.set(category, [...(groups.get(category) ?? []), post]);
  }
  return (
    <>
      {query.q ? <div className={styles.searchStatus}><p>Search results for <strong>“{query.q}”</strong></p><Link href={basePath} prefetch={false}>Clear search <Icon name="close" width="13" height="13" /></Link></div> : null}
      {result.posts.length === 0 ? <div className={styles.emptyState}><h2>{query.q ? "Nothing matched that search." : query.page > 1 ? "You’ve reached the end." : "No listings yet."}</h2><p>{query.q ? "Try a different name or browse the showroom." : query.page > 1 ? "Head back to the first page to keep browsing." : "There are no listings in this showroom yet. Check back soon."}</p>{query.q || query.page > 1 ? <Link href={basePath} prefetch={false} className={styles.secondaryButton}>Browse showroom</Link> : null}</div> : query.q ? (
        <div className={styles.listingGrid}>{result.posts.map((post) => <ListingCard key={post.id} post={post} returnPath={returnPath} />)}</div>
      ) : (
        <div className={styles.categorySections}>{Array.from(groups).map(([name, posts]) => <ListingShelf key={name} title={name} count={posts.length}>{posts.map((post) => <ListingCard key={post.id} post={post} returnPath={returnPath} />)}</ListingShelf>)}</div>
      )}
      {query.page > 1 || result.hasNext ? <nav className={styles.pagination} aria-label="Listing pages">
        {query.page > 1 ? <Link href={showroomPath(merchant.kind, merchant.id, { ...query, page: query.page - 1 })} prefetch={false} className={styles.secondaryButton}><Icon name="arrow-left" width="16" height="16" /> Previous</Link> : <span />}
        <span>Page {query.page}</span>
        {result.hasNext ? <Link href={showroomPath(merchant.kind, merchant.id, { ...query, page: query.page + 1 })} prefetch={false} className={styles.secondaryButton}>Next <Icon name="arrow-right" width="16" height="16" /></Link> : <span />}
      </nav> : null}
    </>
  );
}

function ListingCard({ post, returnPath }: { post: MerchantPost; returnPath: string }) {
  const kind = post.type === "PROPERTY" ? "property" : "product";
  const href = `${showroomPath(kind, post.id)}?from=${encodeURIComponent(returnPath)}`;
  const image = post.media.find((media) => media.type === "image");
  const hasVideo = post.media.some((media) => media.type === "video");
  return (
    <Link href={href} prefetch={false} className={styles.listingCard}>
      <div className={styles.cardMedia}>
        <ListingImage src={image?.url ?? null} alt={post.title} />
        {hasVideo ? <span className={styles.videoBadge}><Icon name="play" width="11" height="11" /> Video</span> : null}
        {post.type === "PRODUCT" && post.quantity !== null && post.quantity <= 0 ? <span className={styles.unavailableBadge}>Unavailable</span> : null}
      </div>
      <div className={styles.cardBody}>
        <h3>{post.title}</h3>
        {post.price ? <p className={styles.cardPrice}>{post.price}{post.period ? <span> {post.period}</span> : null}</p> : null}
        <p className={styles.cardMeta}>{post.type === "PROPERTY" ? [post.listingType, post.location].filter(Boolean).join(" · ") : [post.condition, post.location].filter(Boolean).join(" · ")}</p>
      </div>
    </Link>
  );
}
