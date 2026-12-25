# Phase 7.3 scan measurements

These are regression measurements from Fox Dive 0.1.0 at `83bad8d` in headless Chromium 161.0.8219.4 on Linux. We used the full production extension with one manifest change in a temporary copy. Moving the optional webRequest permission into the granted set models a returning user. No permission prompt or user decision time was measured. The popup, worker, parser and fingerprint database were unchanged.

## What reload adds

The [controlled replay](../tests/comparison/headers.mts) served 102 existing [infrastructure cases](../tests/infrastructure/blind.json) over loopback, preserving the [original exclusions](../tests/infrastructure/results.json). Each successful response contained the same HTML and selected response fields on both navigations. A fresh popup scanned each tab, rescanned without navigating and then performed Reload & scan. The two ordinary scans agreed on every case.

| Mode | Target positives found | Target controls triggered |
| --- | ---: | ---: |
| Ordinary | 4/51 | 0/51 |
| Reload with headers | 30/51 | 0/51 |

[Reload recovered 26 positives](../tools/evaluation/deployments/benchmark/headers.json) across 14 technologies and lost none. This measures the value of exposing available headers on a deliberately infrastructure-heavy set. It cannot estimate how often real sites send these fields. Keep ordinary scans as the default and offer reload when the user wants server or delivery information.

## Public page replay

The [timing runner](../tests/comparison/benchmark.mts) checks every cache entry against the [Phase 7.2 manifest](comparison.md) including the static module dependencies. It replays content type and allowed origins locally. The original delivery headers are absent, so this part measures reload cost and reliability. It cannot demonstrate real hosting attribution.

Each of the 14 routes ran twice, in opposite order, one profile at a time. The first scan opened a fresh popup one second after page load. Rescan immediately reused the worker on the same document. Reload & scan ran last in the same popup and included navigation. Cold and warm describe the scanner. The page had already loaded, and browser and OS caches may have been warm. This fixed order does not isolate worker startup from caching or page changes.

The [recorded observations](../tools/evaluation/deployments/benchmark/pages.json) use the popup’s [timing boundaries](../apps/extension/README.md#reading-scan-timings). Each `ms` tuple contains total, acquisition and analysis times rounded to milliseconds. Browser launch, initial page load, opening the popup and rendering its results are outside the timer. Engine startup overlaps acquisition. Total can include startup or messaging overhead. Phase medians need not sum to the median total.

### Results by scan mode

| Mode | Completed | Median total | p95 total | Median acquisition | Median analysis | Scripts analyzed |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| First scan | 28/28 | 210 ms | 1,291 ms | 75.5 ms | 99 ms | 176/190 |
| Rescan | 28/28 | 85 ms | 189 ms | 27 ms | 43.5 ms | 176/190 |
| Reload & scan | 26/28 | 215.5 ms | 2,004 ms | 142.5 ms | 42 ms | 174/188 |

Each completed scan returned the same sorted technology names at Likely or Confirmed as that route’s first scan. Both ordinary modes matched 24/24 positive observations and triggered 0/36 controls. Completed reloads matched 24/24 and triggered 0/24 controls. These observations repeat 12 distinct positive and 18 distinct negative pairs from a disclosed sample. The 95th percentile uses nearest rank on completed scans. Here it is the second slowest scan, so one route can dominate it.

- **Interrupted reloads.** Both attempts on `weather-app3` lost the popup connection when the page displayed a location-related alert during reload. Both ordinary scans had completed. The runner records each missing reload as `null`, excluding its six controls from scoring and its duration from latency statistics. This also removes one candidate script per pass. An initial exploratory run stopped at this event. We repeated the full cohort with interruption accounting.
- **Skipped scripts.** Each mode recorded 12 blocked or unavailable scripts and two HTTP 404s across both passes. A separate check of the six affected pages reproduced all seven skipped positions per pass. None of those script host and path combinations appeared in the captured cache. These are replay gaps. Their availability on a live visit is unknown. No parser failures or script-count overflows were reported.
- **Partial coverage.** Sixteen first scans, sixteen rescans and fourteen completed reloads reported partial stylesheet coverage. Every completed scan had runtime results. The popup counters only cover scripts discovered by the collector.
- **Slowest reload.** On `portfolio1`, acquisition took 2,082 of 2,094 ms. This includes the page navigation. A parser optimization alone would have little impact on that case.

## Reproduction

Score the saved evidence offline from the repository root.

```sh
results=tools/evaluation/deployments/benchmark
node tests/comparison/report.mts "$results/pages.json" "$results/headers.json"
```

For new measurements use the [comparison setup](comparison.md#reproduction) through the module capture step. The browser executes third-party code. Use a disposable environment and review the cache first. Run these commands sequentially with no competing benchmarks.

```sh
node tests/comparison/benchmark.mts "$work/cache" "$work/pages.json"
node tests/comparison/headers.mts "$work/headers.json"
node tests/comparison/report.mts "$work/pages.json" "$work/headers.json"
```

The runner rejects changed cache metadata or bytes. Investigate drift before collecting a new baseline. Never replace these results to accommodate a site update. The normal test suite validates the saved evidence without contacting deployments or enforcing machine-specific timing thresholds.

## Phase 9.2 — First visible match

The popup can show page findings while script acquisition or engine startup is still pending. A 300 ms delay in the worker keeps fast scans on the existing single-pass path. This is a presentation choice based on the earlier first-scan median, not a deadline for the whole scan. Discovery and worker launch happen before the timer starts. No preview appears if there are no visible page matches. Synchronous parsing alone cannot trigger the timer.

The final pass evaluates all available scripts and page signals together. It replaces provisional findings, including confidence and attribution. During an ordinary rescan the popup labels the previous list and keeps matching disclosures open. It discards the list when discovery identifies another document, on explicit reload or on error. No results are written to storage. The [toolbar regression test](../tests/smoke.mts) holds a local TLS connection open, checks for SvelteKit from page markup, then drops the connection. It checks the skipped file, the later Redux Toolkit match from inline code, interruption recovery and removal of stale findings on rescan.

### Controlled first-scan comparison

On Linux with Chromium 161, compare the unified build at 3e7e621 with the new popup. Use a fresh profile each time, alternating which build goes first in each pair. On a loopback page with a SvelteKit generator meta tag, insert an inert script element via innerHTML pointing to a loopback HTTPS port. Accept each TCP connection and close it after 1,200 ms without completing TLS. Browser retries can extend this delay. Poll the popup every 10 ms for SvelteKit in the results region and for Rescan becoming enabled. Times are milliseconds from popup navigation, rounded per run. This measures DOM availability, not first paint or the time from clicking the browser toolbar.

| Build | First visible match | Final report |
| --- | --- | --- |
| 3e7e621 | 2583, 2546, 2551, 2564 | 2583, 2546, 2551, 2564 |
| Progressive | 439, 450, 439, 456 | 2535, 2545, 2540, 2552 |

The median first match arrived about 2.1 seconds earlier on this deliberately stalled fixture. Both builds took about 2.55 seconds to finish. This small exercise cannot estimate the prevalence of slow requests or predict real-site speedups.
