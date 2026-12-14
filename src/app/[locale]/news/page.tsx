import type { Metadata } from "next";

import { pageMetadata } from "@/lib/metadata";

import { UpdateList } from "@/components/updates/UpdateList";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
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
    route: routes.news,
    title: t.meta.news.title,
    description: t.meta.news.description,
  });
}

export default async function NewsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const safe = isLocale(locale) ? locale : defaultLocale;
  const t = getDictionary(safe);
  const copy = t.newsPage;

  return (
    <>
      <section className="border-b border-ink-900/10 bg-paper-100 py-16 sm:py-20">
        <Container>
          <SectionHeading
            level={1}
            eyebrow={copy.eyebrow}
            title={copy.title}
            lead={copy.lead}
          />
        </Container>
      </section>

      <section aria-labelledby="updates-list-title" className="py-16 sm:py-20">
        <Container>
          <h2 id="updates-list-title" className="sr-only">
            {copy.listTitle}
          </h2>
          <UpdateList locale={safe} copy={copy} />
        </Container>
      </section>

      <section aria-labelledby="updates-what-title" className="bg-paper-100 py-16 sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2
              id="updates-what-title"
              className="font-display text-3xl leading-tight text-ink-900"
            >
              {copy.willTitle}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-600">
              {copy.statusBody}
            </p>
          </div>
          <ul className="grid gap-4 lg:col-span-7">
            {copy.willItems.map((item) => (
              <li
                key={item}
                className="flex gap-3 rounded-[var(--radius-card)] border border-ink-900/10 bg-paper-50 p-5 text-sm leading-relaxed text-ink-700"
              >
                <span aria-hidden="true" className="text-brass-600">
                  ·
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="updates-cta-title" className="py-16 sm:py-20">
        <Container>
          <div className="flex flex-col gap-6 rounded-[var(--radius-card)] border border-paper-50/10 bg-ink-900 p-8 text-paper-50 sm:flex-row sm:items-center sm:justify-between sm:p-10">
            <div>
              <h2
                id="updates-cta-title"
                className="font-display text-2xl sm:text-3xl"
              >
                {copy.ctaTitle}
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-paper-200/80">
                {copy.ctaBody}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button href={localizedPath(safe, routes.contact)} variant="brass">
                {t.actions.contactGroup}
              </Button>
              <Button
                href={localizedPath(safe, routes.projects)}
                variant="secondary"
                className="border-paper-50/30 text-paper-50 hover:border-paper-50/60 hover:bg-paper-50/10"
              >
                {copy.projectCta}
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
