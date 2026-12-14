import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Dictionary } from "@/i18n/types";

export function ApproachList({
  copy,
}: {
  copy: Dictionary["home"]["approach"];
}) {
  return (
    <section aria-labelledby="approach-title" className="bg-paper-100 py-20 sm:py-24">
      <Container>
        <SectionHeading
          id="approach-title"
          eyebrow={copy.eyebrow}
          title={copy.title}
          lead={copy.lead}
        />

        <Reveal
          as="ol"
          className="mt-12 grid gap-4 sm:grid-cols-2"
          delay={80}
        >
          {copy.items.map((item, index) => (
            <li
              key={item.title}
              className="rounded-[1.25rem] border border-ink-900/[0.06] bg-paper-50 p-6 sm:p-7"
            >
              <span className="text-xs font-semibold tracking-[0.2em] text-brass-600">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 font-display text-xl text-ink-900">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-600">
                {item.body}
              </p>
            </li>
          ))}
        </Reveal>
      </Container>
    </section>
  );
}
