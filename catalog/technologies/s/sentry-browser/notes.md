# Sentry

The service finding covers Sentry SDKs and loader integrations, including self-hosted deployments. The stable ID remains sentry-browser. The npm package field identifies the reference fingerprint source. A finding cannot establish a hosted account, enabled telemetry or event delivery.

## Original browser package trial

Started 2026-12-20 23:09:58 UTC with no development cases. Before editing rules, froze six retained browser exports, six other bundles and four simulated requests. Initial detection was 6/7 positives and 0/9 false positives. The missing rule was for the scoped npm entry on a CDN.

The [browser package](https://www.npmjs.com/package/@sentry/browser) and [upstream source](https://github.com/getsentry/sentry-javascript/tree/develop/packages/browser) expose browser integrations alongside re-exports from [core](https://www.npmjs.com/package/@sentry/core). Checked the installed 10.22.0 and 11.28.0 package manifests and ESM files. One iteration added a probable rule for these exact module paths on unpkg and jsDelivr. A URL can exist without successful initialization. Reject a generic global, loader, ingest request or DSN as proof of this package. A framework wrapper may genuinely embed the browser SDK. We cannot infer direct dependency or active reporting.

Fixed results were 7/7 and 0/9. Added markup was 2/2 and 0/3. The two locally bundled applications had no page match and the core control stayed clear. This is unavailable acquisition in the page-only run. The [paired scan](https://github.com/colecrouter/fox-dive/blob/95b135d2c3d8fe41080fbb323b7e5ab4eece9ce3/labs/workflow/ten/scripts.mjs) detected both 10.22.0 scripts through the full JS index. Scope and both captureException imports stayed clear. The bundler removed all browser-owned bytes for the re-export, so calling that a missed browser package would be misleading. The Bugsnag control also yielded its own browser package. Stop here pending independent validation. Self-hosted scripts need JS acquisition. Compact-index coverage was not measured.

## Runtime follow-up

Fresh Chromium contexts, minified npm builds 10.22.0 and 11.28.0, external requests blocked. Core setUser created window.__SENTRY__ in both. Retaining init without calling it and constructing breadcrumbsIntegration alone produced no Sentry global. Default init with a dummy DSN also created __sentry_instrumentation_handlers__. Disabled init with defaultIntegrations false lacked that handler property. Neither npm build exposed window.Sentry in these runs. See the [loader documentation](https://docs.sentry.io/platforms/javascript/install/loader/) for another distribution.

Both init variants in both versions had the value sentry.javascript.browser at __SENTRY__[version].defaultCurrentScope._client._options._metadata.sdk.name, where version comes from the carrier. This private path is a research candidate. Test framework adapters and multiple SDK versions before promotion. At the time of this experiment the runtime collector could only check top-level globals. Even disabled clients can expose this name.

## Product detection, 2026-12-20 23:19:02 UTC

Started at 9/11 development positives and 0/13 false positives. The first iteration added private client metadata and the paired [loader APIs](https://docs.sentry.io/platforms/javascript/install/loader/) with a synthetic loader shape. Runtime differences exposed sentry.javascript.browser in 8.55.0 and 10.22.0 and sentry.javascript.react in @sentry/react 10.22.0. A core-only user context added the registry without client metadata. Bare globals, a single method and accessor properties remain insufficient. Loader tests simulate the public API and do not exercise the remote loader.

The second iteration added the React ESM distribution from the installed package manifest. Fixed results reached 10/11 and 0/13. New development cases reached 6/6 and 0/5. Constructing a standalone breadcrumb integration provides no global evidence. This acquisition gap is covered by the paired full JS scan. A replay of the previously disclosed application cases detected two of three via runtime and all three with JS. The manual client was never registered on the current scope. Both core controls stayed clear. No fresh holdout claim. Private fields, multiple concurrent SDK versions and custom scope management can defeat the runtime path.

## IndexedDB attribution

Started 2026-12-24 01:15 UTC at 2a0bb67. The initial suite scored 11/11 positives and 0/14 false positives. With rendering it scored 16/17 and 0/18. The existing browser breadcrumbs case constructs an integration without initialization and lacks page evidence. The separately analyzed JavaScript bundle matches.

Two disclosed [localForage controls](../../l/localforage/notes.md#independent-validation) use [idb-keyval](https://github.com/jakearchibald/idb-keyval) 6.2.2. An esbuild migration script and a Terser autosave script each supplied exactly two Sentry votes. Both originate from the IndexedDB request wrapper in the [browser offline transport](https://github.com/getsentry/sentry-javascript/blob/develop/packages/browser/src/transports/offline.ts). The outer promisifyRequest and its nested Promise executor represent one shared operation. Neither identifies Sentry. Test both against the public offline transport export, other SDK exports, ordinary storage modules and the two reported cases. Generic IndexedDB use or a queue name alone cannot establish service presence.

One iteration excluded [both function groups](javascript/selection.json) after ownership resolution. The four affected keys remain in the reference history. The [packed-index test](../../../../tools/fingerprints/grouped.test.mts) checks the published and minified pairs in both development and production. A nested callback can correlate with its enclosing function, so inspect both when investigating two-vote matches.

- The two application cases lost both votes. Replaying all 20 disclosed files changed no other findings. Standalone idb-keyval 5.1.3 and 6.2.2 ESM and CommonJS distributions each went from two votes to zero. The 6.2.2 compatibility and UMD files stayed clear.
- Browser bundles re-exporting makeBrowserOfflineTransport retained 11 votes on 10.22.0 and 13 on 11.28.0, down from 13 and 15 respectively. The current export is now a development case.
- With the export added before filtering, the frozen rendered suite scored 17/18 and 0/18 both before and after. All seven SDK bundles matched. The page-only breadcrumbs miss remained. Secondary hits were unchanged. Run `vp run evaluate sentry-browser --render` with the optional fingerprint and rendered dependencies installed.
- The production utility replay retained 210 supported export pairs and 16/18 fixed positives with no false positives in 18 controls. The prior Zustand misses were unchanged.

These are development and regression results. The localForage batch informed the fix and cannot serve as blind validation for Sentry. Coverage of custom offline transports and other SDK versions remains uncertain.

## Independent validation

On 2026-12-24 an independent author prepared 22 distinct scripts without access to the detectors or earlier cases. Labels cover presence of the browser SDK in the delivered JavaScript. Predictions for facca7f and ccd0c39 were frozen before opening labels. Both used the same production parser and scoring rules. A clean install and rebuild reproduced every checksum and every prediction. No sample JavaScript was executed.

| Index | SDK hits | False positives | Votes across combined controls |
| --- | ---: | ---: | ---: |
| facca7f | 8/10 | 1/12 | 2 |
| ccd0c39 | 8/10 | 0/12 | 0 |

Both indexes found the 6.19.7 debug distribution and application bundles using 7.60.0, 7.120.4, 8.55.2, 9.47.2, 10.78.2 and 11.29.0 (two builds). The tested integrations included tracing and replay. The 11.29.0 CommonJS case retained 38 of 40 votes. Both indexes missed the 4.6.6 minified and 5.30.0 ES6 distributions with zero votes. These are legacy fingerprint coverage gaps. Lowering the vote threshold would not help.

The only changed classification was idb-keyval 6.3.0. Its two votes disappeared. The remaining controls covered Dexie, Workbox background sync, Airbrake, Rollbar, Bugsnag, localForage, stacktrace-js, Amplitude, Segment, Datadog logs and p-queue. Combining all controls in one scan was a separate diagnostic. This trial does not measure live initialization, page-only breadcrumbs coverage or web-wide accuracy.

### Secondary findings

The popup would show @bugsnag/browser as Confirmed on Airbrake 2.1.9 (18 votes) and stacktrace-js 2.0.2 (20 votes). Neither build's esbuild input metadata listed a Bugsnag module. Both included stackframe and error-stack-parser. The [Bugsnag follow-up](../../b/bugsnag-js/notes.md#shared-stack-utilities) reproduced the votes with standalone stack utilities. These cases are now disclosed.

### Reproduction record

Applications used esbuild 0.25.5. SHA-256 digests identify the frozen inputs and results. The checksum manifest covers the scripts, recipe, dependencies, retained input metadata and labels.

| Artifact | SHA-256 |
| --- | --- |
| SHA256SUMS | `27f31a93174f3a90af8ff30a52decac0f8698b37143bd5592c91578db914a0d0` |
| Labels | `22bd68babb35f78ad68b26718825fe012308b2a6b5fc428deed8aad77798eba3` |
| Predictions | `e41368da7f0613d15544493063388b35b5517be176842c981881d07ab7928a00` |

## Hosted service requests

Started 2026-12-24 01:26 UTC at ccd0c39. The rendered baseline was 17/18 positives and 0/18 false positives. The old synthetic envelope fetch was a negative for the original browser package trial. For the current service claim, a request to the hosted envelope endpoint is positive evidence even when the responsible SDK is unknown. Record that one development label change separately from new cases. Preserve previous blind labels.

The [loader and CDN documentation](https://docs.sentry.io/platforms/javascript/install/loader/) covers keyed loaders and versioned bundles. The [ingestion host list](https://sentry.io/changelog/ingestion-ip-addresses-are-changing/) includes the default, US and German domains. Consider retained script tags, removed loaders in Resource Timing and observed fetch, XHR or beacon requests. Reject arbitrary subdomains, query mentions, unrelated paths, image requests and self-hosted envelope paths alone. They cannot reliably attribute a service. An attempted request does not establish a successful submission.

The revised baseline with one relabeled request and 21 additional development cases scored 17/26 positives and 0/31 false positives. One iteration recovered all eight missing network and markup cases for 25/26 and 0/31. All previously correct cases remained correct. The page-only breadcrumbs case still has no identifying evidence. The only secondary finding remained the Bugsnag runtime on its own positive bundle. These synthetic cases informed the detector and are outside the independent SDK trial.

Each hosted rule supplies distinctive evidence (Likely on its own). A script in markup and its timing entry share one key. The loader check expects a 32-character hexadecimal key and the browser bundle prefix expects a three-part numeric release. The ingestion check requires a numbered tenant and project, an exact envelope path and a fetch, XMLHttpRequest or beacon entry. It does not read the method, payload, query or delivery status. Custom domains, tunneled requests, delayed or blocked events, cleared entries and nonstandard script paths can be missed. No event is generated by the detector.

The [Chromium smoke test](../../../../tests/smoke.mts) intercepted a loader script and a hosted envelope fetch locally. The collector recognized both after the loader element was removed. The returned scan omitted the ingestion URL and query. No request reached Sentry.

## Scoped comparison references, 2026-12-25

Started at 17:39 UTC on 9b0114d. Development positives and false positives were 20/20 and 0/27. Compare readable, esbuild-minified and SWC builds of idb-keyval. Treat shared utility matches as review evidence only. See the [comparison trial](../../../../docs/research/comparison-trial.md) for distributions and controls.

One comparison pass found four distinct overlapping observations and zero selected overlaps. Development retained 20/20 positives and 0/27 false positives. Secondary findings were jsDelivr and Bugsnag. The locked comparison uses idb-keyval 6.3.0.

## Confidence review, 27 December 2026

At 03:25 UTC the `4990e1b` development freeze matched 26/26 positives and 0/31 controls. One iteration retained every outcome. Confirmed targets changed from 12 to 13. Identifying evidence now includes `sentryCapture + sentryOnLoad`. The [browser audit](../../../../docs/research/confidence-calibration.md#first-review-batch) exercised this evidence. Preserve the existing minimum requirements.
