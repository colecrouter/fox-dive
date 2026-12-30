# Phase 7.4 validation priorities

**Follow-up.** The [JSZip investigation](../catalog/technologies/j/jszip/notes.md) found a second collision with pako. The revised selection retains 56 JSZip keys. The [popup recovery check](../tests/smoke.mts) now exercises a local alert and manual retry. The rankings and measurements below describe the original audit at `2443712`. Use that revision to reproduce the original numbers.

The initial recommendation was to keep the index pending a narrow JSZip correction. Removing keys that never appeared in the export builds lost two known Zustand detections. Removing just the groups implicated by a standalone dependency cleared two reproducible false positives without losing a measured positive.

## What to investigate first

These priorities use the [settled popup reports](../tools/evaluation/deployments/comparison/settled/), the [pinned resources](comparison.md) and the [reload measurements](scan-performance.md). Count distinct routes once per technology. Rank reproducible errors ahead of additions. All 14 routes came from GitHub Pages by design. The counts describe this sample only. The original labels and blind scores remain unchanged.

1. **Correct JSZip attribution.** Both JSZip findings are suspect. The standalone dependency reproduces the detector error below. Test another release and independent builds before changing which groups ship.
2. **Recover interrupted reloads.** A location alert on `weather-app3` coincided with both lost popup connections, 2 of 28 reload attempts. Both ordinary scans succeeded. Twelve control observations were unavailable. Reproduce with a local alert and test reopening the popup during a reload before changing scan timing or permissions.
3. **Add hosting and asset delivery coverage.** GitHub Pages appeared on all 14 routes in the other popup, supported by the deployment records and hostnames. Start with default domains and test custom domains and lookalikes separately. jsDelivr appeared in two comparison results (`reactjs1` Docsify and `portfolio3` Devicon). A third route, `javascript-game3`, imported Three.js from the same CDN. Check script, stylesheet and module resources. A cdnjs asset on three routes cannot establish Cloudflare hosting for the document.
4. **Review two recurring library gaps.** Check existing core-js family attribution on `vuejs2` and `vuejs3` against the shared registry marker. An unused legacy polyfill on another route cannot establish execution. Popper had explicit 1.11.0 and 1.14.7 script references on `javascript-game1` and `portfolio4`. Test standalone and embedded copies with Bootstrap-only controls.
5. **Collect more cases before expanding one-offs.** Masonry, Docsify with Marked, Clipboard.js, Anime.js and Webpack each had one apparent route. Separate integration references such as OpenWeatherMap or Google Maps endpoints from observed requests. Check Google Fonts and jQuery CDN against actual resource loads.

Open Graph already lives in implementation details outside this comparison. A Google Analytics `gtag/js` URL alone cannot establish a Tag Manager container. Leave PWA, Twitter and React on the Nuxt route unscored. Fox Dive also surfaced React DOM on two routes, htm and bundled jQuery. Keep Lodash at family scope where the exact package is ambiguous.

## Fingerprint removal replay

The [audit](../tools/fingerprints/utility.mts) verifies byte equality with the built production index before changing anything in memory. It resolves ownership and collisions once, then filters the approved votes for each experiment. It never writes a reference, receipt or shipping asset. Keep rejected and removed observations available for future collision checks.

| Policy                    |   Keys | Index bytes | Supported pairs | Fixed hits / 18 | JSZip hits / 4 | Shim errors / 3 | Disputed sites / 2 |
| ------------------------- | -----: | ----------: | --------------: | --------------: | -------------: | --------------: | -----------------: |
| Full                      | 46,669 |     639,907 |             210 |              16 |              4 |               2 |                  2 |
| First key per group       | 17,233 |     237,374 |             191 |              16 |              4 |               1 |                  2 |
| Groups seen in exports    | 23,583 |     316,846 |             210 |              14 |              4 |               2 |                  2 |
| Keys seen in exports      | 13,915 |     187,865 |             210 |              14 |              4 |               2 |                  2 |
| Exclude JSZip shim groups | 46,659 |     639,777 |             210 |              16 |              4 |               0 |                  0 |
| No index keys             |      0 |       2,030 |               0 |              14 |              0 |               0 |                  0 |

Sizes include record headers before compression. The empty index leaves structural detection and the separate Solid signals intact. First key follows the reviewed input order within each record. Group policies retain every variant of the selected function.

- **Stored exports.** For each of 202 minified export builds, count exact packages reaching two distinct votes and present in retained package metadata. Several packages can qualify per build. No policy produced an unexpected pair. This check excludes family, runtime and structural evidence. These builds already informed collision screening and the two observed subsets, so preserving 210 pairs alone says little about generalization.
- **Fixed bundles.** Rebuild the [baseline](../tools/evaluation/fixtures/bundles-baseline.json) and [holdout](../tools/evaluation/fixtures/bundles-holdout.json) with the same installed inputs. Score Confirmed or Likely for the named target with the shipping parser and engine. Each split had eight of nine positives on the full index. All policies passed all 18 negative controls. Zustand useStore and useShallow were already missed. Both export-based filters also lost devtools and subscribeWithSelector. These disclosed cases are regression checks.
- **Coverage limits.** Only 8,226 of 17,233 record-local groups appeared in the exports. The largest records were Effect (574 of 8,336 keys seen), Three.js (469 of 3,203) and Angular core (1,223 of 2,723). Prioritize additional entry points and build variants for those packages. An unseen key may protect a distribution absent from this sample.

## JSZip investigation

The Nuxt vendor script on `vuejs2` and the application build on `vuejs3` each supplied the same four JSZip keys. Use `vp run fingerprints explain HASH` to trace them.

```text
21fa9a6360ed8e120cc9d18e
427b7f49826a8d3000890663
dcb68ba9560fc6ff397bc237
cbe2dbda2e24ca4edfaf42e9
```

JSZip 3.10.2 embeds the standalone setimmediate 1.0.5 source. The original shim alone did not trigger JSZip. Both esbuild and SWC minifications did. The targeted experiment excludes every JSZip group hit by any standalone variant, including aliases. That removed ten keys across four groups in `dist/jszip.min.js`. A group with an anonymous name may cover unrelated functions. Review those aliases before promoting an exclusion.

The four positives are the original JSZip distribution, its esbuild and SWC variants and the distributed minified file. They represent one release. The shim controls were chosen after inspecting the hits. Losing both website findings does not prove JSZip absent from either site. Keep the standalone tests as controls and obtain independent validation before shipping a change.

## Repeat the audit

From the repository root with the [build prerequisites](../CONTRIBUTING.md), run

```sh
vp run optional install fingerprints
vp run build
vp run fingerprints utility
vp run optional clean fingerprints
```

To include the two website artifacts, pass the module cache directory from the first two [comparison capture commands](comparison.md) to `vp run fingerprints utility` before cleanup. The audit checks their pinned digests and parses the files without executing them. Without a cache, `siteHits` is null. The report includes source groups, per-record support and individual failures. The Phase 7.4 index SHA-256 was `ac9e6e693d78e87b1a8f960ec605425c1138760b83e0effe6101ea973f4ee8dc`.

## Further detector research

Investigate the [six independent misses](https://github.com/colecrouter/fox-dive/blob/95b135d2c3d8fe41080fbb323b7e5ab4eece9ce3/labs/fingerprint-inventory/four/README.md), stylesheet coverage after pruning, and managed hosting attribution.
