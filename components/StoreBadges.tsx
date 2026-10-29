type StoreBadgesProps = {
  className?: string;
  label?: string | null;
};

/**
 * Pre-launch store badges. The app is not listed yet, so these are static
 * (non-interactive) badges that use the real App Store and Google Play marks
 * instead of a fake "download" link.
 */
export function StoreBadges({
  className,
  label = "Launching soon on",
}: StoreBadgesProps) {
  return (
    <div className={`store-badges${className ? ` ${className}` : ""}`}>
      {label ? <p className="store-badges__label">{label}</p> : null}

      <div className="store-badges__row">
        <span className="store-badge" title="Kova is launching soon on the App Store">
          <AppleMark />
          <span className="store-badge__name">App Store</span>
        </span>

        <span className="store-badge" title="Kova is launching soon on Google Play">
          <PlayMark />
          <span className="store-badge__name">Google Play</span>
        </span>
      </div>
    </div>
  );
}

function AppleMark() {
  return (
    <svg
      className="store-badge__icon store-badge__icon--apple"
      viewBox="0 0 814 1000"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M788.1 340.9c-5.8 4.5-108.2 62.2-108.2 190.5 0 148.4 130.3 200.9 134.2 202.2-.6 3.2-20.7 71.9-68.7 141.9-42.8 61.6-87.5 123.1-155.5 123.1s-85.5-39.5-164-39.5c-76.5 0-103.7 40.8-165.9 40.8s-105.6-57-155.5-127C46.7 790.7 0 663 0 541.8c0-194.4 126.4-297.5 250.8-297.5 66.1 0 121.2 43.4 162.7 43.4 39.5 0 101.1-46 176.3-46 28.5 0 130.9 2.6 198.3 99.2zm-234-181.5c31.1-36.9 53.1-88.1 53.1-139.3 0-7.1-.6-14.3-1.9-20.1-50.6 1.9-110.8 33.7-147.1 75.8-28.5 32.4-55.1 83.6-55.1 135.5 0 7.8 1.3 15.6 1.9 18.1 3.2.6 8.4 1.3 13.6 1.3 45.4 0 102.5-30.4 135.5-71.3z" />
    </svg>
  );
}

function PlayMark() {
  return (
    <svg
      className="store-badge__icon store-badge__icon--play"
      viewBox="13 11.4 29.2 33"
      aria-hidden="true"
      focusable="false"
    >
      <path
        fill="#4285f4"
        d="m13.426 12.37c-.08533.31466-.13018.64425-.13018.98651v26.623c0 .34162.04432.67233.13072.98587l14.684-14.681-14.684-13.914"
      />
      <path
        fill="#34a853"
        d="m27.727 26.668 7.3473-7.3451-15.96-9.2534c-.58012-.34746-1.2572-.54799-1.9817-.54799-1.7734 0-3.2697 1.2068-3.7051 2.8447-.000534.0016-.000534.0027-.000534.0041l14.3 14.298"
      />
      <path
        fill="#fbbc04"
        d="m41.983 23.334-.0136-.0093-6.8982-3.999-7.7717 6.9156 7.7987 7.7977 6.8618-3.9592c1.203-.64945 2.0197-1.9177 2.0197-3.3802 0-1.452-.80571-2.7139-1.9968-3.3655"
      />
      <path
        fill="#ea4335"
        d="m27.622 25.899-14.194 15.066c.000534.0031.0016.0057.0021.0089.43532 1.636 1.9296 2.8406 3.703 2.8406.70892 0 1.3745-.19166 1.9453-.52812l.04533-.02656 15.978-9.22-7.479-8.141"
      />
    </svg>
  );
}
