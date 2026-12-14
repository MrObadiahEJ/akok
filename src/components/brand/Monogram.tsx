import { cn } from "@/lib/cn";

/**
 * The group monogram from the interface reference: a fine circular ring around
 * a serif "A". It is drawn in `currentColor`, so the surrounding plate decides
 * whether the mark reads gold on navy or brass on cream.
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
      <circle
        cx="24"
        cy="24"
        r="20.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.1"
        opacity="0.55"
      />
      <text
        x="24"
        y="34"
        textAnchor="middle"
        fill="currentColor"
        fontSize="27"
        fontWeight="500"
        style={{ fontFamily: "var(--font-display)" }}
      >
        A
      </text>
    </svg>
  );
}
