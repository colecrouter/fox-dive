## Product grouping audit

2026-12-21 00:08:59 UTC. No focused development rows. The [locked builds](https://github.com/colecrouter/fox-dive/blob/95b135d2c3d8fe41080fbb323b7e5ab4eece9ce3/labs/workflow/quality/results.md) tested arc, line on 3.2.1, 3.1.0. One grouping pass took product hits from 12 to 12 of 12. Exact component hits stayed at 12. A sibling match cannot establish this package or active use. See [scope and controls](https://github.com/colecrouter/fox-dive/blob/95b135d2c3d8fe41080fbb323b7e5ab4eece9ce3/labs/workflow/quality/README.md).

## Grouped fingerprint attribution

2026-12-23 20:42 UTC. The focused evaluator had no rows before or after this pass. The [locked bundle replay](https://github.com/colecrouter/fox-dive/blob/95b135d2c3d8fe41080fbb323b7e5ab4eece9ce3/labs/fingerprint-inventory/audit.md) retained 12/12 exact hits in one iteration. Both layouts detected 4/4 [independent positives](https://github.com/colecrouter/fox-dive/blob/95b135d2c3d8fe41080fbb323b7e5ab4eece9ce3/labs/fingerprint-inventory/four/README.md) and 0/4 controls. These are static package checks.

The line, area and link context setters share an implementation. Count the complete reviewed set as one group. An arbitrary context setter or a second copy cannot establish ownership. All four independent positives matched.

## Chart attribution review

December 26, 2026, 16:56:40 UTC. The initial focused run had no cases. With the original index frozen, the [development rows](evaluation.json) scored 6/6 positives and 0/4 control matches. They exercise arc, line, area, pie, linkRadial and curveBasis from [d3-shape 3.2.1](https://www.npmjs.com/package/d3-shape/v/3.2.1). Controls used d3-path, d3-array, gl-matrix and Three.js. Secondary names agreed with the imported libraries and d3-path.

1. The [ECharts 5.6.0 bar chart](../../../../tests/validation/ui.mts) retains zrender 5.6.1's roundSector helper. Its intersect and cornerTangents implementations supplied two votes without d3-shape. The [6.1.0 comparison](javascript/comparisons.lock) reproduced both. Removing four variants cleared the renderer and preserved the ten focused cases, but [3.1.0](https://www.npmjs.com/package/d3-shape/v/3.1.0) arc fell to the centroid vote alone in all three builds.
2. Add the three observed forms of arc.padRadius from 3.2.1. The same code implements area.x1 and area.y1. The [two reviewed sets](javascript/selection.json) keep those variants together and separate from the context setters. The resulting 230 keys form 43 groups, down from 231 in 44. All three 3.1.0 arc builds now receive exactly two votes. The final focused comparison retained 6/6 positives and 0/4 control activations.

A generic fluent setter can match the new group. Repeated setters in different forms, alone and combined with all three isolated zrender helpers, supplied one vote. A second unrelated match could still produce a false attribution. Readable, esbuild and SWC builds of nine neighboring D3 packages and PixiJS supplied no d3-shape votes. Equivalent geometry, SVG output and the shared d3 namespace cannot identify d3-shape. In Chromium, d3-path alone exposed d3. Loading the shape distribution added d3.arc before drawing. Drawing an arc from a bundled import changed no globals.

Replaying single public exports in three builds each retained all 304 original matches out of 375. All 189 builds of 3.2.1 matched. The 71 unchanged misses on 3.1.0 included symbols, stack helpers, curves and a minified pie. Nine produced no votes and 62 produced only one. These are gaps in static evidence for older or reduced builds. The [independent sample](../../../../docs/research/catalog-validation.md#package-attribution-follow-up) also retained 10/12 positives with two 2.1.0 symbol uses still below threshold at one vote each. No thresholds changed. This review tests code inclusion and cannot establish execution.

## Symbol generator follow-up, 27 December 2026

At 05:24 UTC the static development freeze at `5a1891e` matched 6/6 positives and 0/4 controls. There are no browser recipes for this entry. Rechecked the 24 saved attribution bundles against their manifest hashes. The two disclosed d3-shape 2.1.0 misses each had one group. Both instantiate a symbol generator, unlike a standalone symbol object.

One iteration recognized the call in the published `src/symbol.js` that obtains the shape from one accessor and draws into the current context with the numeric result of another. Both forward this and arguments. A draw method or path operation alone is ordinary graphics code. The structural observation supports Likely and leaves the one-vote fingerprint unqualified. No changes to arc helpers, ownership groups or thresholds.

The fixed development outcomes held, and the added 3.2.1 symbol example matched with d3-path also present. Replaying the disclosed sample recovered the wye/star and diamond examples, taking d3-shape from 10/12 to 12/12 and retaining gl-matrix at 12/12 with 0/24 control activations overall. These cases informed the rule. Separately, triangle and square generators from d3-shape 1.3.7 matched structurally in readable and minified esbuild output.

The 375 single-export builds retained 304 matches. All six builds of the symbol generator across 3.1.0 and 3.2.1 showed the structure. The 71 misses in 3.1.0 remain, including symbol objects and lists without the generator, small stack and curve helpers, pointRadial and one pie build. A rewrite of the forwarded arguments or numeric coercion may also hide the call. Runtime globals and SVG output cannot establish package attribution here.
