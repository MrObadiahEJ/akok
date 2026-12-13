import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { routes } from "@/content/site";
import { localizedPath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";

export function PartnershipPanel({
  locale,
  copy,
  actions,
}: {
  locale: Locale;
  copy: Dictionary["home"]["partnership"];
  actions: Dictionary["actions"];
}) {
  return (
    <section aria-labelledby="partnership-title" className="bg-paper-50 py-20 sm:py-24">
      <Container>
        <div className="grid gap-8 rounded-[var(--radius-card)] border border-ink-900/10 bg-paper-100 p-8 sm:p-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8">
            <p className="eyebrow text-brass-600">{copy.eyebrow}</p>
            <h2
              id="partnership-title"
              className="mt-4 font-display text-3xl leading-tight text-ink-900 sm:text-4xl"
            >
              {copy.title}
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-600">
              {copy.body}
            </p>
          </div>
          <div className="lg:col-span-4 lg:justify-self-end">
            <Button href={localizedPath(locale, routes.contact)}>
              {actions.startPartnership}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
