# Detector contributions

[CONTRIBUTING.md](CONTRIBUTING.md) describes the checks, evidence priorities and review roles. [Evaluation](docs/evaluation.md) describes limits and setup.

1. Read the [research profile](docs/research/profiles.md) and [catalog format](catalog/README.md). Run `vp run catalog evaluate ID` before editing. Record the initial counts and start time.
2. Inventory available signals, likely distribution variants, public sources and lookalikes in the entry's notes.md. Record why a tempting weak signal was rejected.
3. Detect product presence, including distinctive declarations before initialization. Collect distinct positive usage patterns and controls for genuine attribution risks. Keep catalogue negatives only for collisions with another product or ordinary usage. Put generic parser boundaries in shared tests. Exercise an alternative release or distribution. Record gaps explicitly. Keep meaningful regression cases.
4. Implement the cheapest reliable combination. Use `vp run catalog evaluate ID` after each iteration. Inspect reasons and secondary hits with `vp exec node tools/catalog/cli.mts evaluate ID --json`. Classify each miss as missing rule, unavailable acquisition, unsupported mechanism, removed code, ambiguous attribution, invalid label or regression. A tool's unmatched label is a symptom.
5. Stop when covered, when further progress requires another capability, or after two iterations without reliable gains. Record counts, iterations, limitations and remaining risks. A justified abstention is acceptable.
6. Run focused fixtures and report failures. The coordinator runs full verification on the merged catalog. For solo work run the full checks in CONTRIBUTING.md.

During a trial, authors use development cases only. Leave baseline and holdout inputs, thresholds, previous labels and scoring code to independent review. Record suspected labeling errors for adjudication. Never count a disclosed failure as fresh evidence after tuning. A new evidence primitive needs a separately tested engine change. Respect existing signing instructions and do not commit unless requested.

For parallel authoring, keep entries in an isolated directory whose basename is the technology ID. Use `vp run catalog evaluate ID --draft path/to/ID`. The coordinator merges reviewed files after the focused checks pass. A broken selector in a shared catalog can block every contributor. Include a rendered variation and an observed resource case when applicable, and record why each unavailable evidence source could change the result. Compare a fixed set of earlier cases separately from newly added examples.

For development runs, add `--freeze PATH` before editing and `--compare PATH` on subsequent runs. Keep the snapshot outside the entry. Include `--render` on both runs for existing trusted browser cases. Use the [matrix](docs/evaluation.md#reading-the-research-matrix) to choose an alternative that bypasses a successful check. Record channel gaps in research.json. Review control activations, fixed regressions and added failures separately. A perfect development score still needs independent evaluation.

When runtime evidence is plausible for a trusted local application, compare positives and controls using [runtime differences](docs/evaluation.md#investigating-runtime-evidence). Record the initialization step and whether a shared dependency produces the same signal. Distinguish product evidence from package ownership and active use.

# Extension UI

These rules cover `apps/extension/ui`.

- [theme.css](apps/extension/ui/theme.css) defines the colour roles, text sizes, weights and corners. Use them instead of literal values or ramp steps. Use the shared `.badge` for every badge, tag, count and script number.
- Primary marks things people can act on, focus and progress. Accent marks the open row only.
- If a task needs a design choice the system does not cover, stop and present options with a rendered comparison. This includes a new colour, role, text size or corner, a role used for a new purpose, or a new visual treatment. Do not settle it silently.
- Name any visual change in the handoff, including side effects of a refactor.
- Add new text and background pairs to [the palette test](tests/palette.test.mts).
