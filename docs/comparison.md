# Comparing extension popups

Phase 7.2 uses the [deployment pilot](deployments.md) frozen at `40382a9`. It compares what a user can find in an ordinary popup on the initial route. Neither extension was given the judgments. No detector rules were changed.

## Results

| Replay | Fox Dive positives | Wappalyzer positives | False positives per tool |
| --- | ---: | ---: | ---: |
| Direct references, before label review | 10/12 | 10/12 | 0/18 |
| Static imports added, after review | 12/12 | 8/12 | 0/18 |
| Same imports with longer waits, after review | 12/12 | 12/12 | 0/18 |

The only blind prediction run used direct document references. Both extensions found all six development positives, four of six blind positives and zero of 18 explicit negative pairs. Both misses were on routes whose entry scripts imported their runtimes as ES modules. The replay had omitted those imports. Counting those as detector failures would confound acquisition with recognition.

After opening the labels, we repeated **all 14 routes** with [16 additional resources](../tools/evaluation/deployments/comparison/modules/extra.json). The [module collector](../tests/comparison/modules.mts) parsed static imports, re-exports and exact import-map entries without executing the downloaded code. Both runs requested all additional modules. The only unused available file was a legacy polyfill. This is a diagnostic replay of disclosed cases.

- On `calculator3`, both extensions now reported React. Fox Dive also listed React DOM and htm. Those two extra findings were outside the labels.
- On `javascript-game3`, Fox Dive reported Three.js. Wappalyzer reported GitHub Pages alone.
- On `vuejs2` and `portfolio4`, Wappalyzer returned empty lists despite previously displaying Vue, Nuxt and jQuery on those pages. The new modules belonged to other routes. A single run is insufficient to attribute these changes to detector coverage.

### Timing sensitivity

The [longer repeat](../tools/evaluation/deployments/comparison/settled/) used the same module cache. We increased the pre-navigation delay from 750 ms to 5 s, the post-DOMContentLoaded wait from 3 s to 6 s and the Wappalyzer popup settling delay from 1 s to 3 s. Fox Dive waits for scan completion. All three reports cover the same 14 routes, including two without labels.

Fox Dive returned identical sets on all 14 routes across the two module runs. Wappalyzer changed on eight, recovering all four missed positives. Several waits changed together, so this cannot isolate a cause or establish a speed advantage. Phase 7.3 should measure repeated cold and warm scans separately and distinguish empty responses from stable absences.

On the longer repeat, Fox Dive listed 38 distinct route and name pairs and Wappalyzer listed 70, including GitHub Pages on every route. Fox Dive surfaced React DOM, htm, Lodash and JSZip where Wappalyzer did not. Wappalyzer surfaced Masonry, Docsify and Clipboard.js where Fox Dive did not. These extra findings need adjudication. The counts reflect different scopes as well as recognition. The 18 controls came from only four pages and cannot establish general precision.

## Inputs and procedure

- Fox Dive 0.1.0, full production extension built from `40382a9`. Wappalyzer 6.12.15, unpacked from [Chrome Web Store](https://chromewebstore.google.com/detail/gppongmhjkpfnbhagpmjfkannfbllamg) package SHA-256 `ee28e0ff04cfcf8aaa8716b14e92ad6da089cadd4c696f0f60fcfeda397a0e8a`. Chromium 161.0.8219.4 on Linux.
- The [capture script](../tests/comparison/capture.mts) fetched each pinned document and directly referenced scripts and stylesheets under its route or on selected CDNs. Of 119 unique URLs requested, 118 succeeded. A calculator stylesheet was unavailable. Two references outside the allowed hosts were skipped. The [manifest](../tools/evaluation/deployments/comparison/cache.json) records content digests, MIME types and allowed origins. No third-party code or browser profiles are checked in.
- The [runner](../tests/comparison/run.mts) serves the same bytes to each extension over local HTTPS at the original hostnames. Each page gets a fresh Chromium profile with only one extension. In the default run, after DOMContentLoaded and a three-second wait, the runner opens the real toolbar popup, waits for results and records unique names. Client-side fragment changes are allowed. Other URL changes invalidate the scan.
- Missing resources get a local 404 or fail name resolution. Secondary imports, images, API responses, service behavior and live delivery headers are outside this replay. No optional reload was requested. The runs compare the same captured inputs, but asynchronous execution can still change what a popup observes.
- The [scorer](../tests/comparison/score.mts) checks both reports against the same cache, browser version, route list and every labeled script digest before counting a pair. Fox Dive counts Confirmed and Likely. Wappalyzer counts displayed technologies once across categories. The scorer normalizes punctuation and case and accepts Vue.js and Nuxt.js spellings. A parent framework needs its own result. Unlabeled findings remain unscored.

## Reproduction

To rescore the saved predictions offline from the repository root, run

```sh
results=tools/evaluation/deployments/comparison
node tests/comparison/score.mts "$results" "$results/fox.json" "$results/wappalyzer.json"
node tests/comparison/score.mts "$results" "$results/modules/fox.json" "$results/modules/wappalyzer.json" "$results/modules/extra.json"
node tests/comparison/score.mts "$results" "$results/settled/fox.json" "$results/settled/wappalyzer.json" "$results/modules/extra.json"
```

For a fresh run, build Fox Dive, install Playwright Chromium and provide OpenSSL and an unpacked Wappalyzer extension. Set `WAPPALYZER` to its directory. Use a disposable environment suitable for executing third-party scripts. The cache contains downloaded code. Review it before replay and delete it afterwards.

```sh
work=$(mktemp -d)
node tests/comparison/capture.mts "$work/direct"
node --experimental-vm-modules tests/comparison/modules.mts "$work/direct" "$work/cache"
node tests/comparison/run.mts "$work/cache" dist/extension "$work/fox.json"
node tests/comparison/run.mts "$work/cache" "$WAPPALYZER" "$work/wappalyzer.json"
node tests/comparison/score.mts "$work/cache" "$work/fox.json" "$work/wappalyzer.json"
```

For the direct-only comparison use `$work/direct` in place of `$work/cache`. For the longer repeat set `FOX_REPLAY_SETTLED=1` on both runner invocations and choose fresh report paths.

Preserve both reports before inspecting judgments. On an incomplete scan, investigate the failure and rerun the pair into fresh output files. A new capture can change as public resources drift. Compare manifest entries by URL because parallel downloads can change serialization order. The exposed labels are now regression evidence for future detector changes.
