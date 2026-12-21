# Phase 4 pilot decision

**Pause expansion at 50 additions.** The fresh static sample missed the 90% recall target. The confirmed findings provide insufficient evidence for 99% precision.

## Independent validation

Three implementation agents contributed 50 page detectors without engine changes. Three separate validators received technology names and a fixture format in clean contexts. They used public examples with synthetic identifiers and some simulated versions. The [suite](blind/) records sources per technology. The [freeze](freeze.json) records the catalog version and thresholds set before scoring, plus a suite digest pinned on first evaluation. The digest guards replay against edits. It does not establish independence by itself.

[Chromium replay](holdout.mjs) parses the HTML into inert documents, blocks network requests and runs the production page collector and scoring logic. It excludes two exact matches to author fixtures, one Hexo positive and one Google Analytics negative. Each ID retains at least two different positives and one control. Distinct HTML is checked automatically. Semantic diversity needs human review.

- [Fresh results](holdout.json) show 59/121 positives detected, including 43 confirmed and 16 probable. Frameworks and UI scored 22/37, integrations, analytics and CMS 21/40, libraries and tooling 16/44. Ten IDs matched every example, 32 matched some and eight matched none.
- No target triggered across the 99 negative controls. The other pilot findings were Google Analytics in a Tag Manager control and Hugo in a Hexo control. Both were present. Each row is scored only against its named target.
- The illustrative two-sided 95% Wilson lower endpoint for 43/43 confirmed matches is 91.8%. Even a perfect run would require at least 381 independent confirmed findings for a 99% lower endpoint. Related synthetic examples are correlated and do not represent production prevalence.
- Script-bearing examples scored 15/50 and examples without scripts 44/71. This split is descriptive. The sample mixes rendered components, asset references, setup code, comments and attribution links. A loader may create DOM the replay never sees. No remote assets, dynamic resources or bundled JavaScript fingerprints were analyzed in this test. These scores cannot estimate full extension recall.

## Regression evidence

The [initial run](original-results.json) detected 17/22 locally bundled targets. The five misses now contribute probable evidence through AngularJS generated binding markup, UIkit alert attributes, a Vue 3 Element Plus button and anchored SVG markers for Mapbox and MapLibre. MapLibre 1.15.3 emitted both namespaces, so the Mapbox rules exclude dual-marked markers and canvases. Element UI 2 on Vue 2 served as a collision control.

The [updated run](results.json) caught 23/23 targets including the older MapLibre release, with 12 confirmed and 11 probable. Four controls were clean. These are development regressions after tuning. The harness verifies pinned package inclusion with esbuild, renders locally in Chromium and replays the HTML. Alternating 25 and 75 rules with warmed WASM analysis, two warmups and six measured runs gave 744.1 vs 744.3 ms summed per-case medians. The 10% timing budget passed locally. Startup, messaging and network costs remain unmeasured.

The [audit](audit.json) checked 231 pilot fixtures and 48 archived OSS snapshots with no lost earlier findings. Two reciprocal Google tag controls matched as expected. All 50 entries have a website, description, category and source notes. KaTeX and Monaco still lack icon candidates. No artwork was copied. The 330 historical JavaScript regressions passed separately. Agent billing and token costs were unavailable.

## Next round

Move this suite to regression use after review. Split the next independent sample into rendered pages and static resource evidence. Pair setup snippets with actual locally rendered output where feasible. Keep ambiguous credits and comments separate from active technology evidence. Prioritize component variants and versioned resource paths with near-neighbor controls. Freeze the revised catalog before exposing new examples. Evaluate precision on separately labeled, representative pages before expanding.

## Replay

From the production root run npm ci and npm run build, then install Chromium with npm exec -- playwright install chromium. The pilot has a separate dependency lock. Only execute trusted fixture code.

```sh
cd labs/pilot
npm ci --ignore-scripts --legacy-peer-deps
npm test
npm run gate
```

The last command intentionally returns nonzero while rollout evidence is insufficient. It adds conservative coverage and precision-evidence checks. It does not authorize expansion automatically. The optional public-page audit needs the original labs/generated/site-sample cache. The [baseline](baseline.json) freezes the 25 original IDs. Run the audit at this pilot revision, since it treats all later IDs as additions.

## Catalog migration replay

The freeze retains the original catalog version. The separate replayVersion identifies the migrated catalog, including JavaScript-only metadata. Only entries with page checks participate in this pilot. The commands above now write audit.json, results.json and holdout.json under labs/generated/pilot, keeping the initial reports intact. The gate compares those replay files to the rebuilt source version and original suite digest. Replaying the same examples supplies regression evidence only.

The [workflow trial](../workflow/README.md) introduced workflowVersion as the current replay target. The original version, migrated replayVersion, dataset digest and thresholds are retained. These pilot examples have now informed rules and are regression data.

The CDN migration replay uses cdnReplayVersion with the same suite digest and thresholds. Earlier frozen identifiers remain recorded for the historical reports.
