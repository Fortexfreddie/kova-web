type PictureProps = {
  base: string;
  widths: number[];
  width: number;
  height: number;
  sizes: string;
  alt: string;
  className?: string;
  priority?: boolean;
};

export function Picture({
  base,
  widths,
  width,
  height,
  sizes,
  alt,
  className,
  priority = false,
}: PictureProps) {
  const largest = widths[widths.length - 1];

  return (
    <img
      className={className}
      src={`${base}-${largest}.webp`}
      srcSet={widths.map((w) => `${base}-${w}.webp ${w}w`).join(", ")}
      sizes={sizes}
      width={width}
      height={height}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      fetchPriority={priority ? "high" : undefined}
    />
  );
}
