# Compact fingerprints and binding checks

Run `npm run resilience` from the prepared sandbox root with Node 24. Open [report.html](report.html) to toggle the Zustand check. The default engine and database remain unchanged.

For a clean setup, run the [scale prerequisites and benchmark](../scale/README.md#reproduce), then `sh resilience/fetch.sh`, then `npm run resilience`. The optional fetch script downloads seven pinned npm archives and builds three GitHub revisions in generated/oss using their lockfiles. Use an isolated environment because Vite executes third-party build configurations. The script disables install hooks and turns off slash-admin's visualizer auto-open. It skips finished app builds and refuses to overwrite partial app directories. The detector never executes the scanned bundles.

## What counts as evidence

[corpus.json](corpus.json) records file names, JS digests, versions or commits and an example mapped source per target. We scan the selected published entries and mapped Query Devtools JS builds, plus every JS file directly under dist/assets in the three app builds. Truth requires a source-map segment pointing into a recognized node_modules path. Missing or rewritten paths can hide dependencies. This measures code shipped across the selected assets, including lazy chunks, without determining what a page loads or uses. The ten projects are a convenience sample with three deliberately selected Zustand apps. None supplies a mapped RxJS, Effect, jQuery, Angular or Toolkit positive.

[evaluate.mjs](evaluate.mjs) freezes four databases before scanning external projects. The previous selective database needs two original or eight expanded distinct hashes. RxJS, Svelte and Toolkit have expanded sets. New selectors block hashes seen in 53 background packages or negative training examples for that target. As before, Angular fixtures are excluded when scoring RxJS because it may be transitive.

- Stable only requires presence in at least two of three reference cohorts, grouping compiler variants together. The original Solid cohort contains two releases.
- Compact greedily covers the most training examples still below six original or twelve expanded matches, breaking ties by cohort support and then hash. These redundancy goals leave the two/eight decision thresholds unchanged.
- Union retains both selections. Packed files store library names, group counts and 96-bit hashes. Sizes use gzip level 9 and exclude WASM, the JS scope checker and the in-memory index.

The 128 app builds and 99 release builds informed selection. The 33 additional release builds were previously inspected in the scale experiment, so they are regression tests. The 44 negative builds and ten external projects do not train the selector. See [results.json](results.json) for individual votes and totals. The compact policy plus scope missed three Solid 2.0.0 builds among the 99 and detected all 33 additional builds. The only external miss was rrweb Player, whose source map shows Svelte's older runtime layout. The Svelte references target v5. Both false Svelte hits from the larger databases came from clsx in Redoc and slash-admin, as shown by [the four mapped functions](collisions.json). Svelte imports clsx in its shared attributes module. Compact selection happened to omit the offending evidence. Future reference generation should track function ownership explicitly.

## Scope and timing

[store.mjs](store.mjs) resolves identifiers using Acorn and eslint-scope. It requires a getter and setter sharing state, comparison and merge operations, and a common listener set for subscription, removal and notification. These checks do not prove execution order or package origin. A hand-written equivalent passes. Renamed API keys, changed implementation patterns and functions split across scopes can evade the rule.

The optional Rust feature store-candidates collects enclosing function byte ranges for objects with getState, setState and subscribe. [fast.mjs](fast.mjs) checks these slices and falls back to the chunk on syntax errors. Slices can lose outer bindings, including shadowed globals. Top-level stores without a containing function are skipped. The benchmark asserts identical scope decisions and scored compact predictions against full-chunk analysis on 314 cases. It loads the packed file into a reverse index and uses the Oxc debug export for feature transfer.

[fast.json](fast.json) reports milliseconds for in-memory JS encoding, WASM extraction, feature transfer, matching and scope checks. External timings use three warm Node runs per project and report medians. scopeMs includes candidate retrieval and JS checking. Candidate discovery runs inside the Oxc walk and is included in total ms. The separate full-chunk scope times in results.json are single observations. File I/O, network, initial WASM loading and index construction are excluded. Browser latency and extension package cost remain unmeasured.
