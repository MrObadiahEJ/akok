# Test Critique — Sprint 5

## Concerns

### C-506: The sécurité fallback is a design decision the client may reject
- **Where:** `tests/unit/ui.test.tsx` `test_entity_mark_does_not_use_the_traced_securite_file`
- **Quote:** "expect(container.querySelector(\"img\")).toBeNull()"
- **Failure mode:** intent-coverage
- **Why it matters:** the test locks in the omission; if the client insists on the trace, a code change and a test change are required.
- **Suggested response:** proceed-with-caveats — that is the correct coupling: an editorial decision is visible in a test rather than hidden in a comment. The brand document names exactly what a replacement file must contain.

### C-507: The audit's 97% is a self-assessment
- **Where:** `docs/FEATURE_STATUS.md` Lens A
- **Quote:** "16 delivered + 0.5 partial = 16.5 / 17 = 97%"
- **Failure mode:** weak-assertion
- **Why it matters:** the rows are authored by the implementer; a client might count differently (for example requiring the social preview image before calling the interface complete).
- **Suggested response:** proceed-with-caveats — every row has an evidence pointer and Lens B (92%) shows the cost of the missing preview image. The client can re-weight or move rows; the arithmetic test keeps the document honest to itself.

### C-508: Motion is verified structurally, not perceptually
- **Where:** `tests/unit/motion.test.tsx`
- **Quote:** "test_hero_entrance_is_bounded_to_four_hundred_ms"
- **Failure mode:** weak-assertion
- **Why it matters:** the tests prove the classes and delays exist, not that the animation looks right or that it does not jank on a low-end device.
- **Suggested response:** proceed-with-caveats — the browser pass observed the transition and the bundle stays near zero; frame timing on a mid-range Android is unmeasured and belongs to the next performance pass.

### C-509: WebP derivatives exclude older browsers
- **Where:** `docs/BRAND_ASSETS.md` §2
- **Quote:** "a 192 px WebP is pixel-crisp"
- **Failure mode:** intent-coverage
- **Why it matters:** a browser without WebP support renders no mark at all, because there is no `<picture>` fallback.
- **Suggested response:** proceed-with-caveats — WebP is supported by every browser that also runs the site's modern CSS and ES modules; a fallback would add a second asset per mark. Recorded so the choice is explicit.

### C-510: The motion failsafe reveals content even above the fold
- **Where:** `Reveal` implementation
- **Quote:** "the 1.2 s failsafe reveals everything"
- **Failure mode:** flake-risk
- **Why it matters:** a section that never intersects still animates in after 1.2 s, which could look like a late flash on a slow device.
- **Suggested response:** proceed-with-caveats — the failsafe exists to protect content; a late reveal is a smaller harm than invisible content. The delay means a section below the fold reveals before the visitor reaches it, so it is rarely visible as a flash.

## Confidence
proceed-with-caveats
