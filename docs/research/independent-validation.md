# Independent validation, 27 December 2026

Production catalogue `ee650755b754ca87` at `1985363`. The highest priority finding is a false attribution of **Three.js to Earcut** in both GL map applications. No detector, threshold or previous label changed during this trial. These examples are now disclosed. Future runs on them measure regressions.

| Evidence supplied                        | Positive matches | Confirmed positives | Assigned control hits |
| ---------------------------------------- | ---------------: | ------------------: | --------------------: |
| Activated local applications and bundles |            16/16 |                  13 |                  0/35 |
| Inert publisher CDN declarations         |             6/11 |                   5 |                  0/15 |
| D3 modules in published chart bundles    |            23/24 |                  23 |            Unassigned |

The unit is one labelled technology per input. Likely and Confirmed qualify. Controls are prespecified other products on the same inputs. The chart rows have inclusion evidence only. Several observations share products, applications or source code. These ratios do not estimate accuracy on arbitrary live websites.

## Secondary attribution

The [map recipes](../../tests/validation/fresh/editors.json) triggered Confirmed Three.js. This product was outside the original control assignments. The MapLibre GL JS 1.15.3 app contributed four base groups (347, 76, 387, 315). Mapbox GL JS 3.37.1 contributed six (347, 270, 480, 371, 76, 315). Both published bundle maps include gl-matrix and Earcut. Neither lists a Three.js package input. The Three.js references at the trial revision included an Earcut implementation.

To isolate the cause, read the source maps in `tools/evaluation/rendered/node_modules` at `oldmap/dist/maplibre-gl.js.map` and `mapbox-gl/dist/mapbox-gl.js.map`. Extract the single `sourcesContent` item whose source is `../node_modules/earcut/src/earcut.js`. Pass each separately to the production scanner, with no page signals. They returned Confirmed Three.js with 10 and 9 distinct base groups respectively. Every group from the corresponding application appeared in the isolated source. These two post-hoc errors share a cause. The [subsequent attribution review](../../catalog/technologies/t/three/notes.md) removed these shared references. The figures above describe the original trial.

## Applications

Two independent authors supplied [editor and map interactions](../../tests/validation/fresh/editors.json) and [UI interactions](../../tests/validation/fresh/ui.json) without consulting detector implementations or scores. Each recipe specifies its imported package, expected response to an interaction or initialization, and competing products. No entry or starting markup was identical to an existing catalogue browser case. The locked renderer deliberately reuses versions from development. MapLibre uses the older installed alias because the current build needed an additional worker asset.

The [replay](../../tests/validation/fresh.mts) checks retained package bytes through the existing bundler and waits for the application result in an isolated Chromium 161 page with external requests blocked. The detector receives the live observations and minified application script. This bypasses extension acquisition limits and the popup. Starting markup alone matched 3/16, live page evidence 15/16 and bundle evidence 5/16. The jQuery calculator needed its bundle. Mapbox, Select2 and UIkit yielded Likely. All 16 apps completed.

## Declarations

A third independent author supplied [publisher examples with source links](../../tests/validation/fresh/cdn.json). Before scoring, two repeated URLs from development were removed (Swiper 12 bundle and Mapbox GL JS 3.37.0 script). Across the two cohorts, Mapbox and Ant Design package names were resolved to catalogue IDs and two Element UI control labels removed because there is no corresponding production entry. The replay evaluates declarations offline, without requesting or executing the assets.

- All three CKEditor URLs missed. The vendor host `cdn.ckeditor.com` serves a UMD script, a stylesheet and an older Classic build outside the two package CDN rules.
- MapLibre and Mapbox stylesheet declarations missed. Both entries restrict package detection to scripts. MapLibre's caret range also falls outside the shared version grammar. Mapbox uses its own host. Decide how to distinguish map styling from a loaded library before broadening either rule.
- Bootstrap, Vue, Leaflet and Swiper declarations matched. A URL alone cannot establish delivery or execution.

### Declaration regression replay

After the trial, [CKEditor](../../catalog/technologies/c/ckeditor/notes.md), [MapLibre](../../catalog/technologies/m/maplibre-gl-js/notes.md) and [Mapbox](../../catalog/technologies/m/mapbox-gl-js/notes.md) gained publisher or package stylesheet coverage. Catalogue `19edacb7fad95144` recovered all five disclosed misses as Likely. The same declarations scored 11/11 with five Confirmed and 0/15 assigned control hits. All 16 applications and 35 controls kept the decisions from the Earcut follow-up. The previous independent result remains 6/11.

A separate synthetic sweep checked package roots, explicit files, transformed scripts and initiator boundaries for 49 packages. All 1,781 checks passed for each of a numeric version, a literal caret range and an encoded caret range. These checks establish URL routing only. The Chromium development replay matched 128/128 positives with 0/54 control activations, including two new removed-link cases.

## Published bundles

The [chart receipt](../../tests/validation/fresh/charts.json) records five npm releases selected for visualization workloads. Before scanning, the existing source-map reader counted mapped segments for all ten catalogue D3 packages in distribution JavaScript with adjacent maps outside source directories. Only Recharts 2.15.4 and Vega 5.30.0 yielded eligible package labels. Plot had no matching maps. Vega-Lite and Vega Embed had no mapped target segments. Absence of a mapping supplied no negative label. Only JavaScript entered detection.

Recharts and modern Vega each matched all eight mapped D3 packages. Vega's ES5 bundle matched seven. Its d3-array code produced one base vote where the modern build produced three. Both variants include d3-shape. The two Vega outputs are correlated.

After disclosure, the [d3-array bisector check](../../catalog/technologies/d/d3-array/notes.md) recovered Vega ES5 as Likely. Catalogue `114d18c6095866d4` replayed 24/24 with no other chart decision changes. The application and declaration findings were unchanged. The original independent score remains 23/24.

## Replay

From the repository root with project dependencies installed, run the following. The final command downloads the two scored registry archives and checks the frozen archive, file and map hashes. An archive directory containing files named by SHA-256 with a `.tgz` suffix can replace `--download`.

```sh
vp run optional install rendered
vp exec playwright install chromium
vp run build
vp exec node tests/validation/fresh.mts > /tmp/fox-applications.json
vp exec node tests/validation/releases.mts --download charts > /tmp/fox-charts.json
```

The application and declaration corpus digest was `ee803e4385d5c12bc12ddee3cf620a044310803a8de98ac0829c0c2cc14cb7ee`. Compare the digest and catalogue version before interpreting reruns. Failed preparation or activation aborts the application run. The release report lists unavailable archives separately.

## Follow-up trial, 27 December 2026

Revision `bb1f3cc`, production catalogue `2fb6a491346f3e62`. The most important new error is a **Confirmed decimal.js finding on decimal.js-light**. This came from inspecting secondary results outside the assigned controls. The detector rules, scoring, thresholds and earlier labels stayed fixed. These cases are now disclosed.

| Evidence supplied                                                          | Positive matches | Confirmed positives | Assigned control hits |
| -------------------------------------------------------------------------- | ---------------: | ------------------: | --------------------: |
| [Activated applications](../../tests/validation/fresh/apps.json)           |              7/7 |                   6 |                  0/15 |
| [Inline declarations](../../tests/validation/fresh/declarations.json)      |             7/13 |                   0 |                  0/21 |
| [CDN declarations](../../tests/validation/fresh/distributions.json)        |              4/7 |                   2 |                   0/7 |
| [Recharts 3.5.1 D3 modules](../../tests/validation/fresh/next-charts.json) |              8/8 |                   8 |            Unassigned |

Three independent authors prepared the applications, inline examples and CDN examples without detector rules or prior scores. Before scoring, we excluded a Leaflet CSS URL already in development, normalized the CKEditor control ID and added Three.js as a MapLibre control. No remaining complete inline HTML, application entry or CDN URL repeated a tracked JSON example in the exact-string check. The authors reused public API patterns and locked dependencies. These are targeted variations and cannot estimate prevalence or overall accuracy.

The seven applications passed the retained-byte and Chromium readiness checks. Select2 was Likely. MapLibre GL JS 6.23.0 reached the requested location and zoom with an empty background style. Its published map includes both gl-matrix and Zustand's vanilla store. Quill depends on lodash-es and Select2 explicitly imported jQuery. The additional CDN findings corresponded to the declared hosts.

### Declaration misses

The inert cases measure declarations alone. A rendered page or fetched script may supply additional evidence. The inline examples are authored excerpts, including reduced configurations. They do not establish what a complete publisher page would emit.

- Statsig used `new window.Statsig.StatsigClient(`. The constructor check expects `new StatsigClient(`.
- Mixpanel used a named initialization queue, HubSpot queued a tracking path via `_hsq` and Meta Pixel queued consent via `fbq`. The inline rules look for a package import, a form creation call and a loader paired with the API respectively.
- MediaWiki supplied page configuration without `wgArticleId`. PrestaShop supplied a cart, page and language without the URL block or static token.
- Quill 1.3.7 used the publisher host `cdn.quilljs.com`. Ace used a cdnjs script preload, which the collector excludes from package matching. KaTeX used a CSS `@import`, which supplies no link or script URL to the inert collector. The latter two involve shared acquisition policy.

### Chart attribution

We reused the ten earlier D3 targets on newer major releases. Recharts supplied eight mapped targets, many with similar segment counts to the earlier release. Vega 6.2.0 mapped only its own entry, so it contributed no labels. We also looked for paired distribution maps in victory 37.3.6, @antv/g2 5.2.12, billboard.js 3.15.1 and @visx/xychart 3.12.0 without finding an eligible bundle. The eight observations share one bundle.

Recharts also reported Immer, React Redux, Redux and Redux Toolkit, consistent with its source map. For the decimal collision, extract `package/umd/Recharts.js.map` from the pinned archive and run `mappedSegments` with targets `["decimal.js", "decimal.js-light"]`. There are 3,661 segments for the light package and none for the full package. Pass the single `sourcesContent` member ending in `/node_modules/decimal.js-light/decimal.js` (selected by its source path) to the scanner alone. It yields five base groups for decimal.js, above the two required. The full bundle yields four groups (24, 4, 2 and 3), all present in the isolated source. The additional isolated group is 62. The catalogue names the full package. Treat this as a package attribution collision when reviewing reference selection.

### Reproduction

After the setup above, run the following. The combined declaration report lists inline inputs first, followed by CDN inputs. The application and declaration digest is `67132772d498f1a6fda5cedaac02e1c0451a96bcfb696ba59844d8b08a5d832d`. The original replay still scored 16/16 applications and 11/11 declarations with zero assigned control hits.

```sh
vp exec node tests/validation/fresh.mts followup > /tmp/fox-followup.json
vp exec node tests/validation/releases.mts --download followup > /tmp/fox-followup-charts.json
```

### Decimal regression replay

After disclosure, [removing shared decimal functions](../../catalog/technologies/d/decimal-js/notes.md) eliminated all decimal.js votes from both Recharts 3.5.1 and its isolated decimal.js-light source. The follow-up chart replay retained all eight D3 matches and every other secondary finding. The independent results above describe the original trial.

### Declaration regression results

After disclosure, catalogue `972b60370f0594d0` matched all 13 inline and seven CDN declarations on the unchanged follow-up corpus. All nine recovered findings were Likely. KaTeX also gained a cdnjs finding from the imported URL. All seven applications retained their decisions, with zero hits across the 43 assigned controls. The original replay retained all 16 applications and 11 declarations with zero hits across 50 controls. These are regression results.

The collector uses the declared destination of a preload and reads top-level import URLs from accessible stylesheets within the existing CSS budget. It does not fetch imports. Chromium 161 with requests blocked supplied the expected signals on all seven CDN examples. The Ace preload and KaTeX import added no scripts to the acquisition queue.

Across the nine affected entries, the separate development comparison retained 119/126 fixed positives, 0/43 control hits and matched nine added fixtures. Seven earlier misses remain outside this change. HubSpot's legacy form and CMS header and the Meta Pixel noscript image lack matching rules. MediaWiki startup timing would need to distinguish the startup query from other load.php requests. PrestaShop cart previews alone and theme classes remain ambiguous. Inline matching still compares literal text in one executable script, so comments may match and rewritten calls may escape detection.

## Closing trial, 27 December 2026

Revision `16c3af6`, production catalogue `f5d47df0c257707f`. Four independent authors prepared cases without detector rules or earlier results. We checked the hashes of the scanner, catalogue, signals, generated production module and renderer lock before and after scoring. No changes to detectors, thresholds, previous inputs or scoring. The examples below are now disclosed.

| Evidence                                                                 | Matched | Confirmed positives | Assigned control hits |
| ------------------------------------------------------------------------ | ------: | ------------------: | --------------------: |
| [Activated applications](../../tests/validation/fresh/closing-apps.json) |     6/6 |                   5 |                  0/10 |
| [Page declarations](../../tests/validation/fresh/closing-inline.json)    |    9/13 |                   0 |                  0/20 |
| [CDN and timing cases](../../tests/validation/fresh/closing-assets.json) |     4/7 |                   2 |                  0/14 |

The scores count Likely and Confirmed findings. These targeted variations reuse products, APIs and locked dependencies. The control assignments cover plausible alternative products on the same inputs. No unexpected attribution surfaced. Quill's Lodash family finding agrees with its lodash-es dependency, and CDN findings correspond to the declared hosts. No claim about live-site accuracy follows from this sample.

### Preparation and corrections

We normalized case IDs to catalogue IDs and checked authored application entries and HTML against development and earlier validation examples. We excluded a Statsig script differing only in its example key and two standalone URLs previously supplied in development. Of those two, Quill matched and the Meta Pixel script supplied through timing alone missed. The HubSpot loader case uses an illustrative account number. Its endpoint returned 410, so it tests presence only.

We removed external loaders from the Statsig, Mixpanel, HubSpot and Meta Pixel inline cases to isolate their declarations. This also removed the sole startup script from one MediaWiki page and two local theme scripts from PrestaShop in error. The first run scored 12/20. Restoring those two original inputs changed only the MediaWiki result. The other 18 declaration decisions and all six application decisions were unchanged. The table reports the corrected replay. The original four pages with their external loaders all matched. Only the Meta Pixel outcome depended on the loader.

### Findings

- Ace, Quill, Bootstrap, Leaflet and CodeMirror reached their expected interaction states and were Confirmed. KaTeX rendered MathML alone and was Likely.
- The isolated Meta Pixel example aliases the queue as `pixel` and assigns its properties through Object.assign. The two noscript image variants and the loader-backed example matched. The HubSpot form with only the ID-specific class `hs-form-<uuid>` lacks the standalone `hs-form` class. Its case is a synthetic sanitized example.
- Both MediaWiki startup declarations matched. The MonoBook stylesheet request has `only=styles` and no startup script. PrestaShop's `prestashop.on('updatedCart', ...)` hook and theme assets also missed.
- Three distribution variants missed. Ace preloaded the unminified cdnjs file, Quill imported the publisher's Snow stylesheet, and KaTeX supplied the cdnjs JavaScript file through script timing. The current rules cover the minified Ace file, publisher Quill script and cdnjs KaTeX stylesheet respectively.
- As a separate diagnostic, serve each of the 18 HTML cases locally in Chromium 161, block external requests and apply `default-src 'none'; style-src 'unsafe-inline'`. Run the serialized collector and replay page signals. Only the Google Tag Manager case changed primary outcome. The offline parser exposed the iframe, while Chromium retained fallback text and missed it. Both Meta Pixel images matched through the raw fallback check. The two synthetic timing inputs are outside this diagnostic.

### Decimal attribution

Separately, we checked four additional registry releases selected by the coordinator. Scan each published `package/decimal.js`, `package/decimal.mjs` and, where present, `package/decimal.min.js` independently with the frozen production scanner. Verify the archive's package name and version before scanning. All eleven files had distinct hashes. Full releases were Confirmed in 5/5 files with 12–55 base groups. The six light files cast zero decimal.js votes. No secondary findings appeared. These files share implementation history and are separate from the blind author sample.

| Registry archive                                                                                   | SHA-256                                                            |
| -------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| [decimal.js-light@2.3.1](https://registry.npmjs.org/decimal.js-light/-/decimal.js-light-2.3.1.tgz) | `5cf3bbfb16a49794c4dd62772d13b61ee1d4dc029d006fd4238558e144b9a193` |
| [decimal.js-light@2.5.0](https://registry.npmjs.org/decimal.js-light/-/decimal.js-light-2.5.0.tgz) | `21f9391100a92283ac9f44d4d49bf8606177d694fbcd78be11dcc7ebf07e962b` |
| [decimal.js@10.3.1](https://registry.npmjs.org/decimal.js/-/decimal.js-10.3.1.tgz)                 | `705b30a8dff25837b3e38402bf94247ad11eb94410b1d0dcfc92c174f3400dad` |
| [decimal.js@9.0.1](https://registry.npmjs.org/decimal.js/-/decimal.js-9.0.1.tgz)                   | `1b0bf2e693599403a35b9534bc105711d46503123d49c32f885b01d9589538b6` |

### Closing replay

After the setup above, run `vp exec node tests/validation/fresh.mts closing`. The corpus digest is `9590e0c7881528ad33b7cdb06fb224680a3401c33ac181c9c8e63982c344b865`. The first 13 declaration rows are page examples. The final seven are CDN and timing cases. The original and follow-up cohorts retained their earlier digests, all 54 matches and zero hits across 93 assigned controls.

### Closing regression results

After disclosure, production catalogue `a4d59cad4907b3bb` replayed the unchanged closing corpus with 6/6 applications, 19/20 declarations and 0/44 assigned control hits. Six misses became Likely with no changes to other decisions. The remaining MediaWiki stylesheet case is deferred. The results above remain the independent scores.

The Chromium 161 diagnostic now matches 17/18 HTML declarations, including the Google Tag Manager fallback through raw noscript text. The only miss is the same MediaWiki case. For the separate timing diagnostic, intercept the en_US Meta Pixel loader, unminified Ace script, minified KaTeX script and Quill Snow stylesheet locally. A fetch alone matched none of those product rules. Loading with the corresponding script or stylesheet element and removing it retained all four signals through Resource Timing.

Across the seven affected entries, fixed development decisions remained at 97/101 positives and 0/31 control hits. All 17 added cases matched. The four earlier misses are three ambiguous PrestaShop markup cases and an unverified HubSpot response header.
