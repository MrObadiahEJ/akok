import { withBasePath } from "@/i18n/config";
import { cn } from "@/lib/cn";
import type { BrandArtwork } from "@/content/brand";

/**
 * A client-supplied mark rendered at a known size.
 *
 * Intrinsic `width`/`height` prevent layout shift; `loading="lazy"` keeps marks
 * below the fold out of the critical path. `decorative` hides the image from
 * assistive technology when adjacent text already names the entity, which is the
 * normal case in this interface.
 */
export function ArtworkMark({
  artwork,
  alt,
  decorative = true,
  priority = false,
  className,
}: {
  artwork: BrandArtwork;
  alt?: string;
  decorative?: boolean;
  priority?: boolean;
  className?: string;
}) {
  return (
    <img
      src={withBasePath(artwork.src)}
      width={artwork.width}
      height={artwork.height}
      alt={decorative ? "" : (alt ?? "")}
      aria-hidden={decorative ? "true" : undefined}
      loading={priority ? undefined : "lazy"}
      decoding="async"
      data-brand-mark
      className={cn(
        "block h-auto max-w-none shrink-0 object-contain",
        artwork.circular && "rounded-full",
        className,
      )}
      style={{ width: artwork.displaySize, height: "auto" }}
    />
  );
}
