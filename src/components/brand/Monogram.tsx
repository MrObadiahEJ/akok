import { cn } from "@/lib/cn";

/**
 * The group monogram from the interface reference: a serif "A" in the gold
 * accent with a dark outline, inside the rounded-square plate. There is no
 * inner circle.
 *
 * The letterform is set in the display serif rather than traced, which keeps
 * the mark crisp at 32–48 px and consistent with the wordmark beside it. It is
 * decorative: the wordmark text always carries the accessible name.
 */
export function Monogram({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      aria-hidden="true"
      focusable="false"
      className={cn("block", className)}
    >
      <text
        x="24"
        y="35"
        textAnchor="middle"
        fill="currentColor"
        stroke="var(--color-ink-950)"
        strokeWidth="1.3"
        strokeLinejoin="round"
        paintOrder="stroke"
        fontSize="31"
        fontWeight="500"
        style={{ fontFamily: "var(--font-display)" }}
      >
        A
      </text>
    </svg>
  );
}
