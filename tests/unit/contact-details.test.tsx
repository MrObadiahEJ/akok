import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import ContactPage from "@/app/[locale]/contact/page";
import { SiteShell } from "@/components/layout/SiteShell";
import {
  formatPhone,
  groupPhone,
  groupPhoneDisplay,
  groupPhoneHref,
  groupWhatsAppHref,
} from "@/content/site";
import { en } from "@/i18n/dictionaries/en";
import { fr } from "@/i18n/dictionaries/fr";
import type { Locale } from "@/i18n/config";

async function renderContact(locale: Locale) {
  const ui = await ContactPage({ params: Promise.resolve({ locale }) });
  return render(ui);
}

describe("group phone source", () => {
  it("test_phone_display_is_derived_from_dial", () => {
    expect(formatPhone("+237696220316")).toBe("+237 696 220 316");
    expect(groupPhoneDisplay).toBe(formatPhone(groupPhone.dial));
  });

  it("test_phone_links_are_built_from_one_source", () => {
    expect(groupPhoneHref).toBe("tel:+237696220316");
    expect(groupWhatsAppHref).toBe("https://wa.me/237696220316");
  });

  it("test_format_phone_leaves_unexpected_values_alone", () => {
    expect(formatPhone("+237 696 220 316")).toBe("+237 696 220 316");
  });
});

describe.each(["en", "fr"] as const)("contact page phone (%s)", (locale) => {
  const t = locale === "en" ? en : fr;

  it("test_contact_page_publishes_the_number", async () => {
    await renderContact(locale);

    expect(screen.getByText(groupPhoneDisplay)).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: groupPhoneDisplay }),
    ).toHaveAttribute("href", groupPhoneHref);
  });

  it("test_contact_page_offers_a_safe_whatsapp_link", async () => {
    await renderContact(locale);

    const link = screen.getByRole("link", { name: new RegExp(t.actions.whatsapp) });
    expect(link).toHaveAttribute("href", groupWhatsAppHref);
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noreferrer noopener");
  });

  it("test_contact_copy_makes_no_availability_promise", async () => {
    const { container } = await renderContact(locale);
    const text = container.textContent ?? "";

    const promises = [
      /24\s*\/\s*7/i,
      /7\s*jours\s*\/\s*7/i,
      /\bwithin \d+\s*(hour|day)/i,
      /\bsous \d+\s*(heure|jour)/i,
      /business hours/i,
      /heures ouvrables/i,
      /\bimmediately\b/i,
      /immédiatement/i,
    ];

    expect(promises.filter((pattern) => pattern.test(text))).toEqual([]);
  });
});

describe("footer phone", () => {
  it.each(["en", "fr"] as const)(
    "test_footer_publishes_the_number (%s)",
    (locale) => {
      const labels = locale === "en" ? en : fr;
      render(
        <SiteShell locale={locale} labels={labels}>
          <p>Content</p>
        </SiteShell>,
      );

      const footer = document.querySelector("footer") as HTMLElement;
      const scope = within(footer);
      expect(scope.getByRole("link", { name: groupPhoneDisplay })).toHaveAttribute(
        "href",
        groupPhoneHref,
      );
      expect(
        scope.getByRole("link", { name: new RegExp(labels.actions.whatsapp) }),
      ).toHaveAttribute("href", groupWhatsAppHref);
    },
  );
});
