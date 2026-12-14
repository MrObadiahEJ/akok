"use client";

import { usePathname } from "next/navigation";

import { LocaleSwitcher } from "@/components/layout/LocaleSwitcher";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { NavLinks, primaryNavItems } from "@/components/layout/NavLinks";
import { Wordmark } from "@/components/brand/Wordmark";
import { Container } from "@/components/ui/Container";
import { localizedPath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";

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

  return (
    <header className="sticky top-0 z-40 border-b border-ink-900/10 bg-paper-50/90 backdrop-blur">
      <Container className="flex h-20 items-center justify-between gap-6">
        <Wordmark href={localizedPath(locale, "/")} />

        <nav aria-label={labels.menuLabel} className="hidden lg:block">
          <NavLinks items={items} pathname={pathname} />
        </nav>

        <div className="flex items-center gap-3">
          <LocaleSwitcher
            locale={locale}
            pathname={pathname}
            labels={labels}
          />
          <MobileMenu
            locale={locale}
            pathname={pathname}
            labels={labels}
            contactLabels={contactLabels}
          />
        </div>
      </Container>
    </header>
  );
}
