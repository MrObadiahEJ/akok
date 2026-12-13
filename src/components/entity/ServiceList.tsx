import { Container } from "@/components/ui/Container";
import type { Entity } from "@/content/entities";
import type { EntityPage } from "@/content/entity-pages";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";

export function ServiceList({
  entity,
  page,
  locale,
  labels,
}: {
  entity: Entity;
  page: EntityPage;
  locale: Locale;
  labels: Dictionary["entityLabels"];
}) {
  return (
    <section aria-labelledby="services-title" className="py-16 sm:py-20">
      <Container>
        <div className="max-w-3xl">
          <h2
            id="services-title"
            className="font-display text-3xl leading-tight text-ink-900 sm:text-4xl"
          >
            {labels.servicesTitle}
          </h2>
          <p className="mt-3 text-base text-ink-600">{labels.servicesLead}</p>
        </div>

        <ul className="mt-10 grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-ink-900/10 bg-ink-900/10 sm:grid-cols-2">
          {page.services[locale].map((service, index) => (
            <li
              key={service}
              className="flex items-start gap-4 bg-paper-50 p-6"
              style={{ borderTopColor: entity.accent }}
            >
              <span
                aria-hidden="true"
                className="mt-0.5 text-xs font-semibold tracking-[0.18em]"
                style={{ color: entity.accent }}
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="text-sm leading-relaxed text-ink-700">
                {service}
              </span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
