import { Container } from "@/components/ui/Container";
import { legalUpdated, legalVersion } from "@/content/legal";
import { mailboxes } from "@/content/site";
import type { Dictionary } from "@/i18n/types";

export function LegalSection({
  eyebrow,
  title,
  lead,
  sections,
  contactHeading,
  contactBody,
  labels,
}: {
  eyebrow: string;
  title: string;
  lead: string;
  sections: Array<{ heading: string; body: string }>;
  contactHeading: string;
  contactBody: string;
  labels: Dictionary["legal"];
}) {
  return (
    <>
      <section className="border-b border-ink-900/10 bg-paper-100 py-16 sm:py-20">
        <Container>
          <p className="eyebrow text-brass-600">{eyebrow}</p>
          <h1 className="mt-4 max-w-4xl font-display text-4xl leading-[1.06] tracking-tight text-ink-900 sm:text-5xl">
            {title}
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-ink-700">
            {lead}
          </p>
          <p className="mt-8 rounded-[var(--radius-card)] border border-dashed border-brass-600/50 bg-brass-200/40 px-5 py-4 text-sm font-medium text-ink-800">
            {labels.pendingMarker}
          </p>
          <p className="mt-4 text-xs uppercase tracking-[0.16em] text-ink-500">
            {labels.updatedLabel} {legalVersion} · {legalUpdated}
          </p>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <p className="sticky top-28 text-xs uppercase tracking-[0.18em] text-ink-500">
              {title}
            </p>
          </div>
          <div className="lg:col-span-9">
            <div className="max-w-3xl space-y-10">
              {sections.map((section, index) => (
                <article key={section.heading}>
                  <h2 className="font-display text-2xl leading-snug text-ink-900">
                    <span className="mr-3 text-sm font-semibold tracking-[0.18em] text-brass-600">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {section.heading}
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-ink-700">
                    {section.body}
                  </p>
                </article>
              ))}

              <article className="rounded-[var(--radius-card)] bg-paper-100 p-6">
                <h2 className="font-display text-2xl leading-snug text-ink-900">
                  {contactHeading}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-ink-700">
                  {contactBody}
                </p>
                <p className="mt-4">
                  <a
                    href={`mailto:${mailboxes.group}`}
                    className="text-sm font-semibold text-ink-900 underline decoration-brass-500 decoration-2 underline-offset-4"
                  >
                    {mailboxes.group}
                  </a>
                </p>
              </article>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
