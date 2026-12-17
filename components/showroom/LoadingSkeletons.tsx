import { ShowroomShell } from "./ShowroomShell";
import styles from "./Showroom.module.css";

function Line({ size = "body" }: { size?: "body" | "short" | "title" | "price" }) {
  const sizes = {
    body: styles.loadingLine,
    short: styles.loadingLineShort,
    title: styles.loadingLineTitle,
    price: styles.loadingLinePrice,
  };
  return <div className={`${styles.skeleton} ${sizes[size]}`} />;
}

function CardPlaceholders() {
  return Array.from({ length: 4 }, (_, index) => (
    <div key={index} className={styles.listingCard}>
      <div className={`${styles.cardMedia} ${styles.skeleton}`} />
      <div className={styles.cardBody}>
        <Line />
        <Line size="short" />
        <Line />
      </div>
    </div>
  ));
}

export function ListingsSkeleton({ search = false }: { search?: boolean }) {
  return (
    <div role="status" aria-label="Loading listings">
      <span className={styles.srOnly}>Loading listings</span>
      <div aria-hidden="true">
        {search ? (
          <div className={styles.listingGrid}><CardPlaceholders /></div>
        ) : (
          <div className={styles.categorySections}>
            {[0, 1].map((row) => (
              <div key={row} className={styles.categorySection}>
                <div className={styles.categoryHeader}><Line size="short" /></div>
                <div className={styles.shelf}><CardPlaceholders /></div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function MerchantPageSkeleton() {
  return (
    <ShowroomShell>
      <div role="status" aria-label="Loading showroom" data-loading-screen="showroom">
        <span className={styles.srOnly}>Loading showroom</span>
        <div aria-hidden="true">
          <div className={styles.profile}>
            <div className={styles.profileTools} />
            <div className={`${styles.avatar} ${styles.skeleton}`} />
            <div className={styles.loadingIdentity}>
              <Line size="title" /><Line size="short" /><Line size="short" />
            </div>
          </div>
          <div className={styles.catalogue}>
            <div className={styles.catalogueTop}>
              <Line size="title" />
              <div className={`${styles.searchForm} ${styles.skeleton}`} />
            </div>
          </div>
        </div>
        <div className={styles.catalogue}><ListingsSkeleton /></div>
      </div>
    </ShowroomShell>
  );
}

function PostPageSkeleton({ property }: { property: boolean }) {
  return (
    <ShowroomShell pendingBack>
      <div role="status" aria-label="Loading listing details" data-loading-screen="post">
        <span className={styles.srOnly}>Loading listing details</span>
        <div className={styles.detailLayout} aria-hidden="true">
          <div className={styles.gallery}>
            <div className={`${styles.mediaStage} ${styles.skeleton}`} />
            <div className={styles.thumbnails}>
              {[0, 1, 2].map((index) => (
                <div key={index} className={`${styles.thumbnail} ${styles.skeleton}`} />
              ))}
            </div>
          </div>
          <div className={styles.detailSheet}>
            <div className={styles.detailTopline}><Line size="short" /></div>
            <Line size="title" />
            <div className={styles.loadingSection}>
              <Line size="price" /><Line size="short" />
            </div>
            <div className={styles.loadingSection}>
              <Line size="short" /><Line /><Line /><Line /><Line />
            </div>
            <div className={`${styles.infoGrid} ${property ? styles.feeGrid : ""}`}>
              {Array.from({ length: property ? 3 : 2 }, (_, index) => (
                <div key={index}><Line size="short" /><Line /></div>
              ))}
            </div>
            <div className={styles.loadingSection}>
              <Line /><Line size="short" />
              <div className={`${styles.skeleton} ${styles.loadingButton}`} />
            </div>
          </div>
        </div>
      </div>
    </ShowroomShell>
  );
}

export function SharePageSkeleton({ kind }: { kind: string }) {
  if (kind === "product" || kind === "property" || kind === "post") {
    return <PostPageSkeleton property={kind === "property"} />;
  }
  if (["seller", "agent", "showroom", "invite"].includes(kind)) {
    return <MerchantPageSkeleton />;
  }
  return (
    <ShowroomShell>
      <div className={styles.catalogue} role="status" aria-label="Loading Kova link">
        <span className={styles.srOnly}>Loading Kova link</span>
        <div className={styles.loadingSection} aria-hidden="true"><Line size="title" /><Line /></div>
      </div>
    </ShowroomShell>
  );
}
