import Link from "next/link";

import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { routes } from "@/content/site";
import { localizedPath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";

export function UpdatesPreview({
  locale,
  copy,
  action,
}: {
  locale: Locale;
  copy: Dictionary["home"]["updates"];
  action: string;
}) {
  return (
    <section aria-labelledby="updates-title" className="bg-paper-100 py-20 sm:py-24">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <SectionHeading
              id="updates-title"
              eyebrow={copy.eyebrow}
              title={copy.title}
              lead={copy.lead}
            />
            <Link
              href={localizedPath(locale, routes.news)}
              className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-ink-900 underline decoration-brass-500 decoration-2 underline-offset-4 hover:text-brass-700"
            >
              {action}
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-[var(--radius-card)] border border-dashed border-ink-900/20 bg-paper-50 p-8">
              <p className="eyebrow text-brass-600">{copy.eyebrow}</p>
              <p className="mt-3 font-display text-2xl text-ink-900">
                {copy.emptyTitle}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-ink-600">
                {copy.emptyBody}
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
