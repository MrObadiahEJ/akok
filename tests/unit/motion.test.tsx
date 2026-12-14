import { render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { readFileSync } from "node:fs";
import path from "node:path";
import { renderToStaticMarkup } from "react-dom/server";

import { Reveal } from "@/components/motion/Reveal";

const css = readFileSync(
  path.join(process.cwd(), "src", "app", "globals.css"),
  "utf8",
);

afterEach(() => {
  vi.unstubAllGlobals();
  vi.useRealTimers();
  delete (globalThis as { IntersectionObserver?: unknown }).IntersectionObserver;
});

describe("reveal without JavaScript side effects", () => {
  it("test_server_render_has_no_hidden_state_and_no_delay", () => {
    // The server render is what a no-JS visitor and a crawler receive: no
    // `data-reveal`, no inline opacity, no transform.
    const html = renderToStaticMarkup(
      <Reveal>
        <p>Readable content</p>
      </Reveal>,
    );

    expect(html).toContain("Readable content");
    expect(html).not.toContain("data-reveal");
    expect(html).not.toContain("opacity");
    expect(html).not.toContain("translate");
  });

  it("test_client_render_never_leaves_content_hidden_without_an_observer", () => {
    const { container } = render(
      <Reveal>
        <p>Readable content</p>
      </Reveal>,
    );

    expect(screen.getByText("Readable content")).toBeVisible();
    expect((container.firstElementChild as HTMLElement).dataset.reveal).toBe(
      "visible",
    );
  });
});

describe("reveal with IntersectionObserver", () => {
  function installObserver() {
    const callbacks: Array<(entries: Array<{ isIntersecting: boolean }>) => void> = [];
    const disconnect = vi.fn();
    const observe = vi.fn();

    class FakeObserver {
      constructor(cb: (entries: Array<{ isIntersecting: boolean }>) => void) {
        callbacks.push(cb);
      }
      observe = observe;
      disconnect = disconnect;
      unobserve = vi.fn();
      takeRecords = () => [];
      root = null;
      rootMargin = "";
      thresholds = [];
    }

    vi.stubGlobal("IntersectionObserver", FakeObserver as unknown as typeof IntersectionObserver);
    return { callbacks, observe, disconnect };
  }

  it("test_reveal_pends_on_mount_then_becomes_visible_on_intersection", () => {
    const { callbacks, observe, disconnect } = installObserver();
    const { container } = render(
      <Reveal>
        <p>Content</p>
      </Reveal>,
    );
    const node = container.firstElementChild as HTMLElement;

    expect(node.dataset.reveal).toBe("pending");
    expect(observe).toHaveBeenCalledTimes(1);

    callbacks[0]?.([{ isIntersecting: true }]);

    expect(node.dataset.reveal).toBe("visible");
    expect(disconnect).toHaveBeenCalled();
  });

  it("test_reveal_ignores_the_first_non_intersecting_entry", () => {
    const { callbacks } = installObserver();
    const { container } = render(
      <Reveal>
        <p>Content</p>
      </Reveal>,
    );
    const node = container.firstElementChild as HTMLElement;

    callbacks[0]?.([{ isIntersecting: false }]);
    expect(node.dataset.reveal).toBe("pending");

    callbacks[0]?.([{ isIntersecting: true }]);
    expect(node.dataset.reveal).toBe("visible");
  });

  it("test_reveal_falls_back_when_the_observer_never_fires", () => {
    installObserver();
    vi.useFakeTimers();
    const { container } = render(
      <Reveal>
        <p>Content</p>
      </Reveal>,
    );
    const node = container.firstElementChild as HTMLElement;

    expect(node.dataset.reveal).toBe("pending");
    vi.advanceTimersByTime(1300);
    expect(node.dataset.reveal).toBe("visible");
  });
});

describe("reveal fallbacks", () => {
  it("test_reveal_is_visible_when_the_observer_is_unavailable", () => {
    delete (globalThis as { IntersectionObserver?: unknown }).IntersectionObserver;
    const { container } = render(
      <Reveal>
        <p>Content</p>
      </Reveal>,
    );

    expect((container.firstElementChild as HTMLElement).dataset.reveal).toBe(
      "visible",
    );
  });

  it("test_reveal_is_visible_under_reduced_motion", () => {
    const matchMedia = vi.fn().mockReturnValue({ matches: true });
    vi.stubGlobal("matchMedia", matchMedia);
    const { container } = render(
      <Reveal>
        <p>Content</p>
      </Reveal>,
    );

    expect(matchMedia).toHaveBeenCalledWith("(prefers-reduced-motion: reduce)");
    expect((container.firstElementChild as HTMLElement).dataset.reveal).toBe(
      "visible",
    );
  });

  it("test_reveal_applies_the_stagger_delay_as_a_custom_property", () => {
    const { container } = render(
      <Reveal delay={140}>
        <p>Content</p>
      </Reveal>,
    );
    const node = container.firstElementChild as HTMLElement;

    expect(node.style.getPropertyValue("--reveal-delay")).toBe("140ms");
  });
});

describe("motion stylesheet", () => {
  it("test_css_hides_only_pending_reveals", () => {
    expect(css).toContain('.reveal[data-reveal="pending"]');
    expect(css).not.toMatch(/\.reveal\s*\{\s*opacity:\s*0/);
  });

  it("test_css_disables_motion_under_reduced_motion", () => {
    const reduced = css.slice(css.indexOf("prefers-reduced-motion"));
    expect(reduced).toContain("[data-reveal]");
    expect(reduced).toContain(".hero-rise");
    expect(reduced).toContain("animation: none !important");
  });

  it("test_css_forces_visibility_for_print", () => {
    expect(css).toMatch(/@media print[\s\S]*data-reveal[\s\S]*opacity: 1/);
  });

  it("test_hero_entrance_is_bounded_to_four_hundred_ms", () => {
    const delays = [...css.matchAll(/--hero-delay/g)].length;
    expect(delays).toBeGreaterThan(0);
    const heroSource = readFileSync(
      path.join(process.cwd(), "src", "components", "home", "Hero.tsx"),
      "utf8",
    );
    const values = [...heroSource.matchAll(/"--hero-delay": "(\d+)ms"/g)].map(
      (match) => Number(match[1]),
    );
    expect(values.length).toBeGreaterThanOrEqual(4);
    expect(Math.max(...values)).toBeLessThanOrEqual(400);
    expect(values).toEqual([...values].sort((a, b) => a - b));
  });
});
