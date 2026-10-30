"use client";

import { useState } from "react";

type ShareImageProps = {
  src: string | null;
  alt: string;
  initials: string;
  hasVideo: boolean;
  variant?: "media" | "profile";
};

/**
 * The server verifies media before rendering, but a storage object can still
 * disappear between the HEAD check and the browser request. Keep a branded
 * fallback in that case instead of showing a broken image.
 */
export function ShareImage({
  src,
  alt,
  initials,
  hasVideo,
  variant = "media",
}: ShareImageProps) {
  const [failed, setFailed] = useState(false);
  const isProfile = variant === "profile";

  if (src && !failed) {
    return (
      <img
        className={
          isProfile ? "share-profile__avatar-img" : "share-detail__photo"
        }
        src={src}
        alt={alt}
        loading="eager"
        decoding="async"
        onError={() => setFailed(true)}
      />
    );
  }

  if (isProfile) {
    return (
      <span className="share-profile__initials" aria-label={alt} role="img">
        {initials || "K"}
      </span>
    );
  }

  return (
    <div className="share-detail__fallback" role="img" aria-label={alt}>
      <img
        src="/brand/kova-logo-main.svg"
        alt=""
        width="150"
        height="34"
        aria-hidden="true"
      />
      <span className="share-detail__fallback-note">
        {hasVideo ? "Video only" : "No photo available"}
      </span>
    </div>
  );
}
