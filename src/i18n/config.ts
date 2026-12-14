export const locales = ["en", "fr"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export function isLocale(value: string | null | undefined): value is Locale {
  return value === "en" || value === "fr";
}

/**
 * Prefix a route with a locale. The route's own trailing slash is preserved,
 * so `/securite` keeps no slash and `/securite/` stays export-friendly.
 */
export function localizedPath(locale: Locale, route = "/"): string {
  const normalized = route.startsWith("/") ? route : `/${route}`;
  if (normalized === "/") return `/${locale}/`;
  return `/${locale}${normalized.replace(/\/+$/, "")}${
    normalized.endsWith("/") ? "/" : ""
  }`;
}

/** Normalize a configured base path to `''` or `'/segment'`. */
export function normalizeBasePath(value: string | undefined): string {
  if (!value) return "";
  const trimmed = value.trim().replace(/\/+$/, "");
  if (!trimmed) return "";
  return trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
}

/** Prefix an asset or redirect target with the configured GitHub Pages path. */
export function withBasePath(path: string): string {
  const base = normalizeBasePath(process.env.NEXT_PUBLIC_BASE_PATH);
  if (!base) return path;
  if (!path.startsWith("/")) return `${base}/${path}`;
  return `${base}${path}`;
}

export function alternateLocale(locale: Locale): Locale {
  return locale === "en" ? "fr" : "en";
}

/** Strip the locale prefix from a pathname, returning a route from `/`. */
export function stripLocale(pathname: string): string {
  const withoutBase = pathname.replace(/^\/(en|fr)(?=\/|$)/, "");
  return withoutBase === "" ? "/" : withoutBase;
}
