import Link from "next/link";

import { EntityMark } from "@/components/brand/EntityMark";
import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { entities } from "@/content/entities";
import { entityRoutes, entityIds } from "@/content/site";
import { localizedPath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";

export function EntityGrid({
  locale,
  copy,
  actions,
}: {
  locale: Locale;
  copy: Dictionary["home"]["entities"];
  actions: Dictionary["actions"];
}) {
  return (
    <section
      id="entities"
      aria-labelledby="entities-title"
      className="scroll-mt-24 bg-paper-100 py-20 sm:py-24"
    >
      <Container>
        <SectionHeading
          id="entities-title"
          eyebrow={copy.eyebrow}
          title={copy.title}
          lead={copy.lead}
        />

        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {entityIds.map((id, index) => {
            const entity = entities[id];
            return (
              <Reveal as="li" key={id} delay={index * 70} className="h-full">
                <Link
                  href={localizedPath(locale, entityRoutes[id])}
                  className="group relative flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] border border-ink-900/10 bg-paper-50 p-7 pt-8 transition duration-200 hover:-translate-y-1 hover:border-ink-900/25 hover:shadow-[var(--shadow-lift)]"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-1 transition-[height] duration-200 group-hover:h-1.5"
                    style={{ backgroundColor: entity.accent }}
                  />
                  <span
                    aria-hidden="true"
                    data-entity-index={index + 1}
                    className="absolute right-6 top-6 font-display text-sm tracking-[0.28em] text-ink-500"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <EntityMark
                    id={id}
                    initials={entity.initials}
                    accent={entity.accent}
                    label={entity.name[locale]}
                  />
                  <h3 className="mt-6 font-display text-[1.7rem] leading-[1.15] tracking-tight text-ink-900">
                    {entity.name[locale]}
                  </h3>
                  <p className="mt-2.5 text-sm font-medium text-ink-500">
                    {entity.tagline[locale]}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-ink-700">
                    {entity.summary[locale]}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-ink-900 group-hover:text-brass-700">
                    {actions.learnMore}
                    <span aria-hidden="true">→</span>
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
