import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { routes } from "@/content/site";
import { localizedPath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";

export function Hero({
  locale,
  copy,
  actions,
}: {
  locale: Locale;
  copy: Dictionary["home"]["hero"];
  actions: Dictionary["actions"];
}) {
  return (
    <section className="relative overflow-hidden bg-ink-950 text-paper-50">
      <div aria-hidden="true" className="absolute inset-0 grid-lines opacity-[0.16]" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-1/2 size-[36rem] -translate-y-1/2 rounded-full bg-brass-500/10 blur-3xl"
      />

      <Container className="relative py-20 sm:py-28 lg:py-32">
        <div className="max-w-4xl">
          <p className="eyebrow flex items-center gap-3 text-brass-300">
            <span aria-hidden="true" className="h-px w-10 shrink-0 bg-brass-400/70" />
            {copy.eyebrow}
          </p>
          <h1 className="mt-6 max-w-3xl font-display text-4xl leading-[1.04] tracking-tight sm:text-6xl lg:text-7xl">
            {copy.title}
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-paper-200/90">
            {copy.lead}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Button href={localizedPath(locale, `${routes.home}#entities`)} variant="brass">
              {copy.primaryCta}
            </Button>
            <Button
              href={localizedPath(locale, routes.contact)}
              variant="secondary"
              className="border-paper-50/25 text-paper-50 hover:border-paper-50/50 hover:bg-paper-50/10"
            >
              {copy.secondaryCta}
            </Button>
          </div>

          <p className="mt-10 max-w-xl border-l-2 border-brass-500/60 pl-4 text-sm leading-relaxed text-paper-200/60">
            {copy.statusNote}
          </p>
        </div>
      </Container>
    </section>
  );
}
