# Evaluating detection quality

## Evidence and responsibility

Compilation establishes implementation. Fixtures show behavior on known inputs. Independent evaluation requires unseen examples. Reviewers decide whether the signal belongs to the product and whether the sample supports the claim.

## Independent inputs and derived cases

Follow [batch handoffs](research/contribution-trial.md#batch-handoffs). Freeze labels, provenance and bytes before predictions. Preserve parent digest, transformation and hashes for isolated signals. Replay identical inputs on both revisions. Check semantic overlap even when digests differ.

## Reading a case result

The [scorer](../tools/evaluation/score.mts) compares one target with its label. A positive counts as a hit at Probable or Confirmed. On a negative, the same levels count as a false positive. Other technologies go in `other` for review. A case labeled for React alone says nothing about whether Vue is present.

Inspect secondary hits and reasons even on passes. Weak evidence falls below threshold. Classify each miss as missing rule, unavailable acquisition, unsupported mechanism, removed code, ambiguous attribution, invalid label or regression. Check collection diagnostics before changing rules.

## Checks and benchmarks

See [local benchmarks](research/local-benchmark.md), [deployment sampling](deployments.md) and [independent validation](research/independent-validation.md) for different populations and limits.

## Catalog-wide development check

`evaluate all --render` batches ordinary HTML in Chromium, using a fresh inert document per case. Custom URLs, style or link markup, and synthetic timing cases still use JSDOM. Focused and frozen evaluations retain their existing document path.

The CI replay with `--check-coverage` enforces non-bundle `evaluation.json` labels by input signature, including cases shared with fixtures. Run this step after `vp run verify` to check catalog regressions. Disclosed observations retain their separate gap policy.

```sh
vp install --frozen-lockfile
vp run build
vp run optional install fingerprints
vp run optional install rendered
vp exec playwright install chromium
vp exec node tools/catalog/cli.mts evaluate all --render --bundles --jobs 2 --check-coverage --json > dist/development-coverage.json
node tools/catalog/coverage-summary.mts dist/development-coverage.json
```

Inspect `coverage.groups` for untested targets and `coverage.diagnostics` for partial collection. Check package identity and application readiness separately from browser success.

## Focused evaluation

Use the setup above through the build, adding optional dependencies for the selected cases. Run `vp exec node tools/catalog/cli.mts evaluate ID --json` for clean output. Add `--render` and `--bundles` for trusted applications and bundles. Keep `inspect` page fixtures separate. For changed JavaScript install the draft in an isolated build checkout and [rebuild the scanner](detector-builds.md).

Optional evaluation.json in a technology directory is an array of objects with pattern, source, expected (boolean), html and optional requests (an array with name and initiatorType). Requests simulate timing observations. The optional responseHeaders object supplies [selected document fields](evidence.md#selected-response-fields).

```json
[{"pattern":"late script","source":"https://example.org/docs","expected":true,"html":"","requests":[{"name":"https://example.org/sdk.js","initiatorType":"script"}]}]
```

Static HTML runs without scripts. Use `js` for exact script bytes or a [bundle recipe](../catalog/technologies/z/zustand/evaluation.json) for imports. Use a real alternative dependency for a negative bundle.

### Explaining a bundle result

`base` counts distinct source groups and `expanded` counts distinct hashes. The two thresholds are alternatives. Solid signals use only the base threshold. `votes` ties each contribution to a zero-based script index. Repeated groups across files count once. Compare group numbers only within a record and the same asset digest.

Check structural hits separately from exact vote qualification.

## Comparing development cases

Use [prepare and submit](detector-handoffs.md) for controlled trial drafts. For manual comparisons choose a unique snapshot path and repeat the same draft and flags. Edit between the last two commands.

```sh
vp run optional install rendered
vp exec playwright install chromium
mkdir -p dist/research
vp run catalog evaluate bootstrap --render --bundles --freeze dist/research/before.json
vp run catalog evaluate bootstrap --render --bundles --compare dist/research/before.json
```

The first command that scores cases creates an exclusive snapshot of input digests, labels, outcomes and build identifiers. Keep this file across iterations. Comparison rejects edited snapshots, a different ID selection, missing or changed inputs and changed labels. It matches by content even after renaming a pattern. Browser identity includes built assets, package version, readiness and interaction settings. Keep the browser version stable as well. Checksums catch accidental drift. Independent review still owns labels, semantic duplication and the decision to replace a snapshot.

Report retained, recovered, unresolved and regressed cases separately from additions and new failures.

## Reading the research matrix

Find unused page keys under `coverage.groups[].checks[]`. Check sources and isolate a variation that bypasses the winning rule. Observed positives override manual status. Record remaining channel limits in `research.json`.

## Running local applications

Only run reviewed, trusted [browser recipes](../catalog/technologies/e/element-plus/browser.json). The optional flag executes HTML and bundled code. Each recipe gets a fresh Chromium context. The runner serves local assets at fixture URLs, blocks service workers and aborts other routed requests. CDN URLs are fulfilled from installed files. This is a test harness for trusted code. It does not measure live network behavior.

### Explaining a rendered result

Compare `views.initial` (inert markup) with rendered `document`, `timing`, `serverTiming` and `runtime` in `views`. Check `contributors` for combinations and `withoutRuntime` for independent page evidence. A null JavaScript view means no standalone result was available. Inspect each `without` decision to test necessity. The final decision can combine page and bundle findings.

## Investigating runtime evidence

```sh
vp run catalog evaluate sentry-browser --runtime-diff
vp exec node tools/catalog/cli.mts evaluate sentry-browser --runtime-diff --watch __SENTRY__ --json
```

Compare before and after initialization on a positive and a working control sharing the dependency. Record the action and isolate the changed binding.

New and replaced globals are explored automatically. Use `--watch A,B` to compare properties on pre-existing objects mutated in place. Only `--values` includes short primitive samples in the diff. Even paths and fixture markup may contain sensitive data. Use synthetic local fixtures and review output before sharing. This diagnostic never ships to the extension.
