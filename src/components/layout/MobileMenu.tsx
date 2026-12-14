"use client";

import { useEffect, useId, useRef, useState } from "react";

import { NavLinks, navItems } from "@/components/layout/NavLinks";
import {
  groupPhoneDisplay,
  groupPhoneHref,
  groupWhatsAppHref,
} from "@/content/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";
import { cn } from "@/lib/cn";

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
    <div className="lg:hidden">
      <button
        ref={toggleRef}
        type="button"
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        aria-label={open ? labels.closeMenu : labels.openMenu}
        onClick={() => setOpen((value) => !value)}
        className="inline-flex size-11 items-center justify-center rounded-full border border-ink-900/15 text-ink-900 transition-colors hover:bg-paper-100"
      >
        <span aria-hidden="true" className="relative block h-3 w-5">
          <span
            className={cn(
              "absolute left-0 top-0 h-0.5 w-5 bg-current transition-transform",
              open && "translate-y-[5px] rotate-45",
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
              open && "-translate-y-[5px] -rotate-45",
            )}
          />
        </span>
      </button>

      {open ? (
        <div
          id={panelId}
          className="absolute inset-x-0 top-full border-b border-ink-900/10 bg-paper-50 px-5 pb-6 pt-2 shadow-[var(--shadow-lift)]"
        >
          <nav aria-label={labels.menuLabel}>
            <NavLinks
              items={navItems(locale, labels)}
              pathname={pathname}
              onNavigate={() => setOpen(false)}
              className="flex-col items-stretch gap-0"
            />
            <div className="mt-4 border-t border-ink-900/10 pt-4">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-500">
                {contactLabels.phone}
              </p>
              <a
                href={groupPhoneHref}
                className="mt-2 inline-flex min-h-11 items-center font-display text-xl text-ink-900"
              >
                {groupPhoneDisplay}
              </a>
              <a
                href={groupWhatsAppHref}
                target="_blank"
                rel="noreferrer noopener"
                className="mt-1 flex min-h-11 items-center gap-2 text-sm font-semibold text-ink-900"
              >
                {contactLabels.whatsapp}
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </nav>
        </div>
      ) : null}
    </div>
  );
}
