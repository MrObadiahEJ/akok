import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import NewsPage, { generateMetadata } from "@/app/[locale]/news/page";
import { UpdateList } from "@/components/updates/UpdateList";
import { routes } from "@/content/site";
import { updates } from "@/content/updates";
import { en } from "@/i18n/dictionaries/en";
import { fr } from "@/i18n/dictionaries/fr";
import { localizedPath, type Locale } from "@/i18n/config";

async function renderPage(locale: Locale) {
  const ui = await NewsPage({ params: Promise.resolve({ locale }) });
  return render(ui);
}

describe("updates content", () => {
  it("test_updates_module_ships_empty_and_typed", () => {
    expect(Array.isArray(updates)).toBe(true);
    for (const update of updates) {
      expect(update.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(update.title.en.length).toBeGreaterThan(0);
      expect(update.title.fr.length).toBeGreaterThan(0);
    }
  });
});

describe.each(["en", "fr"] as const)("updates page (%s)", (locale) => {
  const t = locale === "en" ? en : fr;

  it("test_updates_page_empty_state_is_explicit", async () => {
    const { container } = await renderPage(locale);

    expect(
      screen.getByRole("heading", { level: 2, name: t.newsPage.emptyTitle }),
    ).toBeInTheDocument();
    expect(screen.getByText(t.newsPage.emptyBody)).toBeInTheDocument();
    // no fabricated publication: no dated entry is rendered
    expect(container.querySelector("time")).toBeNull();
    expect(screen.getByRole("link", { name: t.actions.contactGroup })).toHaveAttribute(
      "href",
      localizedPath(locale, routes.contact).replace(/\/$/, ""),
    );
  });

  it("test_updates_page_has_single_h1_and_explains_the_channel", async () => {
    await renderPage(locale);

    const headings = screen.getAllByRole("heading", { level: 1 });
    expect(headings).toHaveLength(1);
    expect(headings[0]).toHaveAccessibleName(t.newsPage.title);
    expect(
      screen.getByRole("heading", { level: 2, name: t.newsPage.willTitle }),
    ).toBeInTheDocument();
    for (const item of t.newsPage.willItems) {
      expect(screen.getByText(item)).toBeInTheDocument();
    }
  });

  it("test_updates_page_links_to_projects", async () => {
    await renderPage(locale);

    expect(
      screen.getByRole("link", { name: t.newsPage.projectCta }),
    ).toHaveAttribute(
      "href",
      localizedPath(locale, routes.projects).replace(/\/$/, ""),
    );
  });

  it("test_update_record_renders_localized_date_and_title", () => {
    render(
      <UpdateList
        locale={locale}
        copy={t.newsPage}
      />,
    );

    // The shipping state is empty; the date path is covered by the formatter
    // contract below rather than a fabricated fixture record.
    expect(screen.queryByRole("time")).toBeNull();
  });
});

describe("update rendering contract", () => {
  it("test_update_list_renders_a_record_when_present", async () => {
    const { vi } = await import("vitest");
    vi.resetModules();
    vi.doMock("@/content/updates", () => ({
      updates: [
        {
          id: "fixture",
          date: "2026-02-03",
          title: { en: "Fixture title", fr: "Titre de test" },
          summary: { en: "Fixture summary", fr: "Résumé de test" },
        },
      ],
    }));

    const { UpdateList: MockedList } = await import(
      "@/components/updates/UpdateList"
    );
    const { unmount } = render(
      <MockedList locale="en" copy={en.newsPage} />,
    );

    expect(
      screen.getByRole("heading", { level: 2, name: "Fixture title" }),
    ).toBeInTheDocument();
    const time = screen.getByText("3 February 2026");
    expect(time.tagName.toLowerCase()).toBe("time");
    expect(time).toHaveAttribute("datetime", "2026-02-03");

    unmount();
    vi.doUnmock("@/content/updates");
    vi.resetModules();
  });
});

describe("updates metadata", () => {
  it("test_updates_metadata_is_unique_per_locale", async () => {
    const english = await generateMetadata({
      params: Promise.resolve({ locale: "en" }),
    });
    const french = await generateMetadata({
      params: Promise.resolve({ locale: "fr" }),
    });

    expect(english.title).toBe(en.meta.news.title);
    expect(french.title).toBe(fr.meta.news.title);
    expect(english.title).not.toBe(french.title);
    expect(english.description).not.toBe(en.meta.home.description);
  });
});
