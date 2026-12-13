import Link from "next/link";

import { cn } from "@/lib/cn";

/**
 * Typographic wordmark. The client's logo artwork is not in the repository
 * yet, so this deliberately renders text and a letter mark instead of an
 * image: redrawing a supplied logo is outside the brand rules in the brief.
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
        aria-hidden="true"
        className={cn(
          "grid size-10 shrink-0 place-items-center rounded-lg border text-sm font-semibold tracking-tight",
          tone === "light"
            ? "border-paper-50/25 bg-paper-50/10 text-brass-300"
            : "border-ink-900/15 bg-ink-900 text-brass-300",
        )}
      >
        AK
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
