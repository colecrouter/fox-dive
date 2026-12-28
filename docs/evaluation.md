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

The [opt-in local benchmark](research/local-benchmark.md) replays pinned releases in the packaged extension and scores every displayed finding. It has separate installs, labels and results. The [historical secondary replay](research/secondary-inventory.md) requires retained inputs and does not execute their scripts.

The [independent validation follow-up](research/independent-validation.md) covers fresh application interactions, publisher CDN declarations and mapped D3 modules in chart bundles.

The [December catalog validation](research/catalog-validation.md) compares static captures, activated local applications, service declarations, published bundles and publisher-attributed homepages. It includes the [collector budget](scan-performance.md#collector-budget) and setup for replay.

The [public deployment pilot](deployments.md) documents Phase 7 sampling, label boundaries and the opt-in live checks. Run those checks before comparing predictions on the pinned routes.

Production CI runs `vp run verify` and the [catalog-wide development check](#catalog-wide-development-check). See the [research archive](research/archive.md) for historical replays. The [current evaluation inputs](../tools/evaluation/fixtures/) keep development cases separate from baseline and holdout cases. The [pilot](https://github.com/colecrouter/fox-dive/blob/95b135d2c3d8fe41080fbb323b7e5ab4eece9ce3/labs/pilot/README.md) has a separate dependency lock and compares warmed analysis time with the pre-expansion catalog. A stable regression result does not establish accuracy on fresh websites.

The pilot counts Probable and Confirmed for recall. Its confirmed precision check uses the lower endpoint of a two-sided 95% Wilson interval. Related examples can violate independence. Thresholds, sample design and changes to a frozen corpus warrant separate review. Current evidence falls short of the 90% recall and 99% precision-evidence targets. Expansion remains paused.

The [contribution trial](research/contribution-trial.md) records the independent page and structural authoring exercises.

## Catalog-wide development check

Run the same check as [CI](../.github/workflows/verify.yml) from the repository root with Node 26. Run only trusted browser recipes. The optional installs use their own lockfiles and disable lifecycle scripts.

```sh
vp install --frozen-lockfile
vp run build
vp run optional install fingerprints
vp run optional install rendered
vp exec playwright install chromium
vp exec node tools/catalog/cli.mts evaluate all --render --bundles --jobs 2 --check-coverage --json > dist/development-coverage.json
node tools/catalog/coverage-summary.mts dist/development-coverage.json
```

The [development recipes](../tools/evaluation/fixtures/development/javascript.json) exercise standalone APIs and related packages. A focused technology with no other static cases gets its bundle recipes automatically. Otherwise add `--bundles` to include these cases. The report lists skipped IDs. The validator checks that the declared package contributes emitted bytes, including the target on positives and excluding it on controls. The optional `owner` identifies a contributing package for a structural check without a declared npm owner. It cannot override a declared owner. The optional `install` selects the locked inputs, development or rendered tree. The default is the current trainer install. A side-effect recipe has no named exports.

`coverage.groups` keeps every target, including those without cases. It reports hits in the entry's declared scope. Technology scores continue to count Probable and Confirmed alone. An implementation observation such as Open Graph is tracked separately. A family or runtime finding does not establish exact package identity. `controlSignals` lists channel activations even if the target never reaches reporting confidence. `activationOnly` lists channels that fired on positives without ever contributing to a target finding. See `rows[].contributors` to distinguish a direct finding or member of a strong combination from a coincidental signal. A browser case can contribute both a page finding and an independently matched JavaScript bundle. For timing controls, inspect `requestCount` and `serverTimingCount` even on cases that also include response headers. Investigate other reported products in `rows[].other`.

Distinguish the browser from the application. `builtPackage` names the package whose bytes the recipe bundled. `renderedWithoutBundle` and `runtimeWithoutBundle` flag cases where no positive or runtime activation, respectively, included a bundled application. A bundle could be a dependency or host, and an HTML-only recipe can assign a global by hand. Inspect the code, initialization or click and the comparison application. Record a simulation as such. Neither kind of recipe establishes independent coverage.

`coverage.diagnostics` preserves partial collection even on successful cases. It includes unavailable navigation timing, CSS restrictions, bounded searches, script overflow, oversized inline bodies and runtime sampling. A diagnostic explains a limit. Establish a causal miss by changing only the acquisition path or placement.

`--check-coverage` requires the complete development selection, rendering and bundles. It rejects missing positives or controls, control hits, missing JavaScript replay or controls, skipped browser or bundle recipes and empty runs. Every remaining positive miss and unobserved declared channel must match the [gap register](../tools/evaluation/fixtures/development/gaps.json). Record a responsible role in `owner`, a diagnosis and the next experiment that could change the decision. This role groups work in the backlog. The coordinator still records the person or agent assigned to the actual investigation. The key includes the ID, original signature and pattern for a case, or the ID and inactive channel. Duplicate, empty, stale and unclassified dispositions fail. Resolve a stale item by checking what changed and removing the entry only after verifying the recovery. A registered miss stays in the denominator. The CI summary exposes unresolved gaps even on success. This check does not certify recall, replace an independent distribution test or authorize shipping.

The [workflow review](research/detector-workflow-review.md) traces earlier failures. The [batch guide](research/contribution-trial.md#batch-handoffs) describes the separate release evidence.

## Focused evaluation

From the root use `vp install --frozen-lockfile` and `vp run build`. For bundle cases install the [trainer prerequisites](fingerprints.md#retrain-the-full-index). Run `vp run catalog evaluate bootstrap` or replace bootstrap with a technology ID. Use `trial` for the twelve-entry pilot or `all` for every development entry. Invoke `vp exec node tools/catalog/cli.mts evaluate ID --json` for machine-readable output without task banners. Page rules compile from current source. Every development run that loads the scanner checks `dist/development/scanner.json` against the WASM, fingerprint database, signals, source inputs and applicable draft. If a JavaScript draft differs from the installed sources, install it in an isolated build checkout and run `vp run build` there. A page-only substitution cannot rebuild the scanner.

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

For an exact script regression, supply a nonblank `js` string instead of HTML, requests or a bundle recipe. The scanner reads those bytes without executing or rebundling them. Fingerprint scoring includes raw scripts from active entries alongside development bundles.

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
vp run catalog evaluate bootstrap --render --bundles --freeze dist/research/before.json
vp run catalog evaluate bootstrap --render --bundles --compare dist/research/before.json
```

Snapshot format 2 stores structured decisions. Current snapshots also preserve each separate rendered view. A pre-view format 2 snapshot still compares combined findings, reporting `untestedViews` for any browser rows whose earlier views are unavailable. Earlier formats cannot be compared. For new [batch handoffs](research/contribution-trial.md#batch-handoffs) freeze an exact copy with `--draft` at the original revision before editing. The freeze includes the draft tree digest, `skippedBrowser` and `skippedBundles`. Both skipped lists must be empty at baseline and in the final report's `coverage.gaps`. Otherwise a later run could count pre-existing recipes as new cases.

The first command that scores cases creates an exclusive snapshot of input digests, labels, outcomes and build identifiers. Keep this file across iterations. Comparison rejects edited snapshots, a different ID selection, missing or changed inputs and changed labels. It matches by content even after renaming a pattern. Browser identity includes built assets, package version, readiness and interaction settings. Keep the browser version stable as well. Checksums catch accidental drift. Independent review still owns labels, semantic duplication and the decision to replace a snapshot.

Each fixed case is retained, recovered, unresolved or a regression. A regression exits nonzero, including a newly matched control. The comparison includes the baseline digest. It checks implementation regressions separately and records `viewRegressions` if a measured final view disappears, loses a positive or starts hitting a control. A combined runtime hit can otherwise hide a lost script detector. Snapshots also preserve contributing channels on static and rendered positives. A header can keep reporting Next.js after a DOM rule stops working. A `contributor.dom` regression records that loss. Older snapshots without contributors cannot test this unless you recover the original per-source observations. The inert pre-interaction view has no independent label. Review `initialChanges` separately. A late script may be absent before a click and present afterward. New cases have separate denominators and failures. Unresolved misses and new failures are reported for investigation. Changes between Probable and Confirmed appear in JSON. Review them separately. The development comparison has no effect on release thresholds.

## Reading the research matrix

For each target, the matrix counts examples where at least one check fired per channel. DOM includes inline text probes. Resources come from document URLs, timing from supplied or browser-recorded requests. One delivery can register in both. The separate serverTiming channel covers [document navigation metrics](evidence.md#navigation-server-timing). Runtime covers page-world bindings. JavaScript counts standalone target matches from bundle inputs and from the JavaScript view of rendered cases. A page match alone never increments that column. These columns overlap. Control activations identify shared evidence even below the finding threshold. JSON includes check keys, per-case evidence, secondary findings and reasons.

Read `coverage.groups[].checks[]` for each named page key. Its `sources` list contains `channel`, `positive` and `controls` counts. For runtime, `withBundle` counts activating positive browser rows with a bundled package. One row can activate several keys. A single key can appear on two sources. The CLI lists missing combinations for one entry. CI groups them by product in a collapsible table. These are diagnostic leads. [The per-check audit](research/check-coverage.md) shows how to investigate them without counting the same case twice.

An observed positive takes precedence over a manual status. JavaScript shows `scanned` when a bundle was analyzed without a positive match. Both measured statuses take precedence over older research notes. The JSON reason preserves the author’s original assessment. Other cells default to untested unless [research.json](../catalog/schemas/research.schema.json) explains what was investigated, unavailable or inapplicable. A blank cell is a research question. Look for an alternative usage that bypasses the strongest rule, even with perfect fixture results.

## Running local applications

Only run reviewed, trusted [browser recipes](../catalog/technologies/e/element-plus/browser.json). The optional flag executes HTML and bundled code. Each recipe gets a fresh Chromium context. The runner serves local assets at fixture URLs, blocks service workers and aborts other routed requests. CDN URLs are fulfilled from installed files. This is a test harness for trusted code. It does not measure live network behavior.

The entry can import pilot dependencies and mount into `root`. The named package must contribute emitted bytes for script cases. A stylesheet can use a CDN URL and be removed after loading to isolate timing evidence. The runner optionally clicks, waits for the ready selector to be attached and records the live document, runtime and resource signals. Choose a state that proves the intended interaction completed. JSON includes the first 2,048 characters of body markup for diagnosis. With an `entry`, the runner also analyzes the exact application bundle served to Chromium using the development build’s JavaScript scanner. Inline setup and blocked external scripts are outside this scan. Use separate bundle recipes for alternative exports or distributions. Review package attribution and controls manually. See the [first trial](https://github.com/colecrouter/fox-dive/blob/95b135d2c3d8fe41080fbb323b7e5ab4eece9ce3/labs/workflow/rendered.md).

### Explaining a rendered result

Run `vp run catalog evaluate react --render` or use `vp exec node tools/catalog/cli.mts evaluate react --render --json` for the full evidence. Each recipe contributes **one** combined outcome to the totals and snapshot. The CLI shows the initial, page, JavaScript and combined decisions for positives and activated controls.

- `views.initial` uses the original HTML in inert JSDOM. It cannot supply a key that disappeared during initialization.
- `views.document`, `views.timing`, `views.serverTiming` and `views.runtime` replay each source separately. `views.page` combines those sources, counting a key seen twice only once. Check the signal lists for individual activations even when a source alone produces no finding.
- `views.withoutRuntime` combines the document and both timing sources, excluding runtime and the application bundle. Compare it with `views.runtime` and `views.page`. A hit only in the combined page requires both runtime and another source. The same finding in each isolated view shows two independent routes on that input.
- `contributors` names the sources of a direct finding or satisfied combination. If one source supplies every key in a combination, a second source repeating only part of it can appear in `redundant`. This preserves the activation without awarding credit or reporting a lost channel when another source becomes sufficient. Both sources get credit if each supplies the whole combination. See the [Remix experiment](research/runtime-source-review.md#when-two-sources-repeat-the-same-key).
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
