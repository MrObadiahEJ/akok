import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { EntityMark } from "@/components/brand/EntityMark";
import { Wordmark } from "@/components/brand/Wordmark";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";

describe("design system primitives", () => {
  it("test_button_renders_anchor_when_href_present", () => {
    render(<Button href="https://example.com">Go</Button>);

    expect(screen.getByRole("link", { name: "Go" })).toBeInTheDocument();
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  it("test_button_defaults_to_button_type_and_token_classes", () => {
    render(<Button>Send</Button>);

    const button = screen.getByRole("button", { name: "Send" });
    expect(button).toHaveAttribute("type", "button");
    expect(button.className).toContain("min-h-11");
    expect(button.className).toContain("bg-ink-900");
  });

  it("test_section_heading_level_controls_tag", () => {
    render(<SectionHeading title="Entities" level={2} />);

    expect(screen.getByRole("heading", { level: 2, name: "Entities" })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { level: 1 })).not.toBeInTheDocument();
  });

  it("test_wordmark_shows_the_group_monogram_and_names_the_link_once", () => {
    const { container } = render(<Wordmark href="/en/" />);
    const monogram = container.querySelector("svg");

    expect(container.querySelector("img")).toBeNull();
    expect(monogram).not.toBeNull();
    expect(monogram).toHaveAttribute("aria-hidden", "true");
    expect(monogram?.querySelector("circle")).toBeNull();
    expect(screen.getByRole("link")).toHaveAccessibleName("AKOK GROUP");
  });

  it("test_entity_mark_keeps_initials_when_no_artwork_is_available", () => {
    const { container } = render(
      <EntityMark initials="SE" accent="#22303f" label="Sécurité" />,
    );

    expect(container.querySelector("img")).toBeNull();
    expect(screen.getByText("SE")).toBeInTheDocument();
  });

  it("test_entity_mark_uses_artwork_when_supplied", () => {
    const { container } = render(
      <EntityMark id="immobilier" initials="IM" accent="#0b2e59" label="Immobilier" />,
    );
    const image = container.querySelector("img");

    expect(image).not.toBeNull();
    expect(image).toHaveAttribute("aria-hidden", "true");
    expect(image?.getAttribute("src")).toBe("/brand/akok-immobilier-192.webp");
    expect(image).toHaveAttribute("width", "192");
    expect(image).toHaveAttribute("height", "182");
    expect(image).toHaveAttribute("loading", "lazy");
  });

  it("test_entity_mark_uses_the_securite_artwork", () => {
    const { container } = render(
      <EntityMark id="securite" initials="SE" accent="#3c5a76" label="Sécurité" />,
    );
    const image = container.querySelector("img");

    expect(image).not.toBeNull();
    expect(image).toHaveAttribute("aria-hidden", "true");
    expect(image?.getAttribute("src")).toBe("/brand/akok-securite-192.webp");
    expect(image).toHaveAttribute("width", "192");
    expect(image).toHaveAttribute("height", "192");
  });
});
