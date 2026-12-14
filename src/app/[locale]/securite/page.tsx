import type { Metadata } from "next";

import { routes } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

import { EntityOverview } from "@/components/entity/EntityOverview";
import { entities } from "@/content/entities";
import { entityPages } from "@/content/entity-pages";
import { getDictionary } from "@/i18n";
import { defaultLocale, isLocale } from "@/i18n/config";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const safe = isLocale(locale) ? locale : defaultLocale;
  return pageMetadata({
    locale: safe,
    route: routes.securite,
    title: getDictionary(safe).meta.securite.title,
    description: getDictionary(safe).meta.securite.description,
  });
}

export default async function SecuritePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const safe = isLocale(locale) ? locale : defaultLocale;

  return (
    <EntityOverview
      entity={entities.securite}
      page={entityPages.securite}
      locale={safe}
      dictionary={getDictionary(safe)}
    />
  );
}
