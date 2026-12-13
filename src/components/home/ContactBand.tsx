import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { routes } from "@/content/site";
import { localizedPath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";

export function ContactBand({
  locale,
  copy,
  actions,
}: {
  locale: Locale;
  copy: Dictionary["home"]["contact"];
  actions: Dictionary["actions"];
}) {
  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-ink-900 py-20 text-paper-50 sm:py-24">
      <Container className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <p className="eyebrow text-brass-300">{copy.eyebrow}</p>
          <h2
            id="contact-title"
            className="mt-4 font-display text-3xl leading-tight sm:text-4xl"
          >
            {copy.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-paper-200/80">
            {copy.body}
          </p>
        </div>
        <Button href={localizedPath(locale, routes.contact)} variant="brass">
          {actions.contactGroup}
        </Button>
      </Container>
    </section>
  );
}
