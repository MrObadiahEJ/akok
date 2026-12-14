import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { SkipLink } from "@/components/layout/SkipLink";
import type { Locale } from "@/i18n/config";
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
      <Header locale={locale} labels={labels.nav} />
      <main id="main" tabIndex={-1} className="focus:outline-none">
        {children}
      </main>
      <Footer locale={locale} labels={labels} />
    </>
  );
}
