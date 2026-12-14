import { EntityHero } from "@/components/entity/EntityHero";
import { PendingNotice } from "@/components/entity/PendingNotice";
import { ServiceList } from "@/components/entity/ServiceList";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Prose } from "@/components/ui/Prose";
import type { Entity } from "@/content/entities";
import type { EntityPage } from "@/content/entity-pages";
import { routes } from "@/content/site";
import { localizedPath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";

export function EntityOverview({
  entity,
  page,
  locale,
  dictionary,
}: {
  entity: Entity;
  page: EntityPage;
  locale: Locale;
  dictionary: Dictionary;
}) {
  const t = dictionary;

  return (
    <>
      <EntityHero
        entity={entity}
        page={page}
        locale={locale}
        labels={t.entityLabels}
        actions={t.actions}
      />

      <section aria-labelledby="about-entity-title" className="py-16 sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2
              id="about-entity-title"
              className="font-display text-3xl leading-tight text-ink-900"
            >
              {t.entityLabels.aboutTitle}
            </h2>
          </div>
          <div className="lg:col-span-8">
            <Prose>
              {page.about[locale].map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </Prose>
          </div>
        </Container>
      </section>

      <ServiceList
        entity={entity}
        page={page}
        locale={locale}
        labels={t.entityLabels}
      />

      {page.initiative ? (
        <section
          aria-labelledby="initiative-title"
          className="py-16 sm:py-20"
        >
          <Container>
            <div
              className="rounded-[var(--radius-card)] border border-ink-900/10 bg-paper-50 p-8 sm:p-10"
              style={{ borderLeft: `4px solid ${entity.accent}` }}
            >
              <p className="eyebrow text-brass-600">
                {t.entityLabels.initiativeTitle}
              </p>
              <p className="mt-3 text-xs font-semibold uppercase tracking-[0.16em] text-ink-500">
                {page.initiative.label[locale]}
              </p>
              <h2
                id="initiative-title"
                className="mt-3 font-display text-3xl leading-tight text-ink-900 sm:text-4xl"
              >
                {page.initiative.title[locale]}
              </h2>
              <p className="mt-4 max-w-3xl text-base leading-relaxed text-ink-700">
                {page.initiative.body[locale]}
              </p>

              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {page.initiative.points[locale].map((point) => (
                  <li
                    key={point}
                    className="flex gap-3 text-sm leading-relaxed text-ink-700"
                  >
                    <span aria-hidden="true" style={{ color: entity.accent }}>
                      +
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-6 rounded-lg bg-paper-100 px-4 py-3 text-xs leading-relaxed text-ink-600">
                {t.common.proposalNotice}
              </p>
            </div>
          </Container>
        </section>
      ) : null}

      {page.support ? (
        <section aria-labelledby="support-title" className="py-16 sm:py-20">
          <Container>
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-8">
                <h2
                  id="support-title"
                  className="font-display text-3xl leading-tight text-ink-900"
                >
                  {page.support.title[locale]}
                </h2>
                <p className="mt-4 max-w-3xl text-base leading-relaxed text-ink-700">
                  {page.support.body[locale]}
                </p>
              </div>
              <div className="lg:col-span-4 lg:justify-self-end">
                <Button href={localizedPath(locale, routes.contact)}>
                  {t.actions.supportFoundation}
                </Button>
              </div>
            </div>
          </Container>
        </section>
      ) : null}

      <PendingNotice page={page} locale={locale} copy={t.common} />

      <section aria-labelledby="entity-contact-title" className="pb-20">
        <Container>
          <div className="flex flex-col gap-6 rounded-[var(--radius-card)] border border-paper-50/10 bg-ink-900 p-8 text-paper-50 sm:flex-row sm:items-center sm:justify-between sm:p-10">
            <div>
              <h2
                id="entity-contact-title"
                className="font-display text-2xl sm:text-3xl"
              >
                {t.entityLabels.contactTitle}
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-paper-200/75">
                {t.entityLabels.contactBody}
              </p>
            </div>
            <Button
              href={localizedPath(locale, routes.contact)}
              variant="brass"
            >
              {t.actions.contactEntity}
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
