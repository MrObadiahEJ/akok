import Link from "next/link";

import { localizedPath, locales, stripLocale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";
import { cn } from "@/lib/cn";

/**
 * Segmented EN/FR control. It receives the current pathname as a prop so the
 * component stays pure and testable; the header supplies it from the router.
 */
export function LocaleSwitcher({
  locale,
  pathname,
  labels,
  className,
  tone = "dark",
}: {
  locale: "en" | "fr";
  pathname: string;
  labels: Dictionary["nav"];
  className?: string;
  tone?: "dark" | "light";
}) {
  const route = stripLocale(pathname);

  return (
    <nav
      aria-label={labels.languageLabel}
      className={cn(
        "inline-flex items-center rounded-full border p-1",
        tone === "light"
          ? "border-paper-50/25 bg-paper-50/10"
          : "border-ink-900/15 bg-paper-100",
        className,
      )}
    >
      {locales.map((code) => {
        const isCurrent = code === locale;
        return (
          <Link
            key={code}
            href={localizedPath(code, route)}
            hrefLang={code}
            lang={code}
            aria-current={isCurrent ? "true" : undefined}
            aria-label={code === "en" ? labels.english : labels.french}
            className={cn(
              "rounded-full px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] transition-colors",
              isCurrent
                ? tone === "light"
                  ? "bg-paper-50 text-ink-950"
                  : "bg-ink-900 text-paper-50"
                : tone === "light"
                  ? "text-paper-200 hover:text-paper-50"
                  : "text-ink-600 hover:text-ink-900",
            )}
          >
            {code === "en" ? "EN" : "FR"}
          </Link>
        );
      })}
    </nav>
  );
}
