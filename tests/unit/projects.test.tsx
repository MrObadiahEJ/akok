import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import ProjectsPage, { generateMetadata } from "@/app/[locale]/projects/page";
import { ProjectCard } from "@/components/project/ProjectCard";
import { entities } from "@/content/entities";
import { entityPages } from "@/content/entity-pages";
import { projects } from "@/content/projects";
import { en } from "@/i18n/dictionaries/en";
import { fr } from "@/i18n/dictionaries/fr";
import type { Locale } from "@/i18n/config";

async function renderPage(locale: Locale) {
  const ui = await ProjectsPage({ params: Promise.resolve({ locale }) });
  return render(ui);
}

describe("projects content", () => {
  it("test_projects_derive_from_entity_initiatives", () => {
    const withInitiative = Object.values(entityPages).filter(
      (page) => page.initiative !== undefined,
    );

    expect(projects).toHaveLength(withInitiative.length);
    for (const project of projects) {
      const source = entityPages[project.entity].initiative;
      expect(source).toBeDefined();
      expect(project.title).toEqual(source!.title);
      expect(project.body).toEqual(source!.body);
      expect(project.points).toEqual(source!.points);
      expect(project.pending).toEqual(entityPages[project.entity].pending);
    }
  });

  it("test_every_project_is_a_proposal", () => {
    expect(projects.length).toBeGreaterThan(0);
    for (const project of projects) {
      expect(project.status).toBe("proposal");
    }
  });
});

describe.each(["en", "fr"] as const)("projects page (%s)", (locale) => {
  const t = locale === "en" ? en : fr;

  it("test_projects_page_has_single_h1_and_landmark", async () => {
    await renderPage(locale);

    const headings = screen.getAllByRole("heading", { level: 1 });
    expect(headings).toHaveLength(1);
    expect(headings[0]).toHaveAccessibleName(t.projectsPage.title);
  });

  it("test_projects_page_renders_one_card_per_initiative", async () => {
    await renderPage(locale);

    expect(screen.getAllByRole("article")).toHaveLength(projects.length);
    for (const project of projects) {
      expect(
        screen.getByRole("heading", { level: 2, name: project.title[locale] }),
      ).toBeInTheDocument();
    }
  });

  it("test_each_card_states_proposal_status_and_entity", async () => {
    const { container } = await renderPage(locale);
    const cards = container.querySelectorAll("article");

    for (const card of cards) {
      const scope = within(card as HTMLElement);
      expect(scope.getByText(t.projectsPage.statusLabel)).toBeInTheDocument();
    }
    expect(
      screen.getByText(entities.immobilier.name[locale]),
    ).toBeInTheDocument();
    expect(
      screen.getByText(entities.foundation.name[locale]),
    ).toBeInTheDocument();
  });

  it("test_project_pending_items_come_from_the_entity_module", () => {
    const project = projects[0]!;
    render(
      <ProjectCard project={project} locale={locale} copy={t.projectsPage} />,
    );

    for (const item of entityPages[project.entity].pending[locale]) {
      expect(screen.getByText(item)).toBeInTheDocument();
    }
  });
});

describe("projects copy", () => {
  it("test_projects_copy_contains_no_invented_facts", async () => {
    const { container } = await renderPage("en");
    const text = container.textContent ?? "";

    const forbidden: Array<[string, RegExp]> = [
      ["budget figure", /(budget|coût|cost)[^.]{0,20}\d/i],
      ["delivery date", /\b(delivered|livré|completed in)\b[^.]{0,12}\d{4}/i],
      [
        "approval claim",
        /\b(programme|program|project|initiative)\s+(is|has been|a été)\s+(approved|approuvé)/i,
      ],
      ["certification", /\b(ISO|certified|certifié)\b/i],
    ];

    expect(
      forbidden.filter(([, pattern]) => pattern.test(text)).map(([label]) => label),
    ).toEqual([]);
  });

  it("test_projects_page_is_bilingual", async () => {
    const english = await renderPage("en");
    const englishText = english.container.textContent ?? "";
    english.unmount();
    const french = await renderPage("fr");
    const frenchText = french.container.textContent ?? "";

    expect(englishText).not.toEqual(frenchText);
    expect(englishText).toContain(en.projectsPage.title);
    expect(frenchText).toContain(fr.projectsPage.title);
  });

  it("test_projects_metadata_is_localized", async () => {
    const english = await generateMetadata({
      params: Promise.resolve({ locale: "en" }),
    });
    const french = await generateMetadata({
      params: Promise.resolve({ locale: "fr" }),
    });

    expect(english.title).toBe(en.meta.projects.title);
    expect(french.title).toBe(fr.meta.projects.title);
    expect(english.title).not.toBe(french.title);
    expect(english.description).toBe(en.meta.projects.description);
  });
});
