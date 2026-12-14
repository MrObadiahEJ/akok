import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { SkipLink } from "@/components/layout/SkipLink";
import { UtilityBar } from "@/components/layout/UtilityBar";
import { routes } from "@/content/site";
import { localizedPath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";

export function SiteShell({
  locale,
  labels,
  children,
}: {
  locale: Locale;
  labels: Dictionary;
  children: React.ReactNode;
}) {
  return (
    <>
      <SkipLink label={labels.nav.skipToContent} />
      <UtilityBar
        contactHref={localizedPath(locale, routes.contact)}
        labels={{
          phone: labels.contact.phoneLabel,
          whatsapp: labels.actions.whatsapp,
          contact: labels.nav.contact,
        }}
      />
      <Header
        locale={locale}
        labels={labels.nav}
        contactLabels={{
          phone: labels.contact.phoneLabel,
          whatsapp: labels.actions.whatsapp,
        }}
      />
      <main id="main" tabIndex={-1} className="focus:outline-none">
        {children}
      </main>
      <Footer locale={locale} labels={labels} />
    </>
  );
}
