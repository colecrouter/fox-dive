# Product grouping and fingerprint coverage

December 2026. The [per-entry audit](results.md) covers all 100 reference packages. Of these, 89 had neither page checks nor a structural reason. The other 11 have additional routes, which this bundle-only exercise cannot fully evaluate. Existing focused evaluation had no cases for the affected component entries. The baseline used the same generated scripts before regrouping.

## Decisions

- Combine Redux, Redux Toolkit, React Redux and Redux Thunk. Keep React and Reselect independent. Redux itself reached 10/12, Toolkit 12/12, React Redux 9/12 and Thunk 0/12. Thunk has one accepted key, below the two-key base threshold. Grouping cannot rescue a standalone miss.
- Keep Preact Signals distinct. The adapter and core each matched 12/12 and the renderer matched its own 12/12. Core alone did not report Preact. These fixtures support identifying standalone Signals.
- Group Lit, lit-element and lit-html under Lit. The wrapper and element examples carried lit-html evidence. Label the D3 group “D3 modules” because its modules are independently usable. The internal group key d3-array makes no claim that the array module was detected. Consult evidence for actual modules.
- Grouping accounted for 18 additional Lit and two D3 product hits. The raw detector counts did not change. In the 89 fingerprint-only entries, 59 matched every build by component and 65 by product. There were 724 component hits and 770 product hits across 888 builds. These are build cases, not estimates of website recall.
- Prioritize attribution review for joi and markdown-it. Both matched all isolated cases but have suspicious hits in both Swagger applications. Prior [source location checks](../../hundred/audit.json) point to unrelated implementations. The [application replay](applications.json) flags ten findings on five applications for review. Missing map entries alone do not prove false positives. Inlined dependencies and incomplete source maps are possible.
- Floating UI core and nanoid each reached 2/12 and Valibot 4/12. Fast XML Parser matched the parser but missed the builder. Jotai matched useAtom but missed atom. Lodash intentionally reports family evidence, excluded from strong matches. Low coverage alone is insufficient grounds to hide a correct finding.
- For the next product decision, consider a collapsed dependencies section for small utilities such as classnames, clsx, mitt, events and fast-deep-equal. Utility is a separate editorial decision. This audit changes no visibility thresholds.

## Reproduction and limits

From the repository root, build production assets, install the [trainer](../../../docs/fingerprints.md#retrain-the-full-index) and install dependencies in labs, labs/hundred/current and labs/hundred/older using their locks and legacy peer resolution. The application replay also needs the [archived corpus](../../native/README.md).

```sh
node labs/workflow/quality/build.mjs
node labs/workflow/quality/score.mjs | node labs/workflow/quality/report.mjs
node labs/workflow/quality/apps.mjs
```

The [API list](../../hundred/apis.txt) includes training exports. Thirty-one packages repeat the same export, so those run six builds each. Sixty-nine run twelve. Nearby releases, repeated bodies and related toolchains are correlated. Source membership comes from bundler metadata before SWC minification. Unmapped wrapper code can disappear while a dependency remains detectable. The ten archived applications are previously examined regression examples. No holdout labels or release criteria changed.
