## Product grouping audit

2026-12-21 00:08:59 UTC. No focused development rows. The [locked builds](https://github.com/colecrouter/fox-dive/blob/95b135d2c3d8fe41080fbb323b7e5ab4eece9ce3/labs/workflow/quality/results.md) tested LitElement on 4.2.2, 4.1.1. One grouping pass took product hits from 0 to 6 of 6. Exact component hits stayed at 0. A sibling match cannot establish this package or active use. See [scope and controls](https://github.com/colecrouter/fox-dive/blob/95b135d2c3d8fe41080fbb323b7e5ab4eece9ce3/labs/workflow/quality/README.md).

## Frontend review, 27–28 December 2026

[Source](https://lit.dev/) · Started 23:56:14 UTC on `3316a8d`. No original focused cases were available. The fixed set starts with browser recipes before the rule or coverage change.

The Lit 3.3.3 custom element supplied litElementVersions with a string first entry where one JavaScript group was insufficient. Direct rendering through `lit-html` and an unregistered tag stayed clear. Do not promote the registry into a direct lit package hit.

One comparison. Fixed positives went from 0/1 to 1/1. Control hits went from 0/2 to 0/2. No cases were added after the freeze. No fixed regressions. Browser examples use original application code. Counts exclude boolean fixtures.

## Standalone JavaScript review, 28 December 2026

Started at 06:01:39 UTC on `981d491`. The isolated `--render --bundles` freeze used development plan `764910febf708dd2`. The [3.3.3](https://unpkg.com/lit-element@3.3.3/lit-element.js) and [4.2.2](https://unpkg.com/lit-element@4.2.2/lit-element.js) modules each earned one of two required fingerprint groups in the minified bundle recipes. The custom element browser application also missed in its script view. All three were missing a structural rule. Only the browser case matched via the existing version registry.

The [development source](https://unpkg.com/lit-element@4.2.2/development/lit-element.js) marks the class and passes it to hydration and polyfill support. The rule checks a positive `_$litElement$` assignment and a single-property `{LitElement: …}` call argument against one class binding. The subclass must define `createRenderRoot`, `update`, `render` and both connection callbacks. Reads of the marker, a tag registration and version strings cannot establish that implementation. The callee may be renamed. A shim reproducing the whole pattern could still match. Removing both calls or splitting the evidence across scripts can hide it.

The first iteration raised fixed standalone script hits from 0/3 to 3/3 and combined hits from 1/3 to 3/3. Fixed control hits stayed at 0/3. One added browser positive matched and one added control stayed clear. A synthetic second `var` initializer could replace the class without an assignment reference.

The second iteration rejected direct and conditional `var` redeclarations as well as reassignment. The final comparison on development plan `fb68042033cde595` and parser SHA-256 prefix `6d440763` preserved every fixed and added outcome. All four positives were Probable in the standalone script view. Each retained only one reference group. There were no control activations, regressions or new failures for LitElement.

The new positive renders through the template exports of `lit-element` without registering a tag. It retains the implementation and adds `litElementVersions`. A registered element built from `@lit/reactive-element` 2.1.2 and `lit-html` 3.3.3 rendered successfully with only the two dependency registries. Both applications requested the same neutral `app.js`. Direct CDN distribution remains untested. The secondary `lit-html` finding is expected. The class signature establishes implementation presence. It cannot identify the source import, tag registration or active use.

Both iterations replayed the [disclosed examples](../../../../docs/research/javascript-scope-review.md#lit-and-litelement) in production and development WASM. Each replay found 4/4 original and 6/6 supplemental positives, with control hits of 0/18 and 0/10 across distinct inputs. All four published production and development class modules matched. The ten sibling, polyfill and umbrella re-export modules stayed clear. These are regression checks. The Rust cases and applications use original examples based on the published structure.

A separate SWC 1.16.31 probe minified each published class module with `jsc.target` set to `es2022` or `es5`. Both ES2022 rewrites matched. Both ES5 rewrites retained the marker and support argument but lost the class syntax and all reference votes. These two misses require support for transformed prototype methods. They are outside the focused counts.

## Popup icon

This package shares its Lit product mark. The package label remains explicit. The asset is byte-identical to the [Lit icon](../lit/icon.svg), imported from [Simple Icons 16.41.0](https://github.com/simple-icons/simple-icons/blob/16.41.0/icons/lit.svg) under CC0 1.0 with path optimization by SVGO. Brand trademarks belong to their respective owners.

## Independent verification on 28 December 2026

The [first independent replay](../../../../docs/research/lit-element-validation.md) recovered four of five original applications, with 0/7 control hits. Related rewrites recovered 2/2 and stayed clear on one control. The 2.4.0 implementation and ES5 class transformations remain outside the demonstrated coverage. Direct evidence for LitElement does not settle the Lit umbrella import.
