import Link from "next/link";

import { EntityMark } from "@/components/brand/EntityMark";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import type { Entity } from "@/content/entities";
import type { EntityPage } from "@/content/entity-pages";
import { routes } from "@/content/site";
import { localizedPath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";

export function EntityHero({
  entity,
  page,
  locale,
  labels,
  actions,
}: {
  entity: Entity;
  page: EntityPage;
  locale: Locale;
  labels: Dictionary["entityLabels"];
  actions: Dictionary["actions"];
}) {
  return (
    <section
      className="relative overflow-hidden border-b border-ink-900/10 bg-paper-100"
      style={{ "--entity-accent": entity.accent } as React.CSSProperties}
    >
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-1"
        style={{ backgroundColor: entity.accent }}
      />
      <Container className="py-14 sm:py-20">
        <Link
          href={localizedPath(locale, routes.home)}
          className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-ink-500 transition-colors hover:text-ink-900"
        >
          <span aria-hidden="true">←</span>
          {actions.allEntities}
        </Link>

        <div className="mt-8 flex flex-wrap items-start gap-5">
          <EntityMark
            id={entity.id}
            initials={entity.initials}
            accent={entity.accent}
            label={entity.name[locale]}
          />
          <div>
            <p className="eyebrow text-brass-600">{page.eyebrow[locale]}</p>
            <h1 className="mt-3 max-w-3xl font-display text-4xl leading-[1.06] tracking-tight text-ink-900 sm:text-5xl lg:text-6xl">
              {entity.name[locale]}
            </h1>
            <p
              className="entity-chip mt-3 inline-flex rounded-full px-3.5 py-1.5 text-xs font-medium"
              style={{
                "--chip-accent": entity.accent,
                "--chip-soft": entity.accentSoft,
              } as React.CSSProperties}
            >
              {entity.chip[locale]}
            </p>
          </div>
        </div>

        <p className="mt-8 max-w-3xl text-lg leading-relaxed text-ink-700">
          {page.lead[locale]}
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Button href={localizedPath(locale, routes.contact)}>
            {actions.contactEntity}
          </Button>
          {page.support ? (
            <Button
              href={localizedPath(locale, routes.contact)}
              variant="secondary"
            >
              {actions.supportFoundation}
            </Button>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
