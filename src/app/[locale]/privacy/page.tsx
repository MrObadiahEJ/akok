import type { Metadata } from "next";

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
  return {
    title: getDictionary(safe).meta.privacy.title,
    description: getDictionary(safe).meta.privacy.description,
  };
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
