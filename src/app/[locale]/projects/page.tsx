import type { Metadata } from "next";

import { pageMetadata } from "@/lib/metadata";

import { Reveal } from "@/components/motion/Reveal";
import { ProjectCard } from "@/components/project/ProjectCard";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projects } from "@/content/projects";
import { routes } from "@/content/site";
import { getDictionary } from "@/i18n";
import { defaultLocale, isLocale, localizedPath } from "@/i18n/config";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const safe = isLocale(locale) ? locale : defaultLocale;
  const t = getDictionary(safe);
  return pageMetadata({
    locale: safe,
    route: routes.projects,
    title: t.meta.projects.title,
    description: t.meta.projects.description,
  });
}

export default async function ProjectsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const safe = isLocale(locale) ? locale : defaultLocale;
  const t = getDictionary(safe);
  const copy = t.projectsPage;

  return (
    <>
      <section className="border-b border-ink-900/10 bg-paper-100 py-16 sm:py-20">
        <Container>
          <SectionHeading
            level={1}
            eyebrow={copy.eyebrow}
            title={copy.title}
            lead={copy.lead}
          />
          <p className="mt-6 max-w-2xl border-l-2 border-brass-600/60 pl-4 text-sm leading-relaxed text-ink-600">
            {copy.statusNote}
          </p>
        </Container>
      </section>

      <section aria-labelledby="projects-list-title" className="py-16 sm:py-20">
        <Container>
          <h2 id="projects-list-title" className="sr-only">
            {copy.listTitle}
          </h2>
          {projects.length > 0 ? (
            <ul className="grid gap-8">
              {projects.map((project, index) => (
                <Reveal as="li" key={project.id} delay={index * 70}>
                  <ProjectCard project={project} locale={safe} copy={copy} />
                </Reveal>
              ))}
            </ul>
          ) : (
            <p className="text-base leading-relaxed text-ink-600">
              {copy.emptyBody}
            </p>
          )}
          <p className="mt-8 max-w-3xl text-xs leading-relaxed text-ink-500">
            {copy.pendingNote}
          </p>
        </Container>
      </section>

      <section aria-labelledby="projects-cta-title" className="pb-20">
        <Container>
          <div className="flex flex-col gap-6 rounded-[var(--radius-card)] border border-paper-50/10 bg-ink-900 p-8 text-paper-50 sm:flex-row sm:items-center sm:justify-between sm:p-10">
            <div>
              <h2
                id="projects-cta-title"
                className="font-display text-2xl sm:text-3xl"
              >
                {copy.ctaTitle}
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-paper-200/80">
                {copy.ctaBody}
              </p>
            </div>
            <Button href={localizedPath(safe, routes.contact)} variant="brass">
              {t.actions.contactGroup}
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
