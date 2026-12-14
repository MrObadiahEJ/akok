import { ArtworkMark } from "@/components/brand/ArtworkMark";
import { entityArtwork } from "@/content/brand";
import type { EntityId } from "@/content/site";
import { cn } from "@/lib/cn";

/**
 * Entity mark.
 *
 * If the client supplied a usable derivative, it renders on a paper plate (the
 * traces carry a light background). Otherwise the mark stays typographic:
 * `securite`'s trace loses the badge ring and its arched lettering is
 * illegible, so painting it beside clean type would look broken rather than
 * official.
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
          "inline-grid size-14 shrink-0 place-items-center overflow-hidden rounded-xl border border-ink-900/10 bg-paper-50 p-1.5",
          className,
        )}
        title={label}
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
