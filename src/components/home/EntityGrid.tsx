import Link from "next/link";

import { EntityIcon } from "@/components/brand/EntityIcon";
import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { entities } from "@/content/entities";
import { entityRoutes, entityIds } from "@/content/site";
import { localizedPath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";

/**
 * The three activity pillars from the interface reference: near-white cards on
 * the cream canvas, each opening with a tinted glyph plate, an identity chip
 * and the entity name in the display serif. The whole card is the link; the
 * filled bar at the bottom only looks like a button, which keeps the markup to
 * one interactive element per card.
 */
export function EntityGrid({
  locale,
  copy,
}: {
  locale: Locale;
  copy: Dictionary["home"]["entities"];
}) {
  return (
    <section
      id="entities"
      aria-labelledby="entities-title"
      className="scroll-mt-28 bg-paper-100 py-20 sm:py-24"
    >
      <Container>
        <SectionHeading
          id="entities-title"
          eyebrow={copy.eyebrow}
          title={copy.title}
          lead={copy.lead}
        />

        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {entityIds.map((id, index) => {
            const entity = entities[id];
            return (
              <Reveal as="li" key={id} delay={index * 70} className="h-full">
                <Link
                  href={localizedPath(locale, entityRoutes[id])}
                  className="group relative flex h-full flex-col rounded-[1.5rem] border border-ink-900/[0.06] bg-paper-50 p-6 shadow-[0_1px_2px_rgb(9_23_38/0.04)] transition duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-lift)] sm:p-7"
                >
                  <span
                    data-entity-index={index + 1}
                    aria-hidden="true"
                    className="sr-only"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span
                    aria-hidden="true"
                    className="grid size-14 place-items-center rounded-2xl"
                    style={{
                      backgroundColor: entity.accentSoft,
                      color: entity.accent,
                    }}
                  >
                    <EntityIcon id={id} />
                  </span>

                  <span
                    className="mt-6 inline-flex w-fit rounded-full px-3.5 py-1.5 text-xs font-medium"
                    style={{
                      backgroundColor: entity.accentSoft,
                      color: entity.accent,
                    }}
                  >
                    {entity.chip[locale]}
                  </span>

                  <h3 className="mt-4 font-display text-[1.75rem] leading-[1.12] tracking-tight text-ink-900">
                    {entity.name[locale]}
                  </h3>

                  <p className="mt-4 text-sm leading-relaxed text-ink-600">
                    {entity.summary[locale]}
                  </p>

                  <span className="mt-auto block pt-7">
                    <span
                      className="flex items-center justify-between gap-3 rounded-xl px-5 py-3.5 text-sm font-semibold text-paper-50 transition-[filter] duration-200 group-hover:brightness-[1.08]"
                      style={{ backgroundColor: entity.accent }}
                    >
                      <span>{entity.ctaLabel[locale]}</span>
                      <span aria-hidden="true">→</span>
                    </span>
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
