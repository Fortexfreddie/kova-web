"use client";

import { useCallback, useState } from "react";
import type { CSSProperties } from "react";
import type { ListingMedia } from "@/lib/share/data";
import { Icon } from "./Icons";
import styles from "./Showroom.module.css";

export function MediaGallery({ media, title }: { media: ListingMedia[]; title: string }) {
  const [active, setActive] = useState(0);
  const [failed, setFailed] = useState<string[]>([]);
  const [loaded, setLoaded] = useState<string[]>([]);
  const [dimensions, setDimensions] = useState<Record<string, { width: number; height: number }>>({});
  const selected = media[active];
  const unavailable = !selected || failed.includes(selected.url);
  const pending = !unavailable && !loaded.includes(selected.url);
  const size = selected ? dimensions[selected.url] : undefined;
  const markLoaded = useCallback((url: string, width: number, height: number) => {
    setLoaded((items) => items.includes(url) ? items : [...items, url]);
    if (width > 0 && height > 0) {
      setDimensions((items) => items[url]?.width === width && items[url]?.height === height
        ? items
        : { ...items, [url]: { width, height } });
    }
  }, []);
  const imageRef = useCallback((image: HTMLImageElement | null) => {
    if (image?.complete && image.naturalWidth > 0) {
      markLoaded(image.src, image.naturalWidth, image.naturalHeight);
    }
  }, [markLoaded]);
  const move = (direction: number) => setActive((index) => (index + direction + media.length) % media.length);

  return (
    <section className={styles.gallery} aria-label="Listing photos and videos">
      <div
        className={styles.mediaStage}
        aria-busy={pending}
        data-fitted={Boolean(size) && !unavailable}
        style={size ? { "--media-aspect": size.width / size.height } as CSSProperties : undefined}
      >
        {pending ? <div className={`${styles.imageShimmer} ${styles.skeleton}`} aria-hidden="true" /> : null}
        {unavailable ? (
          <div className={styles.galleryFallback} role="img" aria-label={`${title}: media unavailable`}>
            <img src="/brand/kova-logo-main.svg" alt="" width="115" height="28" />
            <span>{selected ? "This media couldn’t be loaded." : "No media available"}</span>
            {selected ? <button type="button" className={styles.textButton} onClick={() => setFailed((items) => items.filter((url) => url !== selected.url))}>Try again</button> : null}
          </div>
        ) : selected.type === "video" ? (
          <video data-capture-media key={selected.url} crossOrigin="anonymous" src={selected.url} controls playsInline preload="metadata" className={styles.heroMedia} aria-label={`${title}, video ${active + 1}`} onLoadedMetadata={(event) => markLoaded(selected.url, event.currentTarget.videoWidth, event.currentTarget.videoHeight)} onError={() => setFailed((items) => [...items, selected.url])} />
        ) : (
          <img data-capture-media ref={imageRef} key={selected.url} src={selected.url} alt={`${title}, photo ${active + 1}`} className={styles.heroMedia} decoding="async" fetchPriority="high" onLoad={(event) => markLoaded(selected.url, event.currentTarget.naturalWidth, event.currentTarget.naturalHeight)} onError={() => setFailed((items) => [...items, selected.url])} />
        )}
      </div>
      {media.length > 1 ? (
        <>
          <div className={styles.galleryNavigation}>
            <button type="button" className={styles.roundButton} onClick={() => move(-1)} aria-label="Previous media"><Icon name="chevron-left" width="16" height="16" /></button>
            <p aria-live="polite">{active + 1} <span>/ {media.length}</span></p>
            <button type="button" className={styles.roundButton} onClick={() => move(1)} aria-label="Next media"><Icon name="chevron-right" width="16" height="16" /></button>
          </div>
          <div className={styles.thumbnails} aria-label="Choose media">
            {media.map((item, index) => <button key={item.url} type="button" onClick={() => setActive(index)} className={`${styles.thumbnail} ${active === index ? styles.thumbnailActive : ""}`} aria-label={`View ${item.type === "video" ? "video" : "photo"} ${index + 1}`} aria-pressed={active === index}>
              {item.type === "video" ? <Icon name="play" width="21" height="21" /> : failed.includes(item.url) ? <span>{index + 1}</span> : <img src={item.url} alt="" loading="lazy" onError={() => setFailed((items) => [...items, item.url])} />}
            </button>)}
          </div>
        </>
      ) : null}
    </section>
  );
}
