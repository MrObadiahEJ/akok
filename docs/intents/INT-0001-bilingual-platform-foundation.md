# INT-0001 — Bilingual static platform foundation

<!-- sprint-loop-intent-v2 -->
- **Intent ID:** INT-0001
- **State:** realized
- **Work evidence:** [T-001 build plan](../sprints/s0/sprint-plans/build-plan.md#t-001-scaffold-the-nextjs-application-shell), [T-002 build plan](../sprints/s0/sprint-plans/build-plan.md#t-002-add-the-typed-bilingual-content-layer), [T-003 build plan](../sprints/s0/sprint-plans/build-plan.md#t-003-build-the-design-system-and-brand-primitives), [T-004 build plan](../sprints/s0/sprint-plans/build-plan.md#t-004-assemble-the-global-chrome-and-locale-switcher)
- **Completion evidence:** [T-001 completion](../work/completed-tasks.md#t-001-sprint-0), [T-004 completion](../work/completed-tasks.md#t-004-sprint-0)
- **Code evidence:** [i18n config](../../src/i18n/config.ts), [design tokens](../../src/app/globals.css), [Button primitive](../../src/components/ui/Button.tsx)
- **Test evidence:** [Sprint 0 test report](../sprints/s0/sprint-tests/test-report.md)
- **Documentation evidence:** [README](../../README.md)

## Intent
Establish the technical and design foundation for the AKOK GROUP website: a
Next.js application that exports to fully static files, a French/English
routing model, a shared content and translation layer, and a small design
system. The foundation must be deployable to GitHub Pages without a server, and
must keep all public copy in locale-specific dictionaries so no page duplicates
the application per language.

Non-goals: no authenticated area, no database, no CMS, no payment integration,
and no invented corporate facts.

## Acceptance criteria
1. `npm run build` produces a complete static export in `out/` that requires no
   Node server to serve.
2. Every public page resolves under both `/en/...` and `/fr/...`, renders the
   matching `lang` attribute, and exposes a language switcher that preserves the
   current page.
3. The UI reads all user-facing strings from a typed dictionary, and an
   automated test fails when a key exists in one locale but not the other.
4. Color, typography, spacing and focus styles are defined once as design
   tokens and consumed by components rather than repeated inline.
5. Interactive controls are at least 44 by 44 CSS pixels on narrow viewports and
   show a visible keyboard focus indicator.

## Rationale
The vision requires one maintainable application with first-class French and
English, low hosting cost and a GitHub-based workflow (sections 8, 10). A static
export plus a locale route segment meets those constraints, keeps the initial
release cheap to operate, and avoids a translation layer that depends on
third-party runtime services.

## Alternatives
- **Runtime i18n library with server rendering:** rejected for the first
  release; adds a runtime dependency and hosting cost without benefiting a
  content-first corporate site.
- **Three separate entity sites:** rejected; the vision explicitly asks for one
  coherent group platform (section 1).
- **Client-only translation switching without locale routes:** rejected; it
  breaks shareable localized URLs and meaningful `lang` attributes.

## Consequences
- Content changes require a rebuild and redeploy.
- Contact handling cannot use server routes; it must target an external form
  endpoint or a mail client.
- The locale route segment adds a path prefix (`/fr`, `/en`) that the client
  must accept.

## Transition history
- 2026-12-13: created as `proposed`.
- 2026-12-13: `proposed` → `planned`; accepted into sprint 0 with the build plan above.
- 2026-12-13: `planned` → `active`; implementation started in sprint 0 (T-001).
- 2026-12-13: `active` → `realized`; acceptance criteria satisfied by Sprint 0 (static export, bilingual routes, typed dictionaries and design tokens are implemented and exercised by unit, integration and export tests).
