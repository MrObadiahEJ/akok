import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";

/**
 * Cross-process lock for suites that rebuild the shared `out/` directory.
 *
 * Vitest runs test files in parallel workers, but every export suite writes the
 * same output directory. Without a lock, a base-path build can be asserted
 * against by the default-build suite and vice versa — the ordering assumption
 * the Sprint 0 critique recorded as C-002.
 *
 * The lock is a directory (atomic creation), carries the owner PID, and is
 * treated as stale when that process no longer exists, so a killed run cannot
 * block later suites.
 */
export const LOCK_DIR =
  process.env.AKOK_EXPORT_LOCK_DIR ??
  path.join(tmpdir(), "akok-export-build.lock");

function ownerPath() {
  return path.join(LOCK_DIR, "owner");
}

function isAlive(pid: number): boolean {
  if (!Number.isInteger(pid) || pid <= 0) return false;
  try {
    process.kill(pid, 0);
    return true;
  } catch (error) {
    return (error as NodeJS.ErrnoException).code === "EPERM";
  }
}

function currentOwner(): number | null {
  try {
    return Number(readFileSync(ownerPath(), "utf8").trim());
  } catch {
    return null;
  }
}

function removeStaleLock(): boolean {
  const pid = currentOwner();
  if (pid !== null && isAlive(pid)) return false;
  removeLock();
  return true;
}

export function removeLock() {
  rmSync(LOCK_DIR, { recursive: true, force: true });
}

/**
 * Acquire the lock, waiting for a live owner. Returns the release function.
 * A timeout is an error, never a silent proceed.
 */
export async function acquireExportLock({
  pollMs = 250,
  timeoutMs = 10 * 60_000,
}: { pollMs?: number; timeoutMs?: number } = {}): Promise<() => void> {
  const deadline = Date.now() + timeoutMs;

  for (;;) {
    try {
      mkdirSync(LOCK_DIR, { recursive: false });
      writeFileSync(ownerPath(), String(process.pid), "utf8");
      let released = false;
      return () => {
        if (released) return;
        released = true;
        if (currentOwner() === process.pid) removeLock();
      };
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== "EEXIST") throw error;
      if (removeStaleLock()) continue;
      if (Date.now() > deadline) {
        throw new Error(
          `timed out waiting for the export build lock at ${LOCK_DIR}`,
        );
      }
      await new Promise((resolve) => setTimeout(resolve, pollMs));
    }
  }
}
