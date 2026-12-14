import { Container } from "@/components/ui/Container";
import type { EntityPage } from "@/content/entity-pages";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";

export function PendingNotice({
  page,
  locale,
  copy,
}: {
  page: EntityPage;
  locale: Locale;
  copy: Dictionary["common"];
}) {
  return (
    <section aria-labelledby="pending-title" className="py-16 sm:py-20">
      <Container>
        <div className="rounded-[var(--radius-card)] border border-dashed border-ink-900/25 bg-paper-100/70 p-8 sm:p-10">
          <p className="eyebrow text-brass-600">{copy.pendingLabel}</p>
          <h2
            id="pending-title"
            className="mt-3 font-display text-2xl text-ink-900 sm:text-3xl"
          >
            {copy.pendingTitle}
          </h2>

          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {page.pending[locale].map((item) => (
              <li
                key={item}
                className="flex gap-3 text-sm leading-relaxed text-ink-700"
              >
                <span aria-hidden="true" className="text-brass-600">
                  —
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <p className="mt-6 max-w-3xl text-xs leading-relaxed text-ink-500">
            {copy.pendingBody}
          </p>
        </div>
      </Container>
    </section>
  );
}
