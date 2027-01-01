import type { Media } from "../lib/media";

/** Responsive image, or an honest placeholder when the file isn't published. */
export default function MediaImage({
  media,
  sizes,
  eager = false,
}: {
  media: Media;
  sizes: string;
  eager?: boolean;
}): React.ReactElement {
  if (!media.files) {
    return (
      <span className="missing" role="img" aria-label={media.alt}>
        Image awaiting publication approval
      </span>
    );
  }
  const { width, height, sources } = media.files;
  return (
    // Static export: derivatives are pre-sized by scripts/media.mjs.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={sources.at(-1)?.src}
      srcSet={sources.map((s) => `${s.src} ${s.width}w`).join(", ")}
      sizes={sizes}
      width={width}
      height={height}
      alt={media.alt}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : undefined}
    />
  );
}
