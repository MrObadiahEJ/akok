import { cn } from "@/lib/cn";

/**
 * Entity accent mark. As with `Wordmark`, this is a typographic placeholder
 * until the official entity artwork is supplied; it never imitates a logo.
 */
export function EntityMark({
  initials,
  accent,
  label,
  className,
}: {
  initials: string;
  accent: string;
  label: string;
  className?: string;
}) {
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
