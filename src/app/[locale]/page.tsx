import type { Metadata } from "next";

import { pageMetadata } from "@/lib/metadata";
import Link from "next/link";

import { ApproachList } from "@/components/home/ApproachList";
import { ContactBand } from "@/components/home/ContactBand";
import { EntityGrid } from "@/components/home/EntityGrid";
import { Hero } from "@/components/home/Hero";
import { PartnershipPanel } from "@/components/home/PartnershipPanel";
import { UpdatesPreview } from "@/components/home/UpdatesPreview";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { entities } from "@/content/entities";
import { featuredInitiatives } from "@/content/home";
import { entityRoutes,  routes } from "@/content/site";
import { defaultLocale, isLocale, localizedPath, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const safe = isLocale(locale) ? locale : defaultLocale;
  const t = getDictionary(safe);
  return pageMetadata({
    locale: safe,
    route: routes.home,
    title: t.meta.home.title,
    description: t.meta.home.description,
  });
}

function GroupIntro({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);

  return (
    <section aria-labelledby="group-title" className="bg-paper-50 py-20 sm:py-24">
      <Container className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading
            id="group-title"
            eyebrow={t.home.intro.eyebrow}
            title={t.home.intro.title}
          />
        </div>
        <div className="lg:col-span-7">
          <div className="space-y-5 text-base leading-relaxed text-ink-700">
            <p>{t.home.intro.body}</p>
            <p>{t.home.intro.secondBody}</p>
          </div>

          <dl className="mt-10 grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-ink-900/10 bg-ink-900/10 sm:grid-cols-3">
            {t.home.intro.pillars.map((pillar, index) => (
              <div key={pillar.label} className="bg-paper-100 p-5">
                <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-brass-600">
                  {String(index + 1).padStart(2, "0")} · {pillar.label}
                </dt>
                <dd className="mt-2 text-sm leading-relaxed text-ink-700">
                  {pillar.detail}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Container>
    </section>
  );
}

function Initiatives({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);

  return (
    <section id="initiatives" aria-labelledby="initiatives-title" className="bg-ink-950 py-20 text-paper-50 sm:py-24">
      <Container>
        <SectionHeading
          id="initiatives-title"
          eyebrow={t.home.projects.eyebrow}
          title={t.home.projects.title}
          lead={t.home.projects.lead}
          tone="light"
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {featuredInitiatives.map((initiative) => {
            const copy =
              initiative.key === "housing"
                ? t.home.projects.housing
                : t.home.projects.prison;
            const entity = entities[initiative.entity];

            return (
              <article
                key={initiative.key}
                className="flex flex-col rounded-[var(--radius-card)] border border-paper-50/15 bg-paper-50/[0.04] p-7 sm:p-8"
              >
                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-full border border-brass-500/40 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-brass-300">
                    {t.common.proposalLabel}
                  </span>
                  <span className="text-xs uppercase tracking-[0.18em] text-paper-200/65">
                    {copy.label}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-3xl leading-tight text-paper-50">
                  {copy.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-paper-200/75">
                  {copy.body}
                </p>
                <p className="mt-6 text-xs leading-relaxed text-paper-200/65">
                  {t.common.proposalNotice}
                </p>
                <Link
                  href={localizedPath(locale, entityRoutes[initiative.entity])}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brass-300 hover:text-brass-200"
                >
                  {entity.shortName[locale]}
                  <span aria-hidden="true">→</span>
                </Link>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const safe = isLocale(locale) ? locale : defaultLocale;
  const t = getDictionary(safe);

  return (
    <>
      <Hero locale={safe} copy={t.home.hero} actions={t.actions} />
      <GroupIntro locale={safe} />
      <EntityGrid locale={safe} copy={t.home.entities} actions={t.actions} />
      <Initiatives locale={safe} />
      <ApproachList copy={t.home.approach} />
      <UpdatesPreview
        locale={safe}
        copy={t.home.updates}
        action={t.actions.viewUpdates}
      />
      <PartnershipPanel locale={safe} copy={t.home.partnership} actions={t.actions} />
      <ContactBand locale={safe} copy={t.home.contact} actions={t.actions} />
    </>
  );
}
