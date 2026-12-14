import { ArtworkMark } from "@/components/brand/ArtworkMark";
import { entityArtwork } from "@/content/brand";
import type { EntityId } from "@/content/site";
import { cn } from "@/lib/cn";

/**
 * Entity mark.
 *
 * Every entity now renders its supplied mark on a light plate: the traces carry
 * white or black canvases, so the plate keeps them legible in both themes. The
 * fallback stays typographic for any future entity without usable artwork.
 */
export function EntityMark({
  id,
  initials,
  accent,
  label,
  className,
}: {
  id?: EntityId;
  initials: string;
  accent: string;
  label: string;
  className?: string;
}) {
  const artwork = id ? entityArtwork[id] : undefined;

  if (artwork) {
    return (
      <span
        className={cn(
          "inline-grid size-14 shrink-0 place-items-center overflow-hidden rounded-xl border border-ink-900/10 p-1.5",
          className,
        )}
        style={{ backgroundColor: "var(--brand-plate)" }}
      >
        <ArtworkMark artwork={artwork} decorative className="size-full" />
      </span>
    );
  }

  return (
    <span
      className={cn(
        "inline-grid size-12 place-items-center rounded-xl border border-ink-900/10 text-sm font-semibold tracking-[0.12em] text-paper-50",
        className,
      )}
      style={{ backgroundColor: accent }}
      aria-hidden="true"
      title={label}
    >
      {initials}
    </span>
  );
}
