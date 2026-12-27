# Independent validation, 27 December 2026

Production catalogue `ee650755b754ca87` at `1985363`. The highest priority finding is a false attribution of **Three.js to Earcut** in both GL map applications. No detector, threshold or previous label changed during this trial. These examples are now disclosed. Future runs on them measure regressions.

| Evidence supplied | Positive matches | Confirmed positives | Assigned control hits |
| --- | ---: | ---: | ---: |
| Activated local applications and bundles | 16/16 | 13 | 0/35 |
| Inert publisher CDN declarations | 6/11 | 5 | 0/15 |
| D3 modules in published chart bundles | 23/24 | 23 | Unassigned |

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
