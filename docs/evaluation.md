# Evaluating detection quality

A technology's coverage and the strength of a particular finding answer different questions. A distinctive match can be reliable even if many other uses go unseen.

## Evidence and responsibility

- **Implemented** means the system can express and compile the rule.
- **Tested** means observed behavior matches the development fixtures. Boolean fixtures exercise scoring directly. Markup fixtures additionally exercise collection. Neither executes a live application.
- **Evaluated** means someone independent of implementation has supplied unseen examples and the frozen detector has been scored on them.
- **Reviewed** records human judgment about the sample, limitations, attribution and acceptable tradeoffs. CI cannot supply this judgment.

Separate rendered applications, inert HTML, passive requests and bundled JavaScript into identifiable cohorts. Record unavailable inputs and abstentions. Label targets before inspecting predictions. Include different usage patterns and versions. For catalogue negatives, choose [plausible collisions](../CONTRIBUTING.md#3-choose-and-implement-evidence) such as another product with shared markup. Omit negatives when no such case is known. Exclude duplicate development examples and inspect secondary findings. Once a result informs a change, that case becomes regression evidence.

## Independent inputs and derived cases

Freeze the original examples before inspecting predictions. Keep the source, expected product, assigned controls, acquisition mode, baseline revision and a digest of each input in the evaluator's private manifest. Preserve the actual inputs so a reviewer can reproduce the run when a publisher changes a page.

When isolating a signal, save a separate case. Record the parent digest, exact transformation, reason, evidence expected to remain and derived digest. Review the difference before scoring. For example, removing an external SDK loader can isolate an inline initialization call. Removing every external script also erases a page whose only declaration is a ResourceLoader startup URL. Check that the intended declaration survived.

Score the same frozen inputs on both revisions and reconcile the scored signatures with the manifest. Compare originals and variations separately. If a preparation error surfaces after scoring, preserve the first results, record the correction and report which decisions changed. Count related variations as correlated evidence.

Review every secondary finding, including on successful cases. Compare the observed signals with actual dependencies, source maps or an isolated reproduction. Record whether each extra product is supported, a collision or unresolved. Keep discoveries outside the assigned controls separate from the prespecified control counts. The [closing trial](research/independent-validation.md#closing-trial-27-december-2026) shows how to report corrections and browser differences.

## Reading a case result

The [scorer](../tools/evaluation/score.mts) compares one target with its label. A positive counts as a hit at Probable or Confirmed. On a negative, the same levels count as a false positive. Other technologies go in `other` for review. A case labeled for React alone says nothing about whether Vue is present.

A `weak evidence` result means the engine returned the target below the evaluation threshold. An `unmatched` result means the engine returned no target and the scorer saw no partial CSS coverage flag. Neither establishes why the case failed. Inspect the signals and acquisition limits before changing a detector.

The offline `ms` field times detection on supplied inputs. HTML timing excludes JSDOM setup and the extra passes used to attribute signals to individual channels. For end-to-end measurements use the [popup timings](../apps/extension/README.md#reading-scan-timings) and report ordinary scans and reloads separately.

## Checks and benchmarks

The [independent validation follow-up](research/independent-validation.md) covers fresh application interactions, publisher CDN declarations and mapped D3 modules in chart bundles.

The [December catalog validation](research/catalog-validation.md) compares static captures, activated local applications, service declarations, published bundles and publisher-attributed homepages. It includes the [collector budget](scan-performance.md#collector-budget) and setup for replay.

The [public deployment pilot](deployments.md) documents Phase 7 sampling, label boundaries and the opt-in live checks. Run those checks before comparing predictions on the pinned routes.

Production CI runs `vp run verify`. See the [research archive](research/archive.md) for historical replays. The [current evaluation inputs](../tools/evaluation/fixtures/) keep development cases separate from baseline and holdout cases. The [pilot](https://github.com/colecrouter/fox-dive/blob/95b135d2c3d8fe41080fbb323b7e5ab4eece9ce3/labs/pilot/README.md) has a separate dependency lock and compares warmed analysis time with the pre-expansion catalog. A stable regression result does not establish accuracy on fresh websites.

The pilot counts Probable and Confirmed for recall. Its confirmed precision check uses the lower endpoint of a two-sided 95% Wilson interval. Related examples can violate independence. Thresholds, sample design and changes to a frozen corpus warrant separate review. Current evidence falls short of the 90% recall and 99% precision-evidence targets. Expansion remains paused.

The [contribution trial](research/contribution-trial.md) records the independent page and structural authoring exercises.

## Focused evaluation

From the root use `vp install --frozen-lockfile` and `vp run build`. For bundle cases install the [trainer prerequisites](fingerprints.md#retrain-the-full-index). Run `vp run catalog evaluate bootstrap` or replace bootstrap with a technology ID. Use `trial` for all twelve. Invoke `vp exec node tools/catalog/cli.mts evaluate ID --json` for machine-readable output without task banners. Page rules compile from current source. Rebuild after changing WASM or reference assets.

Run `vp run catalog evaluate --help` for the supported flags. Invalid invocations fail before collecting evidence. Unknown flags are rejected. Use `--watch` and `--values` only with `--runtime-diff`. A regression against `--compare` still writes the report and exits with status 1. With the direct Node command, diagnostics go to stderr and stdout remains available for the JSON report.

For trusted development cases with the [browser prerequisites](#comparing-development-cases) installed, try parallel rendering with `vp run catalog evaluate bootstrap --render --jobs 2`. Rendering defaults to one page. The optional `--jobs` flag accepts 1–4 with `--render` or `--runtime-diff`. A single Chromium process uses an isolated page per recipe and reports rows in recipe order. Parallelism affects timing, so use the default for comparable timings. The first recipe failure stops the batch and releases its pages and browser.

The [catalogue fixture loader](../tools/catalog/fixtures.mts) splits examples by input type. `vp run test` scores boolean signals directly. `vp run test:fixtures` sends the HTML examples to one Chromium page, parses a fresh inert document for each and runs the extension collector with empty timing data. It blocks external requests and leaves fixture scripts inert. Both suites check the target technology independently of secondary matches.

Focused development evaluation uses JSDOM for static HTML and includes previously disclosed pilot cases. Use `--render` for trusted application recipes that require script execution.

Keep passing regressions in each entry’s `evaluation.json`. The [development observations](../tools/evaluation/fixtures/development/observations.json) preserve disclosed coverage gaps, including ambiguous fragments and missing timing evidence. Use the same page input format with an explicit technology `id`. Keep the original label and input, and document the reason for abstaining in the entry’s notes. These rows count in the development totals, signal matrix and snapshot comparisons. Once a reliable rule covers a case, move it into the entry to guard the result in CI.

Optional evaluation.json in a technology directory is an array of objects with pattern, source, expected (boolean), html and optional requests (an array with name and initiatorType). Requests simulate timing observations. The optional responseHeaders object supplies [selected document fields](evidence.md#selected-response-fields). Example:

```json
[{"pattern":"late script","source":"https://example.org/docs","expected":true,"html":"","requests":[{"name":"https://example.org/sdk.js","initiatorType":"script"}]}]
```

The markup collector runs in jsdom without executing scripts. Bundle cases use independently minified exports with dependency retention checked by esbuild. Durations exclude fixture construction and are diagnostic only. A false positive is a strong finding for a negatively labeled target. Other findings require manual review.

A bundle row replaces html and requests with `"bundle": {"entry": "zustand/middleware", "exports": ["persist", "createJSONStorage"]}`. Its technology metadata supplies the expected npm package. Negative rows select an actual alternative dependency. The runner rejects a recipe when emitted package membership disagrees with its label. See the [Zustand examples](../catalog/technologies/z/zustand/evaluation.json). The CLI evaluates available inputs and reports missing cases explicitly. The release gate remains a separate decision.

### Explaining a bundle result

Use `vp exec node tools/catalog/cli.mts evaluate ID --json` for clean stdout. Task runner banners can interfere with shell pipelines.

- Each bundle row and each Chromium row with a built application bundle includes `targetName` and `qualifications`. Find the record with that exact name. An absent record means no direct votes or structural signature for that name. Check runtime and family records separately. A zero cannot distinguish code removal from a missing reference.
- `base` counts distinct source groups and `expanded` counts distinct hashes. The two thresholds are alternatives. Solid signals use only the base threshold. `votes` ties each contribution to a zero-based script index. Repeated groups across files count once. Compare group numbers only within a record and the same asset digest.
- `qualified` covers exact votes only. A structural signature can independently produce a finding. `decisions` separates confidence, attribution scope and review status. Additional names in `other` need review and may be legitimate dependencies.

Diagnostic detail stays out of snapshot scoring and ordinary extension scans. See the [single-export replay](research/scoring-audit.md#single-export-replay) and [rendered detection audit](research/detection-effectiveness.md) for threshold experiments.


## Comparing development cases

Choose a new path once per trial. This example measures what the browser cases add to an existing set. To include existing browser cases in the fixed set, also use `--render` on the first command.

```sh
vp run optional install rendered
vp exec playwright install chromium
mkdir -p dist/research
vp run catalog evaluate bootstrap --freeze dist/research/before.json
vp run catalog evaluate bootstrap --render --compare dist/research/before.json
```

Snapshot format 2 stores structured decisions. Older snapshots cannot be compared. Freeze a new baseline at the original revision with the current evaluator before editing.

The first command that scores cases creates an exclusive snapshot of input digests, labels, outcomes and build identifiers. Keep this file across iterations. Comparison rejects edited snapshots, a different ID selection, missing or changed inputs and changed labels. It matches by content even after renaming a pattern. Browser identity includes built assets, package version, readiness and interaction settings. Keep the browser version stable as well. Checksums catch accidental drift. Independent review still owns labels, semantic duplication and the decision to replace a snapshot.

Each fixed case is retained, recovered, unresolved or a regression. A regression exits nonzero, including a newly matched control. New cases have separate denominators and failures. Unresolved misses and new failures are reported for investigation. Changes between Probable and Confirmed appear in JSON. Review them separately. The development comparison has no effect on release thresholds.

## Reading the research matrix

For each target, the matrix counts examples where at least one check fired per channel. DOM includes inline text probes. Resources come from document URLs, timing from supplied or browser-recorded requests. One delivery can register in both. The separate serverTiming channel covers [document navigation metrics](evidence.md#navigation-server-timing). Runtime covers page-world bindings. JavaScript counts standalone target matches from bundle inputs and from the JavaScript view of rendered cases. A page match alone never increments that column. These columns overlap. Control activations identify shared evidence even below the finding threshold. JSON includes check keys, per-case evidence, secondary findings and reasons.

An observed positive takes precedence over a manual status. JavaScript shows `scanned` when a bundle was analyzed without a positive match. Both measured statuses take precedence over older research notes. The JSON reason preserves the author’s original assessment. Other cells default to untested unless [research.json](../catalog/schemas/research.schema.json) explains what was investigated, unavailable or inapplicable. A blank cell is a research question. Look for an alternative usage that bypasses the strongest rule, even with perfect fixture results.

## Running local applications

Only run reviewed, trusted [browser recipes](../catalog/technologies/e/element-plus/browser.json). The optional flag executes HTML and bundled code. Each recipe gets a fresh Chromium context. The runner serves local assets at fixture URLs, blocks service workers and aborts other routed requests. CDN URLs are fulfilled from installed files. This is a test harness for trusted code. It does not measure live network behavior.

The entry can import pilot dependencies and mount into `root`. The named package must contribute emitted bytes for script cases. A stylesheet can use a CDN URL and be removed after loading to isolate timing evidence. The runner optionally clicks, waits for the ready selector to be attached and records the live document, runtime and resource signals. Choose a state that proves the intended interaction completed. JSON includes the first 2,048 characters of body markup for diagnosis. With an `entry`, the runner also analyzes the exact application bundle served to Chromium using the development build’s JavaScript scanner. Inline setup and blocked external scripts are outside this scan. Use separate bundle recipes for alternative exports or distributions. Review package attribution and controls manually. See the [first trial](https://github.com/colecrouter/fox-dive/blob/95b135d2c3d8fe41080fbb323b7e5ab4eece9ce3/labs/workflow/rendered.md).

### Explaining a rendered result

Run `vp run catalog evaluate react --render` or use `vp exec node tools/catalog/cli.mts evaluate react --render --json` for the full evidence. Each recipe contributes **one** combined outcome to the totals and snapshot. The CLI shows the initial, page, JavaScript and combined decisions for positives and activated controls.

- `views.initial` uses the original HTML in inert JSDOM. It cannot supply a key that disappeared during initialization.
- `views.document`, `views.timing`, `views.serverTiming` and `views.runtime` replay each source separately. `views.page` combines those sources, counting a key seen twice only once. Check the signal lists for individual activations even when a source alone produces no finding.
- `views.javascript` records the standalone script decision. A null view means the recipe supplied no application bundle. An analyzed bundle with a null decision had no target finding. Use [bundle diagnostics](#explaining-a-bundle-result) to distinguish a near miss from zero direct votes, even when page evidence succeeded.
- The row’s top-level decision uses the final page and application bundle together. Compare each view’s `decisions` to locate secondary findings or a prerequisite supplied by another channel. A mounted React case, for example, can match through both runtime and bundle evidence while also reporting React DOM.

On static page and Chromium rows, each `without` item gives the target decision after removing one active page key across all sources. The renderer retains script evidence during this replay. A key marked `needs` in the CLI is necessary for that particular combined match. An unchanged match can still lose confidence. Two interchangeable checks may each appear dispensable, so test another distribution before removing either. These replays reuse the observations and never execute the app again.

## Investigating runtime evidence

After the [local application setup](#comparing-development-cases), run from the repository root.

```sh
vp run catalog evaluate sentry-browser --runtime-diff
vp exec node tools/catalog/cli.mts evaluate sentry-browser --runtime-diff --watch __SENTRY__ --json
```

This opt-in development mode implies `--render`. Each trusted recipe gets a fresh page. The first snapshot follows initial HTML and stylesheet setup, immediately before the application bundle. The second follows the optional click and ready selector. Inline setup in the initial HTML is already present at baseline. The CLI shows top-level changes. Each Chromium row in JSON has runtimeDiff.changes with path arrays, change kinds and types. Compare matching controls before promoting a path to a [runtime check](evidence.md#nested-runtime-checks).

New and replaced globals are explored automatically. Use `--watch A,B` to compare properties on pre-existing objects mutated in place. Only `--values` includes short primitive samples in the diff. Even paths and fixture markup may contain sensitive data. Use synthetic local fixtures and review output before sharing. This diagnostic never ships to the extension.

The walk skips accessors, function internals and repeated object identities. It explores up to twelve nested levels and 128 keys per object with a 4,096-entry traversal budget. Inspect truncated and skipped before interpreting absence. Aliases, short-lived changes and inaccessible objects can be missed. Proxy traps can run. A diff describes changes during a time window and cannot assign ownership by itself.
