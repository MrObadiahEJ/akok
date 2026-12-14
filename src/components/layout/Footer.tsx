import Link from "next/link";

import { Wordmark } from "@/components/brand/Wordmark";
import { Container } from "@/components/ui/Container";
import {
  routes,
  entityRoutes,
  mailboxes,
  groupPhoneDisplay,
  groupPhoneHref,
  groupWhatsAppHref,
} from "@/content/site";
import { localizedPath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: Array<{ href: string; label: string }>;
}) {
  return (
    <div>
      <h2 className="text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-brass-400">
        {title}
      </h2>
      <ul className="mt-4 space-y-2.5">
        {links.map((link) => (
          <li key={link.href + link.label}>
            <Link
              href={link.href}
              className="inline-flex min-h-9 items-center text-sm text-paper-200 transition-colors hover:text-brass-300"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer({
  locale,
  labels: t,
}: {
  locale: Locale;
  labels: Dictionary;
}) {
  const year = new Date().getFullYear();
  const subtitle = locale === "fr" ? "Yaoundé · Cameroun" : "Yaoundé · Cameroon";
  const entityLinks = [
    {
      href: localizedPath(locale, entityRoutes.immobilier),
      label: t.nav.immobilier,
    },
    {
      href: localizedPath(locale, entityRoutes.securite),
      label: t.nav.securite,
    },
    {
      href: localizedPath(locale, entityRoutes.foundation),
      label: t.nav.foundation,
    },
  ];
  const legalLinks = [
    {
      href: localizedPath(locale, routes.privacy),
      label: t.meta.privacy.title,
    },
    {
      href: localizedPath(locale, routes.legal),
      label: t.meta.legal.title,
    },
  ];

  return (
    <footer className="bg-paper-50 px-3 pb-3 pt-2 sm:px-4 sm:pb-4">
      <div className="rounded-[1.75rem] bg-ink-900 text-paper-200">
        <Container className="grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-12 lg:py-16">
          <div className="lg:col-span-3">
            <Wordmark
              tone="light"
              href={localizedPath(locale, routes.home)}
              subtitle={subtitle}
            />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-paper-200/75">
              {t.footer.tagline}
            </p>
            <p className="mt-4 max-w-sm text-xs leading-relaxed text-paper-200/60">
              {t.footer.statusNote}
            </p>
          </div>

          <div className="lg:col-span-2">
            <FooterColumn title={t.footer.entitiesHeading} links={entityLinks} />
          </div>

          <div className="lg:col-span-2">
            <FooterColumn
              title={t.footer.groupHeading}
              links={[
                {
                  href: localizedPath(locale, routes.about),
                  label: t.nav.about,
                },
                {
                  href: localizedPath(locale, routes.projects),
                  label: t.nav.projects,
                },
                {
                  href: localizedPath(locale, routes.news),
                  label: t.nav.news,
                },
                {
                  href: localizedPath(locale, routes.contact),
                  label: t.nav.contact,
                },
              ]}
            />
          </div>

          <div className="lg:col-span-2">
            <FooterColumn title={t.footer.legalHeading} links={legalLinks} />
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-brass-400">
              {t.footer.contactHeading}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href={groupPhoneHref}
                  className="inline-flex min-h-9 items-center font-medium text-paper-200 transition-colors hover:text-brass-300"
                >
                  {groupPhoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={groupWhatsAppHref}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex min-h-9 items-center text-paper-200/80 transition-colors hover:text-brass-300"
                >
                  {t.actions.whatsapp}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${mailboxes.group}`}
                  className="inline-flex min-h-9 items-center break-words text-paper-200 transition-colors hover:text-brass-300"
                >
                  {mailboxes.group}
                </a>
              </li>
              <li className="text-paper-200/55">{t.common.externalNote}</li>
            </ul>
          </div>
        </Container>

        <div className="border-t border-paper-50/10">
          <Container className="flex flex-col gap-2 py-6 text-xs text-paper-200/55 sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {year} AKOK GROUP. {t.footer.rights}
            </p>
            <p className="text-paper-200/55">{t.footer.statusNote}</p>
          </Container>
        </div>
      </div>
    </footer>
  );
}
