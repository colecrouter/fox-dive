# Fox Dive research archive
For current catalogue work start with [evaluation](../docs/evaluation.md). These directories have different roles.

- [Fingerprint inventory](fingerprint-inventory/README.md) supplies the production observation collector, tracing and regression tests.
- [Pilot](pilot/README.md) and [workflow](workflow/README.md) supply fixtures, locked case sets and browser recipes. Keep blind inputs separate from authoring.
- The historical replay suite below has its own dependencies. Its results describe the revisions tested. The [contribution trial](../docs/research/contribution-trial.md) and [parser comparison](https://github.com/colecrouter/fox-dive/tree/9f458bc23179ce0c6b6cfd4eeecdec02ceb57b91/labs/parser-bench) are archived separately.

These experiments are outside the production npm and Cargo workspaces. Paths in historical notes such as "sandbox root" mean this directory. From the repository root, build production once and initialize the isolated environment.

```sh
npm ci
npm run build
cd labs
npm ci --legacy-peer-deps
node prepare.mjs
```

The preparation step copies the current WASM and seeds missing experimental databases. It never promotes research outputs to production. The shared Rust source is in [crates/fingerprint](../crates/fingerprint).

- [Original corpus](#bundle-detection-lab), [scaling](scale/README.md), [ownership](ownership/README.md) and [parser experiments](pipeline/README.md)
- [Catalog training](catalog/README.md), [public samples](frameworks/README.md) and [browser stress tests](tools/benchmark/README.md)
- [Extension usage](../apps/extension/README.md)

The optional full replay uses the prepared generated corpus, external snapshots, and framework fixtures. See [native setup](native/README.md), [100-package setup](hundred/README.md) and [framework setup](frameworks/README.md) before running `npm run labs` from the repository root. The root production verification is independent of these downloads. Historical scores are snapshots and may change on reruns.

# Bundle detection lab

Run `npm ci` and `npm test` with Node 24. Run `npm run evaluate` to rescore the last build. Open report.html for filters. summary.json contains counts and results.json includes per-build evidence samples. Generated entries, bundles and the ground-truth manifest live in generated/. Only execute trusted fixtures. JSDOM runs the output of each local build.

## Experiment

31 fixtures × four pipelines = 124 browser bundles. Each is scored independently for three libraries. The 88 positive and 284 negative decisions count imports, even when optimization erases all evidence. Four versions of a fixture are correlated. Mixed builds count once for each target. No filenames, maps, manifests or runtime globals enter the detector. The name baseline searches raw code, including any retained comments. The other methods parse emitted JS with Acorn.

- esbuild minification, Vite 8 production defaults, webpack 5 production defaults, and SWC minification of unminified esbuild output. SWC shares esbuild's module selection. Each entry must produce the expected value in JSDOM.
- References use full namespace imports of RxJS 7.8.2, Effect 4.2.1 and jQuery 3.7.1, with and without esbuild minification. Older fixtures use 7.5.7, 3.14.21 and 3.6.4 respectively. The detector does not infer versions.
- Automatic signatures exclude features shared with another reference or tslib. Thresholds are exploratory. Require three distinct strings of at least eight characters including static templates, five distinct property names of at least five characters, or two distinct function fingerprints. Fingerprints hash the postorder sequence of at least 24 AST nodes with operators, literal values and noncomputed member names, dropping local names. Two of three combines these tests by majority.
- Curated rules require UnsubscriptionError, unsubscribe and _finalizers for RxJS, two distinct effect/ or ~effect/ strings for Effect, and jquery, addBack and ajaxSettings properties for jQuery. Revised replaces ajaxSettings with the jQuery window error string after seeing Slim fail.
- The first 21 fixtures informed development. Later includes nine additional examples plus a plain assignment control. The revised rule has seen this set. No external validation, version classification, multi-chunk aggregation or speed testing was attempted.

## Interpretation

For an extension, start with the curated markers. Report uncertainty for isolated utilities. The RxJS identity and plain assignment outputs are byte-identical within every pipeline. Effect Data and Array retain the curated markers only under webpack in this experiment. Function matches are useful supporting evidence but even a DOM alternative such as Cash can trigger jQuery. Test future rules against independent application builds before treating these counts as field accuracy.

## Round 2 — split browser applications

Run `npm run apps` to build, execute and score the 32 local app variants, or `npm run score` to reuse their compiled files. `npm run all` runs both rounds. Open [the comparison](lab/report.html) or inspect [per-build evidence](lab/results.json) and [counts](lab/summary.json). The previous round stays separate.

Each app validates orders with Zod, filters dates with Day.js and loads a route on click. A fresh Node process with a JSDOM document checks the lazy route renders the correct total. These are authored fixtures with a shared shell, not a sample of deployed websites. Svelte uses compiled components and Angular uses JIT or standalone signals, not CLI AOT. Solid covers v1 and v2 reactive primitives. Query denotes TanStack Query core, including its React adapter. Toolkit denotes Redux Toolkit, not plain Redux. Bundles target ES2022. SWC minifies esbuild's split ESM. webpack uses explicit Terser because the default produced broken output in local smoke tests.

The harness checks declared imports against source map package paths, including Angular's upstream source paths. For SWC these are the esbuild maps before final minification. The detector sees only JavaScript. It merges the sets extracted from every emitted JS chunk in each single-route build. This approximates observing a completed navigation. The entry-only baseline reads main.mjs alone, not its dependencies. Every target was deliberately placed behind the click. The baseline cannot estimate the percentage of libraries missed on a typical website.

### Interpreting the comparison

The first 20 cases informed two revisions. The 12 in lab/holdout.mjs were scored after freezing the revisions. They share scaffolding and package versions with those first 20. Each app has four correlated builds. The extra cases include an intentionally similar store and a help-text fixture containing framework strings. All 10 revised-hybrid false alarms came from those two cases. Counts here cannot establish a real-world false positive rate.

- Curated checks strings and properties. Automatic requires two distinct normalized function hashes unique within the reference corpus. References include full minified and unminified esbuild builds, with shared helpers, React, Redux dependencies and standalone Solid signals excluded from unique evidence.
- The first hybrid accepts a curated rule plus one function, two strings or six properties, or five functions plus two strings or six properties. The revised hybrid also accepts a Zustand object pattern or an alternative Toolkit marker with structural evidence. See lab/detect.mjs for exact conditions.
- In results.json, rule, automatic, initial and high are the frozen experiment booleans. The high field denotes the revised hybrid. The separate confidence field records the conservative policy chosen **after** reviewing results. Two function matches earn high, other curated or revised-hybrid matches go to review, and none means insufficient evidence. These labels are heuristics without probability calibration. On the additional cases 34 true and zero false matches reached high, 7 true and 12 false went to review, and 7 true cases remained undetected.
- No runtime budget, exact version inference, remote crawling, arbitrary third-party execution or browser extension was part of this test.

## Full Rust/WASM pipeline

See the [Oxc comparison](pipeline/README.md) for build and verification instructions. The [report](pipeline/report.html) compares the complete in-memory detectors, including fingerprint generation and matching.

## Cross-version resilience and scaling

See the [experiment notes](scale/README.md) for the release split, controls, packed hash format and timing protocol. Run the [comparison](scale/report.html) locally to filter by library and release group.

## External validation and compact fingerprints

See [the resilience experiment](resilience/README.md) for the external corpus, selection rules, Zustand scope check and timing methodology. Run `npm run resilience` in the prepared sandbox.

## Fingerprint ownership and structural fallbacks

The [ownership experiment](ownership/README.md) tracks reference source packages, adds RxJS and Effect consumers, and tests two structural checks. Run `npm run ownership` in the prepared sandbox.

## Native structural checks and browser timings

The [MV3 benchmark](native/README.md) tests Oxc semantic checks, Redux Toolkit slices and Solid signals attribution. Run `npm run native` in the prepared sandbox.

## On-demand Chromium extension

See [Fox Dive](extension/README.md) for installation, evidence labels and coverage limits. The prepared build lives in ../dist/extension. Run `npm run test:extension` for regression and Chromium popup tests.

## 100-package benchmark

See [catalog scaling and attribution](hundred/README.md) for the two-release evaluation, mixed bundles, external audit and package registry. Run `npm run hundred` in the prepared sandbox.

## Experimental catalog and SvelteKit

See the [100-target extension](catalog/README.md) for family handling, additional version references, negative controls and page evidence. Run `npm run catalog` after the hundred-package experiment.

[Workflow trial](workflow/README.md) compares focused development results and two independent validation rounds.
