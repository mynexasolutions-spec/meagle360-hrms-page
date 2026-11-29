// Responsive <img> served from ImageKit: ImageKit resizes per width (tr=w-N) and
// picks the best format for the browser, so phones download a small file.

const WIDTHS = [480, 768, 1024, 1440];

export function ikUrl(src: string, width?: number) {
  return width ? `${src}?tr=w-${width}` : src;
}

export function IkImage({
  src,
  alt,
  width,
  height,
  sizes,
  className,
  priority = false,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  sizes: string;
  className?: string;
  priority?: boolean;
}) {
  const widths = WIDTHS.filter((w) => w <= width);
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={ikUrl(src, Math.min(1024, width))}
      srcSet={widths.map((w) => `${ikUrl(src, w)} ${w}w`).join(", ")}
      sizes={sizes}
      alt={alt}
      width={width}
      height={height}
      className={className}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      {...(priority ? { fetchPriority: "high" as const } : {})}
    />
  );
}
