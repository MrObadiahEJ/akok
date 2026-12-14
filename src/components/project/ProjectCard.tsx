import Link from "next/link";

import { EntityMark } from "@/components/brand/EntityMark";
import { entities } from "@/content/entities";
import type { Project } from "@/content/projects";
import { entityRoutes } from "@/content/site";
import { localizedPath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";

export function ProjectCard({
  project,
  locale,
  copy,
}: {
  project: Project;
  locale: Locale;
  copy: Dictionary["projectsPage"];
}) {
  const entity = entities[project.entity];
  const titleId = `${project.id}-title`;

  return (
    <article
      aria-labelledby={titleId}
      className="relative overflow-hidden rounded-[var(--radius-card)] border border-ink-900/10 bg-paper-50 p-7 sm:p-9"
    >
      <span
        aria-hidden="true"
        className="absolute inset-y-0 left-0 w-1"
        style={{ backgroundColor: entity.accent }}
      />

      <div className="flex flex-wrap items-center gap-3">
        <EntityMark
          initials={entity.initials}
          accent={entity.accent}
          label={entity.name[locale]}
        />
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-500">
            {copy.entityLabel}
          </p>
          <Link
            href={localizedPath(locale, entityRoutes[project.entity])}
            className="text-sm font-semibold text-ink-900 underline decoration-brass-500 decoration-2 underline-offset-4 hover:text-brass-700"
          >
            {entity.name[locale]}
          </Link>
        </div>
      </div>

      <p className="mt-6 text-xs font-semibold uppercase tracking-[0.18em] text-brass-700">
        {project.label[locale]}
      </p>
      <h2
        id={titleId}
        className="mt-2 font-display text-2xl leading-snug text-ink-900 sm:text-3xl"
      >
        {project.title[locale]}
      </h2>

      <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-brass-600/30 bg-brass-100/60 px-3 py-1 text-xs font-semibold text-ink-800">
        <span aria-hidden="true" className="size-1.5 rounded-full bg-brass-600" />
        {copy.statusLabel}
      </p>

      <p className="mt-4 text-sm leading-relaxed text-ink-700">
        {project.body[locale]}
      </p>

      <div className="mt-6 grid gap-6 border-t border-ink-900/10 pt-6 sm:grid-cols-2">
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-500">
            {copy.pointsLabel}
          </h3>
          <ul className="mt-3 space-y-2 text-sm leading-relaxed text-ink-700">
            {project.points[locale].map((point) => (
              <li key={point} className="flex gap-2">
                <span aria-hidden="true" className="text-brass-600">
                  —
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-500">
            {copy.pendingLabel}
          </h3>
          <ul className="mt-3 space-y-2 text-sm leading-relaxed text-ink-600">
            {project.pending[locale].map((item) => (
              <li key={item} className="flex gap-2">
                <span aria-hidden="true" className="text-ink-400">
                  ·
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}
