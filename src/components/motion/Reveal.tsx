"use client";

import { useEffect, useRef, type ReactNode } from "react";

import { cn } from "@/lib/cn";

/**
 * Reveal a block once, when it first enters the viewport.
 *
 * Accessibility contract:
 * - the server render is fully visible (no `data-reveal`, no inline styles), so
 *   a visitor without JavaScript, a crawler or a print job sees the content;
 * - the pending state is applied on mount, only when an IntersectionObserver
 *   exists and the visitor has not asked for reduced motion;
 * - a 1.2 s failsafe reveals everything if no callback ever arrives;
 * - `prefers-reduced-motion` is handled in CSS as well, so even a pending
 *   element becomes visible without transition.
 *
 * The animation touches only `opacity` and `translate`; nothing changes size or
 * position in flow.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  /** Stagger in milliseconds, applied through a CSS custom property. */
  delay?: number;
  as?: "div" | "section" | "li" | "article" | "ol" | "ul";
}) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const reduced = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)",
    )?.matches;
    if (reduced || typeof IntersectionObserver === "undefined") {
      node.dataset.reveal = "visible";
      return;
    }

    node.dataset.reveal = "pending";
    const failsafe = window.setTimeout(() => {
      node.dataset.reveal = "visible";
    }, 1200);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          node.dataset.reveal = "visible";
          window.clearTimeout(failsafe);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.15 },
    );
    observer.observe(node);

    return () => {
      window.clearTimeout(failsafe);
      observer.disconnect();
    };
  }, []);

  return (
    <Tag
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ref={ref as any}
      className={cn("reveal", className)}
      style={delay ? { "--reveal-delay": `${delay}ms` } as React.CSSProperties : undefined}
    >
      {children}
    </Tag>
  );
}
