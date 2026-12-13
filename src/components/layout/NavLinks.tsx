import Link from "next/link";

import { localizedPath } from "@/i18n/config";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";
import { cn } from "@/lib/cn";
import { routes } from "@/content/site";

export type NavItem = { href: string; label: string };

export function navItems(locale: Locale, labels: Dictionary["nav"]): NavItem[] {
  return [
    { href: localizedPath(locale, routes.home), label: labels.home },
    { href: localizedPath(locale, routes.about), label: labels.about },
    {
      href: localizedPath(locale, routes.immobilier),
      label: labels.immobilierShort,
    },
    { href: localizedPath(locale, routes.securite), label: labels.securite },
    {
      href: localizedPath(locale, routes.foundation),
      label: labels.foundationShort,
    },
    { href: localizedPath(locale, routes.contact), label: labels.contact },
  ];
}

function currentPath(pathname: string): string {
  return pathname.endsWith("/") ? pathname : `${pathname}/`;
}

export function NavLinks({
  items,
  pathname,
  className,
  onNavigate,
}: {
  items: NavItem[];
  pathname: string;
  className?: string;
  onNavigate?: () => void;
}) {
  const active = currentPath(pathname);

  return (
    <ul className={cn("flex items-center gap-1", className)}>
      {items.map((item) => {
        const isActive = currentPath(item.href) === active;
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              onClick={onNavigate}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "inline-flex min-h-11 items-center rounded-full px-3 text-sm font-medium transition-colors",
                isActive
                  ? "bg-ink-900/5 text-ink-900"
                  : "text-ink-600 hover:text-ink-900",
              )}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
