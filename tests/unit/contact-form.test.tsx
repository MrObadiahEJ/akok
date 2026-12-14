import { readFileSync } from "node:fs";
import path from "node:path";

import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import ContactPage from "@/app/[locale]/contact/page";
import { ContactForm } from "@/components/forms/ContactForm";
import { enquiryCategories } from "@/content/contact";
import { en } from "@/i18n/dictionaries/en";

function renderForm(
  overrides: Partial<React.ComponentProps<typeof ContactForm>> = {},
) {
  const openMailto = vi.fn();
  render(
    <ContactForm
      locale="en"
      copy={en.contact}
      privacyHref="/en/privacy/"
      openMailto={openMailto}
      {...overrides}
    />,
  );
  return { openMailto };
}

async function fillValid(user: ReturnType<typeof userEvent.setup>) {
  await user.type(screen.getByLabelText(/Full name/), "Amina Nkemayang");
  await user.type(screen.getByLabelText(/Email address/), "amina@example.com");
  await user.type(
    screen.getByLabelText(/Message/),
    "I would like a quotation for a residential project in Soa.",
  );
  await user.click(screen.getByRole("checkbox"));
}

describe("contact form validation", () => {
  it("test_contact_rejects_empty_submission", async () => {
    const user = userEvent.setup();
    const { openMailto } = renderForm();

    await user.click(screen.getByRole("button", { name: en.contact.submitLabel }));

    expect(screen.getByText(en.contact.errors.name)).toBeInTheDocument();
    expect(screen.getByText(en.contact.errors.email)).toBeInTheDocument();
    expect(screen.getByText(en.contact.errors.message)).toBeInTheDocument();
    expect(screen.getByText(en.contact.errors.consent)).toBeInTheDocument();
    expect(openMailto).not.toHaveBeenCalled();
  });

  it("test_contact_focuses_first_invalid_field", async () => {
    const user = userEvent.setup();
    renderForm();

    await user.click(screen.getByRole("button", { name: en.contact.submitLabel }));

    expect(screen.getByLabelText(/Full name/)).toHaveFocus();
    expect(screen.getByLabelText(/Full name/)).toHaveAttribute(
      "aria-invalid",
      "true",
    );
  });

  it("test_contact_rejects_malformed_email", async () => {
    const user = userEvent.setup();
    const { openMailto } = renderForm();

    await user.type(screen.getByLabelText(/Full name/), "Amina");
    await user.type(screen.getByLabelText(/Email address/), "not-an-email");
    await user.type(
      screen.getByLabelText(/Message/),
      "A valid message that is definitely long enough.",
    );
    await user.click(screen.getByRole("checkbox"));
    await user.click(screen.getByRole("button", { name: en.contact.submitLabel }));

    expect(screen.getByText(en.contact.errors.email)).toBeInTheDocument();
    expect(openMailto).not.toHaveBeenCalled();
  });
});

describe("contact delivery", () => {
  it("test_mailto_fallback_targets_entity", async () => {
    const user = userEvent.setup();
    const { openMailto } = renderForm();

    await user.selectOptions(
      screen.getByLabelText(/Subject/),
      "real-estate",
    );
    await fillValid(user);
    await user.click(screen.getByRole("button", { name: en.contact.submitLabel }));

    expect(openMailto).toHaveBeenCalledTimes(1);
    const url = openMailto.mock.calls[0]![0] as string;
    expect(url.startsWith("mailto:immobilier@akokgroup.example?subject=")).toBe(
      true,
    );
    expect(decodeURIComponent(url)).toContain("Amina Nkemayang");
    expect(decodeURIComponent(url)).toContain(
      "I would like a quotation for a residential project in Soa.",
    );
    expect(screen.getByRole("status")).toHaveTextContent(en.contact.success);
  });

  it("test_endpoint_delivery_posts_json", async () => {
    const user = userEvent.setup();
    const fetcher = vi.fn().mockResolvedValue(new Response(null, { status: 200 }));
    renderForm({ endpoint: "https://forms.example/submit", fetcher });

    await user.selectOptions(
      screen.getByLabelText(/Subject/),
      "security-service",
    );
    await fillValid(user);
    await user.click(screen.getByRole("button", { name: en.contact.submitLabel }));

    await waitFor(() => expect(fetcher).toHaveBeenCalledTimes(1));
    const [url, init] = fetcher.mock.calls[0]!;
    expect(url).toBe("https://forms.example/submit");
    expect(init.method).toBe("POST");
    expect((init.headers as Record<string, string>)["content-type"]).toBe(
      "application/json",
    );

    const payload = JSON.parse(init.body as string);
    expect(payload.category).toBe("security-service");
    expect(payload.to).toBe("securite@akokgroup.example");
    expect(payload.name).toBe("Amina Nkemayang");
    await waitFor(() =>
      expect(screen.getByRole("status")).toHaveTextContent(
        en.contact.successEndpoint,
      ),
    );
  });

  it("test_endpoint_failure_retains_input", async () => {
    const user = userEvent.setup();
    const fetcher = vi.fn().mockResolvedValue(new Response(null, { status: 500 }));
    renderForm({ endpoint: "https://forms.example/submit", fetcher });

    await fillValid(user);
    await user.click(screen.getByRole("button", { name: en.contact.submitLabel }));

    await waitFor(() =>
      expect(screen.getByRole("status")).toHaveTextContent(
        en.contact.errors.delivery,
      ),
    );
    expect(screen.getByLabelText(/Full name/)).toHaveValue("Amina Nkemayang");
    expect(screen.getByLabelText(/Email address/)).toHaveValue(
      "amina@example.com",
    );
    expect(screen.getByLabelText(/Message/)).toHaveValue(
      "I would like a quotation for a residential project in Soa.",
    );
  });
});

describe("contact content", () => {
  it("test_contact_lists_six_routed_categories", async () => {
    const ui = await ContactPage({ params: Promise.resolve({ locale: "en" }) });
    render(ui);

    expect(screen.getAllByRole("option")).toHaveLength(6);
    expect(enquiryCategories).toHaveLength(6);
    for (const category of enquiryCategories) {
      expect(["group", "immobilier", "securite", "foundation"]).toContain(
        category.recipient,
      );
    }
  });

  it("test_env_example_documents_endpoint_only", () => {
    const file = readFileSync(
      path.join(process.cwd(), ".env.example"),
      "utf8",
    );
    expect(file).toContain("NEXT_PUBLIC_CONTACT_ENDPOINT=");

    const assignments = file
      .split("\n")
      .filter((line) => /^[A-Z0-9_]+=/.test(line.trim()))
      .map((line) => line.split("=")[0]);

    expect(assignments.sort()).toEqual([
      "NEXT_PUBLIC_BASE_PATH",
      "NEXT_PUBLIC_CONTACT_ENDPOINT",
      "SITE_URL",
    ]);
  });
});
