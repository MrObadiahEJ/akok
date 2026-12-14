import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

export function Card({
  children,
  className,
  as = "div",
  accent,
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "article" | "li";
  accent?: string;
}) {
  const Tag = as;

  return (
    <Tag
      className={cn(
        "relative rounded-[var(--radius-card)] border border-ink-900/10 bg-paper-50 p-6 shadow-[var(--shadow-lift)]",
        className,
      )}
      style={
        accent
          ? ({ "--entity-accent": accent } as React.CSSProperties)
          : undefined
      }
    >
      {children}
    </Tag>
  );
}
