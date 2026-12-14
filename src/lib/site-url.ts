import { normalizeBasePath, localizedPath, type Locale } from "@/i18n/config";

/**
 * The configured public origin, or `null`.
 *
 * `SITE_URL` is an origin only (`https://example.org`), never a full URL with a
 * path: the GitHub Pages sub-path is already carried by
 * `NEXT_PUBLIC_BASE_PATH`. An unset or malformed value is treated as "no
 * origin", because inventing a domain would be a fabricated fact.
 */
export function siteOrigin(): string | null {
  const raw = process.env.SITE_URL?.trim();
  if (!raw) return null;
  try {
    const url = new URL(raw);
    if (url.protocol !== "https:" && url.protocol !== "http:") return null;
    if (url.pathname !== "/" && url.pathname !== "") return null;
    if (url.search || url.hash) return null;
    return `${url.protocol}//${url.host}`;
  } catch {
    return null;
  }
}

export function configuredBasePath(): string {
  return normalizeBasePath(process.env.NEXT_PUBLIC_BASE_PATH);
}

/** Base-path-aware URL for a route, absolute when an origin is configured. */
export function publicUrl(route: string): string {
  const path = route.startsWith("/") ? route : `/${route}`;
  const origin = siteOrigin();
  return `${origin ?? ""}${configuredBasePath()}${path}`;
}

export function localizedPublicUrl(locale: Locale, route: string): string {
  return publicUrl(localizedPath(locale, route));
}

export function usesAbsoluteUrls(): boolean {
  return siteOrigin() !== null;
}
