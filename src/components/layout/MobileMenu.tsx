"use client";

import { useEffect, useId, useRef, useState } from "react";

import { LocaleSwitcher } from "@/components/layout/LocaleSwitcher";
import { NavLinks, navItems } from "@/components/layout/NavLinks";
import {
  groupPhoneDisplay,
  groupPhoneHref,
  groupWhatsAppHref,
} from "@/content/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";
import { cn } from "@/lib/cn";

/**
 * Mobile navigation. The trigger is a framed square, like the reference header;
 * the panel is a navy card anchored under it, with the full route list, the
 * confirmed phone channel and the language switch.
 */
export function MobileMenu({
  locale,
  pathname,
  labels,
  contactLabels,
}: {
  locale: Locale;
  pathname: string;
  labels: Dictionary["nav"];
  contactLabels: { phone: string; whatsapp: string };
}) {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <div className="relative lg:hidden">
      <button
        ref={toggleRef}
        type="button"
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        aria-label={open ? labels.closeMenu : labels.openMenu}
        onClick={() => setOpen((value) => !value)}
        className="inline-flex size-11 items-center justify-center rounded-xl border border-paper-50/20 text-paper-50 transition-colors hover:border-paper-50/40 hover:bg-paper-50/10"
      >
        <span aria-hidden="true" className="relative block h-3 w-5">
          <span
            className={cn(
              "absolute left-0 top-0 h-0.5 w-5 bg-current transition-transform",
              open && "translate-y-2.5 rotate-45",
            )}
          />
          <span
            className={cn(
              "absolute left-0 top-2.5 h-0.5 w-5 bg-current transition-opacity",
              open && "opacity-0",
            )}
          />
          <span
            className={cn(
              "absolute left-0 top-5 h-0.5 w-5 bg-current transition-transform",
              open && "-translate-y-2.5 -rotate-45",
            )}
          />
        </span>
      </button>

      {open ? (
        <div
          id={panelId}
          className="absolute right-0 top-[calc(100%+0.75rem)] w-[min(22rem,calc(100vw-2.5rem))] rounded-2xl border border-paper-50/10 bg-ink-900 p-5 text-paper-50 shadow-[var(--shadow-lift)]"
        >
          <nav aria-label={labels.menuLabel}>
            <NavLinks
              items={navItems(locale, labels)}
              pathname={pathname}
              tone="light"
              onNavigate={() => setOpen(false)}
              className="flex-col items-stretch gap-0.5"
            />
            <div className="mt-4 border-t border-paper-50/10 pt-4">
              <p className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-brass-300/80">
                {contactLabels.phone}
              </p>
              <a
                href={groupPhoneHref}
                className="mt-2 inline-flex min-h-11 items-center font-display text-xl text-paper-50"
              >
                {groupPhoneDisplay}
              </a>
              <a
                href={groupWhatsAppHref}
                target="_blank"
                rel="noreferrer noopener"
                className="mt-1 flex min-h-11 items-center gap-2 text-sm font-semibold text-brass-300"
              >
                {contactLabels.whatsapp}
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </nav>
          <div className="mt-4 border-t border-paper-50/10 pt-4">
            <LocaleSwitcher
              locale={locale}
              pathname={pathname}
              labels={labels}
              tone="light"
            />
          </div>
        </div>
      ) : null}
    </div>
  );
}
