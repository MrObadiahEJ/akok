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
    title: getDictionary(safe).meta.legal.title,
    description: getDictionary(safe).meta.legal.description,
  };
}

export default async function LegalPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const safe = isLocale(locale) ? locale : defaultLocale;
  const t = getDictionary(safe);

  return (
    <LegalSection
      eyebrow={t.legal.legal.eyebrow}
      title={t.legal.legal.title}
      lead={t.legal.legal.lead}
      sections={t.legal.legal.sections}
      contactHeading={t.legal.legal.contactHeading}
      contactBody={t.legal.legal.contactBody}
      labels={t.legal}
    />
  );
}
