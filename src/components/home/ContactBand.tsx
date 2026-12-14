import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { routes } from "@/content/site";
import { localizedPath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";

/**
 * Closing contact card: the dark navy panel from the reference, set on the
 * cream canvas, with one gold action and an arrow.
 */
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
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="bg-paper-50 py-16 sm:py-20"
    >
      <Container>
        <div className="relative overflow-hidden rounded-[1.75rem] border border-paper-50/10 bg-ink-900 p-7 text-paper-50 sm:p-10 lg:p-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-brass-500/10 blur-3xl"
          />
          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="eyebrow text-brass-300">{copy.eyebrow}</p>
              <h2
                id="contact-title"
                className="mt-4 font-display text-[2rem] leading-[1.1] sm:text-4xl"
              >
                {copy.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-paper-200/80">
                {copy.body}
              </p>
            </div>
            <Button
              href={localizedPath(locale, routes.contact)}
              variant="brass"
              className="shrink-0 justify-between"
            >
              {actions.contactGroup}
              <span aria-hidden="true">→</span>
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
