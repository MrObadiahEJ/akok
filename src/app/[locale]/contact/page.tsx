import type { Metadata } from "next";

import { pageMetadata } from "@/lib/metadata";
import Link from "next/link";

import { ContactForm } from "@/components/forms/ContactForm";
import { Container } from "@/components/ui/Container";
import { enquiryCategories } from "@/content/contact";
import {
  entityRoutes,
  entityIds,
  groupPhoneDisplay,
  groupPhoneHref,
  groupWhatsAppHref,
  mailboxes,
  routes,
} from "@/content/site";
import { entities as entityContent } from "@/content/entities";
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
    route: routes.contact,
    title: t.meta.contact.title,
    description: t.meta.contact.description,
  });
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const safe = isLocale(locale) ? locale : defaultLocale;
  const t = getDictionary(safe);

  return (
    <>
      <section className="border-b border-ink-900/10 bg-paper-100 py-16 sm:py-20">
        <Container>
          <p className="eyebrow text-brass-600">{t.contact.eyebrow}</p>
          <h1 className="mt-4 max-w-4xl font-display text-4xl leading-[1.06] tracking-tight text-ink-900 sm:text-5xl lg:text-6xl">
            {t.contact.title}
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-ink-700">
            {t.contact.lead}
          </p>
        </Container>
      </section>

      <section className="bg-paper-50 py-16 sm:py-20">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="font-display text-3xl leading-tight text-ink-900">
              {t.contact.formTitle}
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-600">
              {t.contact.formLead}
            </p>

            <div className="mt-8 rounded-[1.75rem] border border-paper-50/10 bg-ink-900 p-6 text-paper-50 sm:p-8">
              <ContactForm
                locale={safe}
                copy={t.contact}
                privacyHref={localizedPath(safe, routes.privacy)}
              />
            </div>
          </div>

          <aside className="lg:col-span-5">
            <h2 className="font-display text-3xl leading-tight text-ink-900">
              {t.contact.asideTitle}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-600">
              {t.contact.asideBody}
            </p>

            <div className="mt-6 rounded-[1.5rem] border border-paper-50/10 bg-ink-900 p-6 text-paper-50">
              <p className="text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-brass-300/80">
                {t.contact.phoneLabel}
              </p>
              <a
                href={groupPhoneHref}
                className="mt-3 inline-flex min-h-11 items-center font-display text-2xl leading-none tracking-tight text-paper-50 underline decoration-brass-500 decoration-2 underline-offset-4 hover:text-brass-300"
              >
                {groupPhoneDisplay}
              </a>
              <p className="mt-3 text-xs leading-relaxed text-paper-200/80">
                {t.contact.phoneBody}
              </p>
              <a
                href={groupWhatsAppHref}
                target="_blank"
                rel="noreferrer noopener"
                className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-xl bg-brass-500 px-5 text-sm font-semibold text-ink-950 transition-colors hover:bg-brass-400"
              >
                {t.actions.whatsapp}
                <span aria-hidden="true">↗</span>
              </a>
            </div>

            <ul className="mt-6 space-y-4">
              {entityIds.map((id) => {
                const entity = entityContent[id];
                const count = enquiryCategories.filter(
                  (category) => category.recipient === id,
                ).length;

                return (
                  <li
                    key={id}
                    className="rounded-[var(--radius-card)] border border-ink-900/10 bg-paper-50 p-5"
                  >
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-500">
                      {entity.shortName[safe]}
                    </p>
                    <a
                      href={`mailto:${mailboxes[id]}`}
                      className="mt-2 block break-all text-sm font-medium text-ink-900 underline decoration-brass-500 decoration-2 underline-offset-4"
                    >
                      {mailboxes[id]}
                    </a>
                    <p className="mt-2 text-xs text-ink-500">
                      {count} {t.contact.fields.category.toLowerCase()}
                      {count > 1 ? "s" : ""}
                    </p>
                    <Link
                      href={localizedPath(safe, entityRoutes[id])}
                      className="mt-3 inline-flex text-sm font-semibold text-ink-900 hover:text-brass-700"
                    >
                      {t.actions.learnMore} →
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="mt-6 space-y-4">
              <p className="rounded-[var(--radius-card)] border border-dashed border-brass-600/50 bg-brass-200/40 p-4 text-xs leading-relaxed text-ink-700">
                {t.contact.provisionalNotice}
              </p>
              <p className="text-xs leading-relaxed text-ink-500">
                {t.contact.responseNote}
              </p>
            </div>
          </aside>
        </Container>
      </section>
    </>
  );
}
