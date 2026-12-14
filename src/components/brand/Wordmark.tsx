import Link from "next/link";

import { Monogram } from "@/components/brand/Monogram";
import { cn } from "@/lib/cn";

/**
 * Group lockup from the client's interface reference: the gold monogram on a
 * framed navy plate, followed by a two-line wordmark.
 *
 * "AKOK" stays in the paper colour and "GROUP" in gold, while the city line
 * sits under the name in wide-tracked capitals. The link keeps a single
 * accessible name, so screen readers hear "AKOK GROUP" once instead of the
 * three stacked fragments.
 */
export function Wordmark({
  label = "AKOK GROUP",
  href,
  tone = "dark",
  subtitle,
  className,
}: {
  label?: string;
  href?: string;
  tone?: "dark" | "light";
  subtitle?: string;
  className?: string;
}) {
  const content = (
    <>
      <span
        className={cn(
          "grid size-11 shrink-0 place-items-center rounded-xl border sm:size-12",
          tone === "light"
            ? "border-brass-500/45 bg-ink-950/40 text-brass-400"
            : "border-brass-600/40 bg-paper-100 text-brass-600",
        )}
      >
        <Monogram className="size-8" />
      </span>
      <span className="flex flex-col">
        <span
          className={cn(
            "font-display text-[0.95rem] leading-none tracking-tight whitespace-nowrap sm:text-[1.15rem]",
            tone === "light" ? "text-paper-50" : "text-ink-900",
          )}
        >
          {label.split(" ").map((word, index) => (
            <span key={word + index}>
              {index > 0 ? " " : null}
              <span className={index > 0 ? "text-brass-400" : undefined}>
                {word}
              </span>
            </span>
          ))}
        </span>
        {subtitle ? (
          <span
            className={cn(
              "mt-1.5 text-[0.5rem] font-medium uppercase tracking-[0.26em] max-[359px]:hidden sm:text-[0.55rem]",
              tone === "light" ? "text-brass-300/80" : "text-ink-500",
            )}
          >
            {subtitle}
          </span>
        ) : null}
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
