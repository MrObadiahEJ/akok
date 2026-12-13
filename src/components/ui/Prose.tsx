import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

export function Prose({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "space-y-5 text-base leading-relaxed text-ink-700",
        "[&_a]:underline [&_a]:decoration-brass-500 [&_a]:decoration-2 [&_a]:underline-offset-4",
        "[&_h3]:mt-8 [&_h3]:font-display [&_h3]:text-xl [&_h3]:text-ink-900",
        className,
      )}
    >
      {children}
    </div>
  );
}
