import type { Metadata } from "next";

import { localizedPublicUrl } from "@/lib/site-url";
import type { Locale } from "@/i18n/config";

/**
 * Page metadata with a canonical URL and reciprocal language alternates.
 *
 * Both stay relative when `SITE_URL` is unset: a relative canonical is valid
 * and does not invent a domain. `x-default` points at the default locale so a
 * crawler has one unambiguous entry point.
 */
export function pageMetadata({
  locale,
  route,
  title,
  description,
}: {
  locale: Locale;
  route: string;
  title: string;
  description: string;
}): Metadata {
  return {
    title,
    description,
    alternates: {
      canonical: localizedPublicUrl(locale, route),
      languages: {
        en: localizedPublicUrl("en", route),
        fr: localizedPublicUrl("fr", route),
        "x-default": localizedPublicUrl("en", route),
      },
    },
  };
}
