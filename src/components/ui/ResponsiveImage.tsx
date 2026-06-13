type ResponsiveImageProps = {
  src: string;
  alt: string;
  className?: string;
  loading?: "eager" | "lazy";
  fetchPriority?: "high" | "low" | "auto";
  sizes: string;
  width?: number;
  height?: number;
  srcSet?: string;
};

export function ResponsiveImage({
  src,
  alt,
  className,
  loading = "lazy",
  fetchPriority,
  sizes,
  width,
  height,
  srcSet,
}: ResponsiveImageProps) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      srcSet={srcSet}
      sizes={sizes}
      alt={alt}
      width={width}
      height={height}
      loading={loading}
      fetchPriority={fetchPriority}
      decoding="async"
      className={className}
    />
  );
}
