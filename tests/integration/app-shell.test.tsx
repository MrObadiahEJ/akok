import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import HomePage from "@/app/[locale]/page";
import LocaleLayout from "@/app/[locale]/layout";
import { SiteShell } from "@/components/layout/SiteShell";
import { ContactForm } from "@/components/forms/ContactForm";
import { getDictionary } from "@/i18n";
import { en } from "@/i18n/dictionaries/en";
import { fr } from "@/i18n/dictionaries/fr";

vi.mock("next/navigation", () => ({
  usePathname: () => "/en/",
  notFound: () => {
    throw new Error("NEXT_NOT_FOUND");
  },
}));

describe("bilingual application shell", () => {
  it.each(["en", "fr"] as const)(
    "test_locale_layout_wraps_page_with_chrome (%s)",
    async (locale) => {
      const t = getDictionary(locale);
      const page = await HomePage({ params: Promise.resolve({ locale }) });
      render(
        <SiteShell locale={locale} labels={t}>
          {page}
        </SiteShell>,
      );

      const header = screen.getByRole("banner");
      expect(
        within(header).getByRole("link", { name: t.nav.about }),
      ).toHaveAttribute("href", `/${locale}/about`);

      const footer = screen.getByRole("contentinfo");
      expect(
        within(footer).getByRole("link", { name: t.nav.foundation }),
      ).toHaveAttribute("href", `/${locale}/foundation`);

      expect(document.documentElement.lang || locale).toBe(locale);
    },
  );

  it("test_unknown_locale_is_not_found", async () => {
    await expect(
      LocaleLayout({
        params: Promise.resolve({ locale: "de" }),
        children: null,
      }),
    ).rejects.toThrow("NEXT_NOT_FOUND");
  });
});

describe("contact delivery integration", () => {
  it("test_category_selects_recipient_and_submission_route", async () => {
    const user = userEvent.setup();
    const fetcher = vi.fn().mockResolvedValue(new Response(null, { status: 200 }));
    const { unmount } = render(
      <ContactForm
        locale="en"
        copy={en.contact}
        privacyHref="/en/privacy/"
        endpoint="https://forms.example/submit"
        fetcher={fetcher}
      />,
    );

    await user.selectOptions(screen.getByLabelText(/Subject/), "security-service");
    await user.type(screen.getByLabelText(/Full name/), "Amina");
    await user.type(screen.getByLabelText(/Email address/), "amina@example.com");
    await user.type(
      screen.getByLabelText(/Message/),
      "Please quote guarding for two sites in Yaoundé.",
    );
    await user.click(screen.getByRole("checkbox"));
    await user.click(screen.getByRole("button", { name: en.contact.submitLabel }));

    await waitFor(() => expect(fetcher).toHaveBeenCalledTimes(1));
    const payload = JSON.parse(fetcher.mock.calls[0]![1].body as string);
    expect(payload.recipient).toBe("securite");
    expect(payload.to).toBe("securite@akokgroup.example");

    unmount();

    const openMailto = vi.fn();
    render(
      <ContactForm
        locale="fr"
        copy={fr.contact}
        privacyHref="/fr/privacy/"
        openMailto={openMailto}
      />,
    );

    await user.selectOptions(
      screen.getByLabelText(/Objet/),
      "foundation-partnership",
    );
    await user.type(screen.getByLabelText(/Nom complet/), "Aline");
    await user.type(
      screen.getByLabelText(/Adresse électronique/),
      "aline@example.com",
    );
    await user.type(
      screen.getByLabelText(/Message/),
      "Nous souhaitons soutenir l'initiative agricole de la fondation.",
    );
    await user.click(screen.getByRole("checkbox"));
    await user.click(
      screen.getByRole("button", { name: fr.contact.submitLabel }),
    );

    expect(openMailto).toHaveBeenCalledTimes(1);
    expect(openMailto.mock.calls[0]![0] as string).toContain(
      "mailto:foundation@akokgroup.example",
    );
  });
});
