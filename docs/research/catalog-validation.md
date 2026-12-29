# Catalog validation, December 26, 2026

**The three false package findings on the chart pages are fixed.** The packaged extension found 18 of 24 intended integrations. All 24 controls stayed clear for their assigned targets. Reviewing the other names in each popup exposed two false findings on one chart and a third on another. The [follow-up](#package-attribution-follow-up) retained every assigned result and removed those extra names. Small bundles containing only shared math helpers can now go unidentified.

The [expansion](catalog-batch.md) ended at 225 supported technologies. We froze the classifier at 16:01:58 UTC and assigned case selection and scoring to different agents. The case authors specified targets and controls without seeing predictions. The original trial used production catalog `22b442f42166c154`. Compared with the freeze, only the evidence wording and version fields changed in that trial. The follow-up records the separate JavaScript index digest. These small samples cover different failure modes. None provides a population estimate, and the examples are now public regression evidence. Keep them separate from future unseen trials.

## What the popup could identify

Each row covers four products, each with two positive patterns and two controls. Each column measures the same cases. Each case has one assigned target. The control counts cover that target alone, even when the popup names other technologies. Count Probable (Likely in the popup) and Confirmed. Figures in parentheses count Confirmed positives in the popup.

| Evidence set | Inert capture | Mounted page and runtime | Packaged popup | Target controls in popup |
| --- | ---: | ---: | ---: | ---: |
| [Libraries](../../tests/validation/libraries.mts) | 2/8 | 6/8 | 7/8 (7) | 0/8 |
| [UI components](../../tests/validation/ui.mts) | 6/8 | 6/8 | 6/8 (0) | 0/8 |
| [Service loaders](../../tests/validation/services.json) | 2/8 | 5/8 | 5/8 (3) | 0/8 |
| **All assigned targets** | **10/24** | **17/24** | **18/24 (10)** | **0/24** |

None of the 48 original capture signatures exactly matched the 2,774 development, 508 primary or 119 additional rows from the preceding batch. A [signature](../../tools/evaluation/score.mts) includes the target and observed inputs. Similar use patterns can still recur.

Each cold scan ran in a new Chromium 161 profile. The page and extension used the same loopback HTTPS replay. All 51 script candidates were analyzed, including inert service responses. No scans were interrupted. No script overflow, runtime failure or partial stylesheet coverage was reported. All three modes had zero activations on the 24 assigned controls.

- **Libraries.** We exercised classic and bundled jQuery, Bootstrap, Vue and React releases with neutral filenames. This removes product names and familiar CDN paths that an actual website might expose. Controls used Cash, Umbrella, Bulma, Pico, Petite Vue, Alpine, Preact and Lit. Each app passed its click or form check. Saved markup kept relative URLs, inline styles and serializable shadow content. The jQuery and Umbrella cart updates produced identical markup. So did the React and Preact counters and the two native disclosure controls. Bundled jQuery needed script evidence. The Bootstrap 3.4.1 panel opened and both scripts were analyzed, but only its jQuery dependency matched. We counted this once under Bootstrap. Generic legacy collapse attributes are [ambiguous](../../catalog/technologies/b/bootstrap/notes.md).
- **Components.** We captured generated CSS and removed scripts for the inert pass. Both dialog implementations, both styled-components examples and ECharts 4.9.0 and 5.6.0 matched. A checked Radix checkbox and an open Headless UI menu exposed React and lacked a qualifying product rule. The dialogs also served as each other's controls. Native elements, inline or static styles, SVG and canvas supplied the remaining controls. These related cases cannot support independent precision estimates.
- **Services.** The initial HTML was scored before executing inline loaders. The live page matched three intended integrations before interaction. Clicking four local buttons added Intercom and hCaptcha. Both self-hosted Matomo examples and a synthetic Mixpanel proxy stayed unmatched. These tests establish loader declarations or attempts. The responses contained no vendor code, so they cannot measure SDK fingerprints, initialization, tracking or the effectiveness of consent. Comments, historical copy and backend mentions remained clear.

## Additional names on the chart pages

The ECharts 5.6.0 bar chart also reported `gl-matrix` and `d3-shape`. The ECharts 4.9.0 line chart reported `gl-matrix`. Both legitimate React dependencies also appeared. Neither disputed package is in the [UI lockfile](../../tests/validation/ui/package-lock.json). We traced all eight and eleven respective `gl-matrix` votes to the matching zrender versions' matrix and vector helpers. Both `d3-shape` votes came from zrender's rounded-sector helper. Shared implementations can explain a match without establishing package ownership. These observations surfaced after the primary scoring and are separate from its controls.

After the local setup below, check the three individual zrender 5.6.1 modules with the built CLI.

```sh
scratch=$(mktemp -d)
for module in core/matrix core/vector graphic/helper/roundSector; do
  vp exec esbuild "tests/validation/ui/node_modules/zrender/lib/$module.js" --minify --legal-comments=none > "$scratch/helper.js"
  node dist/cli/index.mjs "$scratch/helper.js"
done
```

In the original index, the first two modules gave Confirmed `gl-matrix` with two and eight distinct base votes. The third gave Confirmed `d3-shape` with two. All three now return empty findings.

## Package attribution follow-up

The disputed findings concerned **two supported packages**. ECharts uses mount markup and resource URLs. The catalog has no zrender fingerprint record. Only the `gl-matrix` and `d3-shape` records claimed the shared implementations. Removing all variants of those helpers also protects pages where the scanner cannot identify the renderer. It leaves other evidence on the same page usable.

- [gl-matrix](../../catalog/technologies/g/gl-matrix/notes.md) lost 27 keys in 14 groups. Eleven groups overlapped zrender. Two more triggered a false positive in minified PixiJS. A dot product shared with d3-geo could corroborate other votes across scripts. Two of eleven focused positives now abstain. Both retain only an ambiguous pair. In 78 builds chosen to stress small imports, detections fell from 76 to 54. Twenty of the lost matches had only shared votes. Two retained a single vote.
- [d3-shape](../../catalog/technologies/d/d3-shape/notes.md) lost four geometry keys in two groups. Removing them alone also lost the 3.1.0 arc in readable, esbuild and SWC builds. Three forms of one setter now contribute a single vote alongside the existing centroid. All three older arcs matched again. The [selection rules](../fingerprints.md) require an exact, disjoint set of source functions for each shared implementation.

The production fingerprint index changed from SHA-256 prefix `d084830dfc479bf0` to `db0f0c6ed4afb001`. The local Chromium and Firefox builds contain identical index bytes. The [source receipt](../../tools/fingerprints/review.json) covers the ungrouped references. The engine, ownership observations, thresholds, original assignments and scoring stayed fixed.

| Replay | Original | Revised |
| --- | ---: | ---: |
| Confirmed package errors on the two local charts | 3 | 0 |
| Assigned positives in 48 Chromium trials | 18/24 | 18/24 |
| Assigned control activations | 0/24 | 0/24 |
| Published file and package pairs | 17/18 | 17/18 |
| Supported pairs in the fixed export replay | 212 | 212 |

The only changed popup findings were the three extra names. Both pages still showed Apache ECharts, React and React DOM. The [regression test](../../tests/validation/attribution.test.mts) checks both original bundles for stray votes, then adds genuine libraries in separate scripts. The [group tests](../../tools/fingerprints/grouped.test.mts) also check the scoped comparisons and older variants without installing optional packages.

An independent author froze 24 additional bundles with one label per package per bundle before scoring. Retained esbuild inputs supplied inclusion labels. Both indexes matched 12/12 gl-matrix and 10/12 d3-shape positives, including all eight positive labels alongside a chart or renderer. Six control activations fell to zero across 24 negative labels. Both indexes missed the same two d3-shape 2.1.0 symbol examples, each with just one vote. A second 12-bundle graphics sample retained 7/7 gl-matrix positives and 0/5 control activations. These static samples establish code inclusion only. They are separate from the 48 browser trials and the targeted stress tests.

The later [symbol generator follow-up](../../catalog/technologies/d/d3-shape/notes.md#symbol-generator-follow-up-27-december-2026) recovered both disclosed misses as Likely using structural evidence. All 24 positive labels matched and all 24 controls remained clear. This replay measures a regression fix because the author saw the two misses before writing the rule.

## Public homepages

A separate reviewer selected four organizations per publisher from [BigCommerce](https://www.bigcommerce.com/articles/ecommerce/ecommerce-marketing/), [Squarespace](https://www.squarespace.com/blog/businesses-launched-on-squarespace), [Framer customer stories](https://www.framer.com/stories/miro/) and [Webflow](https://webflow.com/customers). The [receipts](../../tests/validation/publishers.json) include individual sources, URLs, HTML digests and levels. Each homepage supplied one publisher label and one paired control. BigCommerce and Squarespace were paired, as were Framer and Webflow. We checked the organizations against the returned titles before scoring just the anonymous HTML. No site scripts ran.

| Publisher claim | Newly sampled usable pages matched | Paired controls activated |
| --- | ---: | ---: |
| BigCommerce | 1/3 | 0/3 |
| Squarespace | 3/3 | 0/3 |
| Framer | 3/4 | 0/4 |
| Webflow | 4/4 | 0/4 |

This gives 11/14 new matches and 0/14 paired controls. The previously reviewed White Stuff homepage remained unmatched, giving 11/15 across all usable pages. Duo Hue returned HTTP 404. We withheld both labels for that page. The original list was fixed before retrieval. We did not substitute another domain.

The [BigCommerce account](https://www.bigcommerce.com/articles/ecommerce/ecommerce-marketing/) describes different storefront architectures. White Stuff showed Nuxt, SportsShoes showed Next.js and Just Sunnies exposed Shopify markup. [Bilt's Framer story](https://www.framer.com/stories/bilt/) describes an earlier homepage project. The captured page exposed Next.js. Those four cases remain misses against the frozen claims. The current platform may be behind a custom frontend, limited to different routes, or changed. An alternate publisher also cannot prove absence. The sample does not establish four missing rules.

## Shipped JavaScript

An initial selection of 20 browser-facing npm packages produced seven paired scripts and source maps. Eleven had no eligible pair. Two exceeded the 8 MB archive limit. The seven pairs did not establish an embedded target, even where a wrapper expected the host to supply it. We left every target in this selection unscored.

<details>
<summary>First npm selection and exclusions</summary>

The first draw used the latest tag for each preselected package at collection time. We preferred explicit browser or UMD builds, then minified scripts, then other distribution files. Ties used descending script size and lexical path. There were no replacements.

| Outcome | Resolved releases |
| --- | --- |
| Paired script, no target established | `@sentry/browser@11.29.0`, `@sentry/react@11.29.0`, `react-datepicker@9.1.0`, `leaflet.markercluster@2.0.0`, `echarts-for-react@3.1.0`, `@nivo/pie@0.99.0`, `chart.js@4.6.4` |
| No eligible pair | `@storybook/preview-api@8.6.14`, `react-dom@19.3.1`, `react-select@5.10.2`, `@vue/runtime-dom@3.5.48`, `vue-router@5.7.7`, `react-bootstrap@2.10.10`, `@ionic/core@9.1.2`, `@splidejs/react-splide@0.7.12`, `react-leaflet@5.0.0`, `lit@3.3.3`, `@babel/polyfill@7.12.1` |
| Archive over the limit | `bootstrap-vue@2.23.1`, `pixi.js@8.24.0` |

We looked for mapped implementations of jQuery, React, Vue, Bootstrap, Swiper, Leaflet, ECharts, d3-shape, gl-matrix, lit-html, Preact, Lodash, Day.js, Moment, Axios and core-js. For example, Leaflet.markercluster expected Leaflet externally. Neither a dependency declaration nor an external reference established inclusion in the file.

</details>

A separately frozen sample of [eight standalone developer tools](../../tests/validation/releases.json) yielded ten shipped files with mapped target code from four releases. The remaining four releases had no qualifying pairs. Three had no external JavaScript maps. Monaco Editor had 14 maps without eligible mapped target code. We verified the archive, script and map digests, paired filenames and decoded segments naming original package files. Pairing used the archive path and the map’s file field. The three Swagger UI files had no source map comment. Only the JavaScript entered the parser. A mapping supports code inclusion, with no guarantee of execution. We assigned no absence labels.

Fox Dive matched **17/18** supported file and package pairs, all Confirmed. React matched 7/8, React DOM 6/6 and Redux 4/4. The GraphiQL 3.8.3 miss included React's JSX runtime only. Eight files also mapped to `lodash`. They produced Lodash family evidence and were excluded from the exact-package count because `lodash-es` is a separate distribution. The Swagger UI and Swagger Editor variants share substantial code, so these observations are correlated.

## Failed requests and confidence

The [browser regression](../../tests/browser/resource-timing.test.mts) compared HTTP 200 and 404 for six local script pairs. It verified the load or error event and execution of the successful body, removed the script element, then cleared the timing buffer. Each URL produced the same target level on success and failure. Clearing the remaining timing entry removed the target. The five cross-origin pairs exposed status zero in Chromium 161 without timing permission. The same-origin control exposed the two actual statuses. A separate Firefox 162 replay produced the same outcomes and statuses.

The original Leaflet 1.9.9 and Swiper 5.4.9 cdnjs control hits remain Probable. Made-up package versions on jsDelivr and unpkg and an example Google Tag Manager ID reached Confirmed on URL evidence alone. The [popup](../../apps/extension/README.md#what-the-labels-mean) explains this distinction. In a one-off HTTPS replay the extension's own fetch reported HTTP 404 for a same-origin missing script and unavailable for three failed cross-origin examples. A refetch cannot reconstruct what executed on the page.

The production digest changed from `54b90435ae9cf7ca` to `22b442f42166c154`. The complete catalog changed from `cebb45ed601ee882` to `380270f8b13b9fea`. Comparing the compiled objects found five changed reasons and the version fields. All other fields, scoring, discovery, thresholds and existing baseline and holdout labels stayed fixed. Focused comparison retained 43/43 positives and 0/55 control matches across Leaflet, Swiper, jsDelivr and cdnjs.

## Reproduce and extend

After the attribution fix, all 19 steps of `vp run verify` passed, including 262 Node tests, 1,464 markup fixtures, 13 timing checks and the toolbar and side panel smoke tests. In a separate replay of all 71 catalog bundle recipes, the two deliberately ambiguous imports were the only changed findings. All 47 recipes outside the two affected entries retained their findings and levels. The Firefox replay also passed the 1,464 markup fixtures and 13 timing checks. Only Chromium ran the packaged application trials.

Use the [project setup](../../CONTRIBUTING.md), Node 26, Chromium, OpenSSL and tar. The replay uses optional locked installs, including intentionally old releases. It serves them only over loopback and resolves other hosts to failure.

```sh
vp run optional install validation
vp run validation:local
vp run optional install fingerprints
node --test tests/validation/attribution.test.mts
vp run fingerprints comparisons --check
node tests/validation/releases.mts --download
vp run benchmark:collector --check
```

The [local runner](../../tests/validation/local.mts) reports the catalog version, asset digest, coverage, interrupted cases, identical captures, target levels and other findings. The 95 replay resources had manifest digest `77aaf8dfc64a6c2c5699742d57d1445a249e0f4c4ded6c7a2bac4573f47a514f`. After the build, use `node tests/validation/local.mts > local.json` for JSON without task output. The [release replay](../../tests/validation/releases.mts) downloads only labeled archives from npm on explicit request. For offline use, supply a directory of `<archive-sha256>.tgz` files instead of `--download`. It reads verified members without installing or executing them and [decodes each selected map](../../tests/validation/mappings.mts) to check the saved segment counts. The frozen positive labels are reused only if those counts agree. Rechecking live publishers would create a new sample. Their HTML is deliberately excluded.

For another batch, compare the fixed cases with this report, adjudicate new control hits and additional package claims, and repeat the [collector budget](../scan-performance.md#collector-budget) on an idle machine. Have independent reviewers freeze new applications and target labels before examining predictions. Report unavailable cases and duplicate inputs separately. Place any tuned case in regression coverage.
