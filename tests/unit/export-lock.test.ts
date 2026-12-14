// @vitest-environment node
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

import { afterEach, describe, expect, it } from "vitest";

import {
  acquireExportLock,
  LOCK_DIR,
  removeLock,
} from "../e2e/export-lock";

function writeLock(pid: number) {
  mkdirSync(LOCK_DIR, { recursive: true });
  writeFileSync(path.join(LOCK_DIR, "owner"), String(pid), "utf8");
}

afterEach(() => {
  removeLock();
});

describe("export build lock", () => {
  it("test_acquire_creates_and_releases_the_lock", async () => {
    const release = await acquireExportLock({ pollMs: 10, timeoutMs: 2000 });

    expect(existsSync(LOCK_DIR)).toBe(true);
    expect(readFileSync(path.join(LOCK_DIR, "owner"), "utf8")).toBe(
      String(process.pid),
    );

    release();
    expect(existsSync(LOCK_DIR)).toBe(false);
  });

  it("test_release_is_idempotent", async () => {
    const release = await acquireExportLock({ pollMs: 10, timeoutMs: 2000 });

    release();
    expect(() => release()).not.toThrow();
  });

  it("test_stale_lock_from_a_dead_process_is_reclaimed", async () => {
    // PID 2147483647 is outside the valid range on every supported host.
    writeLock(2147483647);

    const release = await acquireExportLock({ pollMs: 10, timeoutMs: 2000 });

    expect(readFileSync(path.join(LOCK_DIR, "owner"), "utf8")).toBe(
      String(process.pid),
    );
    release();
  });

  it("test_live_lock_times_out_rather_than_racing", async () => {
    writeLock(process.pid);

    await expect(
      acquireExportLock({ pollMs: 10, timeoutMs: 80 }),
    ).rejects.toThrow(/timed out/);
  });
});
