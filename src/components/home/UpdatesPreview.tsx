import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Dictionary } from "@/i18n/types";

export function UpdatesPreview({
  copy,
}: {
  copy: Dictionary["home"]["updates"];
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
