# Plan Critique — Sprint 4

## Concerns

### C-401: A design refresh mixed with a content change is hard to review
- **Where:** `build-plan.md` T-025–T-028
- **Quote:** "Publish the group's phone number everywhere it belongs … and raise the visual register"
- **Failure mode:** intent-coverage
- **Why it matters:** if the phone copy is wrong or the design regresses, the two changes are entangled in one sprint and one checkpoint.
- **Suggested response:** proceed-with-caveats — the tasks are ordered so the content change lands first and is independently testable, and the test report separates contact acceptance from design acceptance. The next sprint boundary is available if the client wants them split.

### C-402: The utility bar adds a third navigation surface
- **Where:** `build-plan.md` T-027
- **Quote:** "it SHALL show the group number and a contact link and SHALL sit above the sticky header"
- **Failure mode:** intent-coverage
- **Why it matters:** a utility bar duplicates the header's Contact link and can confuse keyboard users about where the page starts.
- **Suggested response:** proceed-with-caveats — it renders after the skip link, is hidden below `lg`, and contains one link plus the number. It is a contact affordance, not a second navigation; the test asserts the skip link still comes first.

### C-403: Type-scale changes can silently break contrast or measure
- **Where:** `build-plan.md` T-027 "Notes"
- **Quote:** "no component SHALL declare an ad-hoc heading size"
- **Failure mode:** weak-assertion
- **Why it matters:** a class-name test cannot see rendered contrast or line length.
- **Suggested response:** proceed-with-caveats — the browser re-check records Lighthouse and the focus ring after the change, and the review document states that contrast is not sampled pixel by pixel. The token change is small (display sizes only), which limits the risk.

### C-404: The phone number becomes permanent public exposure
- **Where:** `INT-0011` "Consequences"
- **Quote:** "it must be one the client is prepared to answer (spam and cold outreach included)"
- **Failure mode:** evidence-drift
- **Why it matters:** publishing a personal mobile number is not reversible once indexed.
- **Suggested response:** proceed-with-caveats — the client supplied the number for publication and it is the only real channel on the site. The record states the exposure; the client can supply a switchboard number later and the single source makes the swap one line.

### C-405: Vercel remains unlinked, so the "dev → main" deployment policy is untested there
- **Where:** `research-report.md` §1
- **Quote:** "the account link is still pending login"
- **Failure mode:** evidence-drift
- **Why it matters:** the client asked for dev previews and main production on Vercel; this sprint cannot prove that behaviour.
- **Suggested response:** proceed-with-caveats — GitHub Pages already proves the main-only publication path, the Vercel build is verified by URL and `check:live`, and the linking steps are documented for the moment the account is authenticated.

## Confidence
proceed-with-caveats
