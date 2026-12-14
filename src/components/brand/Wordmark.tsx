import Link from "next/link";

import { ArtworkMark } from "@/components/brand/ArtworkMark";
import { groupMark } from "@/content/brand";
import { cn } from "@/lib/cn";

/**
 * Group lockup: the client's emblem next to the typographic wordmark.
 *
 * The emblem is decorative here (the wordmark text carries the name), so it is
 * hidden from assistive technology and the link keeps a single accessible name.
 * On the dark footer the emblem sits on a paper plate: the traced mark is dark
 * navy and would otherwise merge into the background.
 */
export function Wordmark({
  label = "AKOK GROUP",
  href,
  tone = "dark",
  className,
}: {
  label?: string;
  href?: string;
  tone?: "dark" | "light";
  className?: string;
}) {
  const content = (
    <>
      <span
        className={cn(
          "grid size-12 shrink-0 place-items-center overflow-hidden rounded-xl",
          tone === "light"
            ? "bg-paper-50 ring-1 ring-paper-50/20"
            : "bg-paper-50 ring-1 ring-ink-900/10",
        )}
      >
        <ArtworkMark
          artwork={groupMark}
          decorative
          priority
          className="size-9"
        />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-lg tracking-tight",
            tone === "light" ? "text-paper-50" : "text-ink-900",
          )}
        >
          {label}
        </span>
        <span
          className={cn(
            "mt-1 text-[0.625rem] font-semibold uppercase tracking-[0.22em]",
            tone === "light" ? "text-paper-200/70" : "text-ink-500",
          )}
        >
          Group
        </span>
      </span>
    </>
  );

  const classes = cn("inline-flex items-center gap-3", className);

  if (href) {
    return (
      <Link href={href} className={classes} aria-label={label}>
        {content}
      </Link>
    );
  }

  return <span className={classes}>{content}</span>;
}
