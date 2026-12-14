import type { Metadata } from "next";

import { routes } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

import { LegalSection } from "@/components/legal/LegalSection";
import { getDictionary } from "@/i18n";
import { defaultLocale, isLocale } from "@/i18n/config";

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
    route: routes.privacy,
    title: t.meta.privacy.title,
    description: t.meta.privacy.description,
  });
}

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const safe = isLocale(locale) ? locale : defaultLocale;
  const t = getDictionary(safe);

  return (
    <LegalSection
      eyebrow={t.legal.privacy.eyebrow}
      title={t.legal.privacy.title}
      lead={t.legal.privacy.lead}
      sections={t.legal.privacy.sections}
      contactHeading={t.legal.privacy.contactHeading}
      contactBody={t.legal.privacy.contactBody}
      labels={t.legal}
    />
  );
}
