# INT-0014 — Restrained motion layer

<!-- sprint-loop-intent-v2 -->
- **Intent ID:** INT-0014
- **State:** realized
- **Work evidence:** [T-032 build plan](../sprints/s5/sprint-plans/build-plan.md#t-032-add-the-reveal-system-and-the-hero-entrance)
- **Completion evidence:** [T-032 completion](../work/completed-tasks.md#t-032-sprint-5), [T-033 completion](../work/completed-tasks.md#t-033-sprint-5)
- **Code evidence:** [Reveal](../../src/components/motion/Reveal.tsx), [motion CSS](../../src/app/globals.css)
- **Test evidence:** [Sprint 5 test report](../sprints/s5/sprint-tests/test-report.md)
- **Documentation evidence:** [Feature status](../FEATURE_STATUS.md), [Quality review §7](../QUALITY_REVIEW.md)

## Intent
Add motion that supports hierarchy and orientation, in the register of the
client's references rather than a landing-page showcase. Tata and Emaar use
almost none; Securitas uses motion only on controls; Televerde uses a slow
fade. The site adopts exactly three behaviours:

1. a one-time entrance for the hero (rule, title, lead, actions, note);
2. a short fade-and-rise when a section enters the viewport, once;
3. hover/focus feedback on cards and links that already existed, kept.

Nothing loops, nothing parallaxes, nothing animates on scroll position after
entry, and nothing animates when the visitor asks for less motion.

## Hard boundary
- Content must be readable with JavaScript disabled. The hidden state is applied
  by JavaScript at mount, never by CSS alone.
- `prefers-reduced-motion: reduce` removes every transform and transition,
  including the hero entrance.
- No layout shift: animation only touches `opacity` and `translate`, never size
  or position in flow.
- Total added JavaScript stays under 1 kB gzipped for the motion layer.

## Acceptance criteria
1. With JavaScript disabled, every section is fully visible and no content is
   dimmed or offset.
2. With JavaScript enabled, sections fade and rise once when first intersected,
   at most 500 ms, and never re-animate when scrolling back.
3. `prefers-reduced-motion: reduce` yields no transition and no transform on
   revealable content or on the hero.
4. The hero entrance runs on load with a stagger of at most 90 ms per element
   and no cumulative delay beyond 400 ms.
5. Lighthouse performance/accessibility do not regress; the site remains a
   static export with no animation library.

## Rationale
"Add animations" on a corporate site is a request for polish, not spectacle. The
references are restrained: motion signals arrival and craft. A hand-written
IntersectionObserver plus CSS keeps the bundle at zero dependencies and makes the
reduced-motion path a single media query.

## Alternatives
- **Framer Motion or GSAP:** rejected: tens of kilobytes for three behaviours,
  and the site has no other client-heavy surface.
- **CSS-only scroll-driven animations (`animation-timeline: view()`):** rejected
  as the sole mechanism: support and interpolation vary, and it cannot provide
  the no-JS fallback guarantee without extra work.
- **Animate everything (parallax, counters, marquees):** rejected: it contradicts
  the institutional register the client asked for and risks motion sickness.

## Consequences
- One client component (`Reveal`) and a small CSS block; sections opt in
  individually, so future pages choose their own rhythm.
- Tests must cover the no-JS default, the reduced-motion media query and the
  observer lifecycle, because those are invisible in a screenshot.

## Transition history
- 2026-12-14: created as `proposed` after the client asked for animation.
- 2026-12-14: `proposed` → `planned`; accepted into sprint 5.
- 2026-12-14: `planned` → `active`; started in sprint 5 (T-032).
- 2026-12-14: `active` → `realized`; reveal and hero entrance ship with no-JS and reduced-motion guarantees; 205 tests passed at a20636c.
