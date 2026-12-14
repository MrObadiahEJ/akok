import type { EntityId } from "@/content/site";
import { cn } from "@/lib/cn";

/**
 * Entity glyphs used on the entity cards: a roof for real estate, a checked
 * shield for security, a heart for the foundation.
 *
 * They are single-stroke line icons drawn on a 24×24 grid and coloured by the
 * surrounding plate. The accessible label lives on the card, so the icon is
 * always decorative here.
 */
export function EntityIcon({
  id,
  className,
}: {
  id: EntityId;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={cn("block size-6", className)}
    >
      {id === "immobilier" ? (
        <>
          <path d="M4 10.5 12 4l8 6.5" />
          <path d="M6 9.5V20h12V9.5" />
          <path d="M10 20v-5h4v5" />
        </>
      ) : null}
      {id === "securite" ? (
        <>
          <path d="M12 3.5 19 6v5.3c0 4.3-2.9 7.4-7 9.2-4.1-1.8-7-4.9-7-9.2V6l7-2.5Z" />
          <path d="m8.7 11.8 2.2 2.2 4.4-4.6" />
        </>
      ) : null}
      {id === "foundation" ? (
        <path d="M12 19.5s-6.8-4.1-6.8-9.1A3.9 3.9 0 0 1 12 7.6a3.9 3.9 0 0 1 6.8 2.8c0 5-6.8 9.1-6.8 9.1Z" />
      ) : null}
    </svg>
  );
}
