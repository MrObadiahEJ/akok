"use client";

import { useEffect, useState } from "react";

import { cn } from "@/lib/cn";

type Theme = "light" | "dark";

const STORAGE_KEY = "akok-theme";

function currentTheme(): Theme {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

/**
 * Light/dark switch for the header.
 *
 * The `data-theme` attribute is set before paint by the inline script in the
 * root layout; this button reads it on mount, flips it and stores the choice.
 * Both glyphs are rendered and CSS reveals the one that matches the active
 * theme, so the icon is correct even before hydration finishes.
 */
export function ThemeToggle({
  labels,
  className,
}: {
  labels: { switchToDark: string; switchToLight: string };
  className?: string;
}) {
  const [theme, setTheme] = useState<Theme | null>(null);

  useEffect(() => {
    setTheme(currentTheme());
  }, []);

  function toggle() {
    const next: Theme = currentTheme() === "dark" ? "light" : "dark";
    const root = document.documentElement;
    root.dataset.theme = next;
    root.style.colorScheme = next;
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Storage can be blocked; the switch still works for this page view.
    }
    setTheme(next);
  }

  const label =
    theme === "dark" ? labels.switchToLight : labels.switchToDark;

  return (
    <button
      type="button"
      data-theme-toggle
      onClick={toggle}
      aria-label={label}
      aria-pressed={theme === "dark"}
      title={label}
      className={cn(
        "inline-flex size-11 shrink-0 items-center justify-center rounded-xl border border-paper-50/20 text-paper-50 transition-colors hover:border-paper-50/40 hover:bg-paper-50/10",
        className,
      )}
    >
      <SunIcon className="theme-icon theme-icon-sun size-5" />
      <MoonIcon className="theme-icon theme-icon-moon size-5" />
    </button>
  );
}

function SunIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M18.7 5.3l-1.4 1.4M6.7 17.3l-1.4 1.4" />
    </svg>
  );
}

function MoonIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <path d="M20 14.2A8.2 8.2 0 0 1 9.8 4a8.2 8.2 0 1 0 10.2 10.2Z" />
    </svg>
  );
}
