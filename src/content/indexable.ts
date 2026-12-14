import { routes } from "@/content/site";
import type { Locale } from "@/i18n/config";
import { locales } from "@/i18n/config";
import { localizedPublicUrl } from "@/lib/site-url";

export type IndexableRoute = {
  route: string;
  changeFrequency: "weekly" | "monthly" | "yearly";
  priority: number;
};

/**
 * Every public route, in one place. Sitemap generation and the export checks
 * both read this list, so adding a page cannot silently leave the sitemap
 * incomplete.
 */
export const indexableRoutes: IndexableRoute[] = [
  { route: routes.home, changeFrequency: "monthly", priority: 1 },
  { route: routes.projects, changeFrequency: "monthly", priority: 0.8 },
  { route: routes.news, changeFrequency: "weekly", priority: 0.6 },
  { route: routes.immobilier, changeFrequency: "monthly", priority: 0.8 },
  { route: routes.securite, changeFrequency: "monthly", priority: 0.8 },
  { route: routes.foundation, changeFrequency: "monthly", priority: 0.8 },
  { route: routes.about, changeFrequency: "yearly", priority: 0.7 },
  { route: routes.contact, changeFrequency: "yearly", priority: 0.7 },
  { route: routes.privacy, changeFrequency: "yearly", priority: 0.3 },
  { route: routes.legal, changeFrequency: "yearly", priority: 0.3 },
];

export function sitemapEntries(buildDate: Date) {
  return locales.flatMap((locale: Locale) =>
    indexableRoutes.map((entry) => ({
      url: localizedPublicUrl(locale, entry.route),
      lastModified: buildDate,
      changeFrequency: entry.changeFrequency,
      priority: entry.priority,
    })),
  );
}
