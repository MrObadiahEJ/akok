import { describe, expect, it } from "vitest";

import config from "../../next.config";

describe("static export configuration", () => {
  it("test_static_export_is_configured_without_an_image_optimizer", () => {
    expect(config.output).toBe("export");
    expect(config.trailingSlash).toBe(true);
    expect(config.images?.unoptimized).toBe(true);
  });
});
