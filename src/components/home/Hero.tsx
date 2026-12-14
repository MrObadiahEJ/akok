import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { entityRoutes } from "@/content/site";
import { localizedPath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";

/**
 * Dark opening statement from the client's reference: a ringed holding badge,
 * a wide serif headline, a calm lead and three stacked entity actions — gold
 * for the first pillar, a light outline for the second and a brass outline for
 * the foundation.
 *
 * The entrance stays bounded to 280 ms so it never delays reading.
 */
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
    <section className="relative overflow-hidden bg-ink-900 text-paper-50">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-24 size-[30rem] rounded-full bg-brass-500/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-paper-50/10"
      />

      <Container className="relative py-14 sm:py-20 lg:py-24">
        <div className="max-w-3xl">
          <p
            className="hero-rise inline-flex items-center gap-3 rounded-full border border-brass-500/40 px-4 py-2 text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-brass-300"
            style={{ "--hero-delay": "0ms" } as React.CSSProperties}
          >
            <span
              aria-hidden="true"
              className="size-1.5 shrink-0 rounded-full bg-brass-400"
            />
            {copy.eyebrow}
          </p>

          <h1
            className="hero-rise mt-7 max-w-3xl font-display text-[2.6rem] leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"
            style={{ "--hero-delay": "70ms" } as React.CSSProperties}
          >
            {copy.title}
          </h1>

          <p
            className="hero-rise mt-7 max-w-2xl text-base leading-relaxed text-paper-200/85 sm:text-lg"
            style={{ "--hero-delay": "140ms" } as React.CSSProperties}
          >
            {copy.lead}
          </p>

          <div
            className="hero-rise mt-9 flex max-w-sm flex-col gap-3"
            style={{ "--hero-delay": "210ms" } as React.CSSProperties}
          >
            <Button
              href={localizedPath(locale, entityRoutes.immobilier)}
              variant="brass"
              className="justify-between"
            >
              {copy.primaryCta}
              <span aria-hidden="true">→</span>
            </Button>
            <Button
              href={localizedPath(locale, entityRoutes.securite)}
              variant="outlineLight"
              className="justify-between"
            >
              {copy.secondaryCta}
              <span aria-hidden="true">→</span>
            </Button>
            <Button
              href={localizedPath(locale, entityRoutes.foundation)}
              variant="outlineBrass"
              className="justify-between"
            >
              {copy.tertiaryCta}
              <span aria-hidden="true">→</span>
            </Button>
          </div>

          <p
            className="hero-rise mt-10 max-w-xl border-l-2 border-brass-500/50 pl-4 text-xs leading-relaxed text-paper-200/55"
            style={{ "--hero-delay": "280ms" } as React.CSSProperties}
          >
            {copy.statusNote}
          </p>
        </div>
      </Container>
    </section>
  );
}
