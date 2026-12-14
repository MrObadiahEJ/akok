import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { SiteShell } from "@/components/layout/SiteShell";
import { WebsiteJsonLd } from "@/components/seo/WebsiteJsonLd";
import { routes } from "@/content/site";
import { inter, playfair } from "@/lib/fonts";
import { localizedPublicUrl } from "@/lib/site-url";
import {
  defaultLocale,
  isLocale,
  locales,
  withBasePath,
} from "@/i18n/config";
import { getDictionary } from "@/i18n";
import "../globals.css";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const dictionary = getDictionary(isLocale(locale) ? locale : defaultLocale);

  return {
    title: {
      default: dictionary.meta.home.title,
      template: `%s — ${dictionary.meta.siteName}`,
    },
    description: dictionary.meta.home.description,
    icons: { icon: withBasePath("/favicon.svg") },
    alternates: {
      languages: {
        en: localizedPublicUrl("en", routes.home),
        fr: localizedPublicUrl("fr", routes.home),
        "x-default": localizedPublicUrl("en", routes.home),
      },
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dictionary = getDictionary(locale);

  return (
    <html
      lang={locale}
      suppressHydrationWarning
      className={`h-full ${inter.variable} ${playfair.variable}`}
    >
      <head>
        <script
          // Set the stored theme before paint so a dark-mode visitor never
          // sees the cream canvas flash first. Defaults to the light brand.
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("akok-theme");if(t!=="dark"&&t!=="light")t="light";var d=document.documentElement;d.dataset.theme=t;d.style.colorScheme=t;}catch(e){}})();`,
          }}
        />
        <WebsiteJsonLd />
      </head>
      <body className="flex min-h-full flex-col">
        <SiteShell locale={locale} labels={dictionary}>
          {children}
        </SiteShell>
      </body>
    </html>
  );
}
