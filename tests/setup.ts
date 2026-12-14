import "@testing-library/jest-dom/vitest";

import { cleanup } from "@testing-library/react";
import { afterEach, vi } from "vitest";

/*
 * `next/font/local` is a build-time compiler entry: outside the Next.js bundler
 * it has no runtime default export. The layout test imports the real layout, so
 * stub the loader with the shape Next generates (CSS variable + class names).
 */
vi.mock("next/font/local", () => ({
  default: () => ({
    variable: "font-stub",
    className: "font-stub",
    style: { fontFamily: "font-stub" },
  }),
}));

// Vitest globals are disabled in this project, so Testing Library's automatic
// cleanup is not registered; do it explicitly once per test.
afterEach(() => {
  cleanup();
});
