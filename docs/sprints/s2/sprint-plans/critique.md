# Plan Critique — Sprint 2

## Concerns

### C-201: Header navigation drops the entity links
- **Where:** `build-plan.md` T-017 "Notes"
- **Quote:** "Desktop header shows About / Projects / Updates / Contact and moves the three entities into the footer and the homepage grid"
- **Failure mode:** intent-coverage
- **Why it matters:** INT-0002 acceptance criterion 1 expects the entity cards on the homepage and criterion 2 expects each card to be reachable; it does not require header links, but removing entity links from the primary navigation narrows a previously wider path and could be read as a regression.
- **Suggested response:** proceed-with-caveats — entities stay reachable from the homepage grid, the footer column, each entity page's own breadcrumb and the about page. The header is the only surface that narrows, and the sprint report records the trade-off so a reviewer can object.

### C-202: The approved-claims registry could be mistaken for a truth proof
- **Where:** `build-plan.md` T-019, `test-plan.md` T-019
- **Quote:** "C-004 cannot become a proof of truth"
- **Failure mode:** evidence-drift
- **Why it matters:** a green registry test might later be quoted as evidence that the copy is correct, when it only proves the copy is derived from registered strings.
- **Suggested response:** proceed-with-caveats — the test file, the sprint report and the Book all state the limitation; the approval workflow remains the actual control (Book §6).

### C-203: `SITE_URL` introduces build-time divergence
- **Where:** `build-plan.md` T-018; `test-plan.md` T-018
- **Quote:** "when the variable is unset the build emits a relative sitemap and no absolute canonical"
- **Failure mode:** flake-risk
- **Why it matters:** a developer building locally and a CI build producing different `<head>` output can confuse cache or preview comparisons, and a forgotten `SITE_URL` in production silently ships a relative canonical.
- **Suggested response:** proceed-with-caveats — relative output is valid and the Pages workflow documents the variable; `check-export` prints whether an absolute origin was used so the absence is visible in the deploy log rather than silent.

### C-204: Export isolation depends on a lock shared between test files
- **Where:** `build-plan.md` T-019
- **Quote:** "a lock file or serialised vitest project guards this"
- **Failure mode:** flake-risk
- **Why it matters:** a stale lock left by a killed run would block later suites, and a lock implemented with `O_EXCL` needs cleanup on signal.
- **Suggested response:** proceed-with-caveats — the lock records the owning PID and is treated as stale when that process is gone; the failure path is covered by a test that simulates a stale lock.

### C-205: No content for the updates page means an empty shipping page
- **Where:** `build-plan.md` T-016
- **Quote:** "The empty state is the shipping state"
- **Failure mode:** intent-coverage
- **Why it matters:** a standalone "nothing here yet" page can read as an unfinished site to a visitor who followed a navigation link.
- **Suggested response:** proceed-with-caveats — the page explains what will be published, what is in preparation, and routes the visitor to contact and to the project page, so it is useful rather than blank. The alternative, fabricating a first update, is prohibited by the brief.

## Confidence
proceed-with-caveats
