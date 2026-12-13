import Link from "next/link";

import { entities } from "@/content/entities";
import { entityRoutes } from "@/content/site";
import { updates, type Update } from "@/content/updates";
import { localizedPath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";

function formatDate(isoDate: string, locale: Locale) {
  const date = new Date(`${isoDate}T00:00:00Z`);
  return new Intl.DateTimeFormat(locale === "fr" ? "fr-FR" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export function UpdateList({
  locale,
  copy,
}: {
  locale: Locale;
  copy: Dictionary["newsPage"];
}) {
  if (updates.length === 0) {
    return (
      <div className="rounded-[var(--radius-card)] border border-dashed border-ink-900/25 bg-paper-100/70 p-8 sm:p-10">
        <h2 className="font-display text-2xl text-ink-900 sm:text-3xl">
          {copy.emptyTitle}
        </h2>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink-700">
          {copy.emptyBody}
        </p>
      </div>
    );
  }

  return (
    <ul className="grid gap-6">
      {updates.map((update: Update) => {
        const entity = update.entity ? entities[update.entity] : null;
        return (
          <li
            key={update.id}
            className="rounded-[var(--radius-card)] border border-ink-900/10 bg-paper-50 p-7"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-500">
              <time dateTime={update.date}>{formatDate(update.date, locale)}</time>
              {entity ? (
                <>
                  {" · "}
                  <Link
                    href={localizedPath(locale, entityRoutes[update.entity!])}
                    className="underline decoration-brass-500 decoration-2 underline-offset-4 hover:text-brass-700"
                  >
                    {entity.name[locale]}
                  </Link>
                </>
              ) : null}
            </p>
            <h2 className="mt-3 font-display text-2xl leading-snug text-ink-900">
              {update.title[locale]}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-700">
              {update.summary[locale]}
            </p>
          </li>
        );
      })}
    </ul>
  );
}
