# Fox Dive experimental catalog

Load dist/extension from the Extensions page in Chromium with Developer mode enabled. Alternatively extract fox-dive-100.zip and load that directory. The compact build remains in dist/extension-compact. Both use [the same acquisition and privacy model](../extension/README.md). The expanded build has the same name and icon. Disable the compact build when comparing them by hand.

## Organization

[Definitions](definitions.mjs) attach exceptions to the existing 100 API fixtures. [Compilation](compile.mjs) pools reference hashes, rejects ambiguous owners, builds helper and sibling references, and excludes evidence found in training builds without the target. [Registry](registry.json) records the decision inputs. The index uses two distinct hashes per package. The package definitions describe the semantic and page checks, which are still implemented in Rust and extension code. No user-supplied rule code is evaluated.

Specific evidence stays separate from family matches and runtime hints. Lodash evidence produces a family label because standalone methods and lodash-es share code. Core-js has a shared pool with core-js-pure. BugSnag and Motion can expose their underlying runtime. The 100 targets have different levels of coverage. Six lack two exact package hashes (lodash-es, lit, @bugsnag/js, redux-thunk, lit-element and motion). A fingerprint match establishes a threshold, not package authorship.

The [GPL community Wappalyzer fork](https://github.com/enthec/webappanalyzer/blob/main/src/technologies/s.json) informed the separation of DOM signals and implied relationships. The implementation uses independently written checks. A hash-like scoped class alone is a review hint. A resource with /_app/immutable/ in its path or SvelteKit generator metadata confirms a SvelteKit match and implies Svelte. Custom paths, missing CSS and non-default class hashes can hide clues. The Svelte effect check combines diagnostic strings with property evidence extracted by Oxc. It does not execute effects or prove a major version.

## Evaluation

Run the [100-package prerequisites](../hundred/README.md) first. From the root, use the locked inputs and Node 24.

```sh
for dir in catalog/inputs catalog/kit catalog/holdout; do
  npm ci --prefix "$dir" --ignore-scripts --legacy-peer-deps --no-audit --no-fund
done
mkdir -p generated/catalog
npm run catalog
npm run test:extension
```

[Results](results.json) compare exact package predictions against the earlier hybrid policy over 620 existing cases. External projects informed rule changes. Missing source-map labels do not establish false positives. Family and runtime outputs are recorded separately. The historical score uses cached JavaScript features with the original four structural checks. DOM and the new Svelte diagnostic check are tested separately, outside these totals.

[Holdout](holdout.json) uses a third direct release per package with the same test export, esbuild and Terser. Versions are locked and distinct from the two benchmark versions. This tests version and toolchain variation, not new application behavior. Its reference labels use esbuild output metadata before Terser. Both policies predict JSZip on the localforage example. Neither fixes that ambiguity. The comparison covers exact hits and excludes broader labels.

The page tests use prerendered Kit HTML with no JS input, isolated markup controls and 132 release fixtures without database hashes. The Chromium test loads a production-built Kit application and checks popup findings and evidence. It uses local scripts and the temporary activeTab permission. Browser acquisition includes modulepreload links observed in Resource Timing. These resources can be prefetched without execution.

See [framework and storefront tests](../frameworks/README.md) for the shared page rules and the STM Tuned coverage checklist.
