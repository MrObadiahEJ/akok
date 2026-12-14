import Link from "next/link";
import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "brass" | "quiet" | "outlineLight" | "outlineBrass";

const base =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold tracking-wide transition-colors duration-200";

const variants: Record<Variant, string> = {
  primary:
    "bg-ink-900 text-paper-50 hover:bg-ink-800 dark:bg-brass-500 dark:text-ink-950 dark:hover:bg-brass-400",
  secondary:
    "border border-ink-900/20 bg-transparent text-ink-900 hover:border-ink-900/45 hover:bg-paper-100 dark:border-paper-50/25 dark:text-paper-50 dark:hover:border-paper-50/50 dark:hover:bg-paper-50/10",
  brass: "bg-brass-500 text-ink-950 hover:bg-brass-400",
  quiet:
    "text-ink-900 underline decoration-brass-500 decoration-2 underline-offset-4 hover:text-brass-700 dark:text-paper-50 dark:hover:text-brass-300",
  outlineLight:
    "border border-paper-50/30 text-paper-50 hover:border-paper-50/60 hover:bg-paper-50/10",
  outlineBrass:
    "border border-brass-500/50 text-brass-300 hover:border-brass-400 hover:bg-brass-500/10",
};

export type ButtonProps = {
  children: ReactNode;
  href?: string;
  variant?: Variant;
  className?: string;
  /** Set for a new tab; external links always receive the safe rel pair. */
  external?: boolean;
  type?: "button" | "submit";
  onClick?: () => void;
  disabled?: boolean;
  "aria-label"?: string;
};

export function Button({
  children,
  href,
  variant = "primary",
  className,
  external = false,
  type = "button",
  onClick,
  disabled,
  ...rest
}: ButtonProps) {
  const classes = cn(base, variants[variant], className);

  if (href) {
    const isInternal = href.startsWith("/") || href.startsWith("#");
    if (isInternal) {
      return (
        <Link href={href} className={classes} {...rest}>
          {children}
        </Link>
      );
    }
    return (
      <a
        href={href}
        className={classes}
        target={external ? "_blank" : undefined}
        rel={external ? "noreferrer noopener" : undefined}
        {...rest}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type={type}
      className={classes}
      onClick={onClick}
      disabled={disabled}
      {...rest}
    >
      {children}
    </button>
  );
}
