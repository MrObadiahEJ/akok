"use client";

import { usePathname } from "next/navigation";

import { LocaleSwitcher } from "@/components/layout/LocaleSwitcher";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { NavLinks, primaryNavItems } from "@/components/layout/NavLinks";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { Wordmark } from "@/components/brand/Wordmark";
import { Container } from "@/components/ui/Container";
import { localizedPath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";

/**
 * Floating navy command bar from the client's reference. It stays inset from
 * the viewport edges, keeps the rounded card silhouette on every breakpoint and
 * lets the page scroll behind its corners.
 */
export function Header({
  locale,
  labels,
  contactLabels,
}: {
  locale: Locale;
  labels: Dictionary["nav"];
  contactLabels: { phone: string; whatsapp: string };
}) {
  const pathname = usePathname() ?? localizedPath(locale, "/");
  const items = primaryNavItems(locale, labels);
  const subtitle = locale === "fr" ? "Yaoundé · Cameroun" : "Yaoundé · Cameroon";

  return (
    <header className="sticky top-0 z-40 bg-ink-950/95 pb-3 pt-3 backdrop-blur sm:pb-4 sm:pt-4">
      <Container>
        <div className="flex h-16 items-center justify-between gap-3 rounded-2xl border border-paper-50/10 bg-ink-900 px-3 shadow-[var(--shadow-bar)] sm:h-20 sm:gap-6 sm:px-5">
          <Wordmark
            href={localizedPath(locale, "/")}
            tone="light"
            subtitle={subtitle}
          />

          <nav aria-label={labels.menuLabel} className="hidden lg:block">
            <NavLinks items={items} pathname={pathname} tone="light" />
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle
              labels={{
                switchToDark: labels.switchToDark,
                switchToLight: labels.switchToLight,
              }}
            />
            <LocaleSwitcher
              locale={locale}
              pathname={pathname}
              labels={labels}
              tone="light"
              className="max-md:hidden"
            />
            <MobileMenu
              locale={locale}
              pathname={pathname}
              labels={labels}
              contactLabels={contactLabels}
            />
          </div>
        </div>
      </Container>
    </header>
  );
}
