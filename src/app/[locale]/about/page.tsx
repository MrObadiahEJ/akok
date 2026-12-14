import type { Metadata } from "next";

import { pageMetadata } from "@/lib/metadata";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Prose } from "@/components/ui/Prose";
import { routes } from "@/content/site";
import { getDictionary } from "@/i18n";
import { defaultLocale, isLocale, localizedPath } from "@/i18n/config";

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
    route: routes.about,
    title: t.meta.about.title,
    description: t.meta.about.description,
  });
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const safe = isLocale(locale) ? locale : defaultLocale;
  const t = getDictionary(safe);
  const about = t.about;

  return (
    <>
      <section className="border-b border-ink-900/10 bg-paper-100 py-16 sm:py-20">
        <Container>
          <p className="eyebrow text-brass-600">{about.eyebrow}</p>
          <h1 className="mt-4 max-w-4xl font-display text-4xl leading-[1.06] tracking-tight text-ink-900 sm:text-5xl lg:text-6xl">
            {about.title}
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-ink-700">
            {about.lead}
          </p>
          <p className="mt-6 max-w-2xl border-l-2 border-brass-500/60 pl-4 text-sm leading-relaxed text-ink-500">
            {about.disclaimer}
          </p>
        </Container>
      </section>

      <section aria-labelledby="overview-title" className="py-16 sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2
              id="overview-title"
              className="font-display text-3xl leading-tight text-ink-900"
            >
              {about.overviewTitle}
            </h2>
          </div>
          <div className="lg:col-span-8">
            <Prose>
              {about.overview.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </Prose>
          </div>
        </Container>
      </section>

      <section aria-labelledby="confirmed-title" className="bg-paper-100 py-16 sm:py-20">
        <Container>
          <h2
            id="confirmed-title"
            className="font-display text-3xl leading-tight text-ink-900 sm:text-4xl"
          >
            {about.confirmedTitle}
          </h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {about.confirmed.map((item) => (
              <li
                key={item}
                className="flex gap-3 rounded-[var(--radius-card)] border border-ink-900/10 bg-paper-50 p-5 text-sm leading-relaxed text-ink-700"
              >
                <span aria-hidden="true" className="text-brass-600">
                  ✓
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="values-title" className="py-16 sm:py-20">
        <Container>
          <div className="max-w-3xl">
            <h2
              id="values-title"
              className="font-display text-3xl leading-tight text-ink-900 sm:text-4xl"
            >
              {about.valuesTitle}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink-600">
              {about.valuesLead}
            </p>
          </div>

          <ol className="mt-8 grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-ink-900/10 bg-ink-900/10 sm:grid-cols-2">
            {t.home.approach.items.map((item, index) => (
              <li key={item.title} className="bg-paper-50 p-6">
                <span className="text-xs font-semibold tracking-[0.2em] text-brass-600">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 font-display text-xl text-ink-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-600">
                  {item.body}
                </p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section aria-labelledby="about-pending-title" className="pb-16 sm:pb-20">
        <Container>
          <div className="rounded-[var(--radius-card)] border border-dashed border-ink-900/25 bg-paper-100/70 p-8 sm:p-10">
            <p className="eyebrow text-brass-600">{t.common.pendingLabel}</p>
            <h2
              id="about-pending-title"
              className="mt-3 font-display text-2xl text-ink-900 sm:text-3xl"
            >
              {about.pendingTitle}
            </h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {about.pending.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 text-sm leading-relaxed text-ink-700"
                >
                  <span aria-hidden="true" className="text-brass-600">
                    —
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 max-w-3xl text-xs leading-relaxed text-ink-500">
              {t.common.pendingBody}
            </p>
          </div>
        </Container>
      </section>

      <section aria-labelledby="about-contact-title" className="pb-20">
        <Container>
          <div className="flex flex-col gap-6 rounded-[var(--radius-card)] border border-paper-50/10 bg-ink-900 p-8 text-paper-50 sm:flex-row sm:items-center sm:justify-between sm:p-10">
            <div>
              <h2
                id="about-contact-title"
                className="font-display text-2xl sm:text-3xl"
              >
                {t.home.contact.title}
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-paper-200/75">
                {t.home.contact.body}
              </p>
            </div>
            <Button href={localizedPath(safe, routes.contact)} variant="brass">
              {t.actions.contactGroup}
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
