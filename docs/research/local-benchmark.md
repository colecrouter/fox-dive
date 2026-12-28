# Local production benchmark

Run these opt-in cases separately from catalogue development and holdouts. They exercise known attribution risks and disclosed failures. Revisiting the same application after a rule change measures regression behavior. It supplies no independent accuracy estimate.

## Reproduce

Follow the [root build prerequisites](../../README.md#build). The runner also uses curl, OpenSSL and tar. Run from the repository root with Node 26.8 or later.

```sh
vp install --frozen-lockfile
vp run build
vp exec playwright install chromium
d=tests/validation/benchmark
npm ci --prefix "$d" --ignore-scripts --legacy-peer-deps --no-audit --no-fund
npm ci --prefix "$d/platform" --ignore-scripts --legacy-peer-deps --no-audit --no-fund
npm pack redoc@2.1.5 --pack-destination "$d/node_modules" --ignore-scripts --silent
curl -fsSL https://raw.githubusercontent.com/PrestaShop/PrestaShop/1.6.1.24/themes/default-bootstrap/header.tpl -o "$d/node_modules/header.tpl"
curl -fsSL https://sdk.openui5.org/1.154.1/resources/sap-ui-core-dbg.js -o "$d/node_modules/ui5-dbg.js"
NODE_ENV=production node tests/validation/benchmark/platform/smoke.mts
NODE_ENV=production node tests/validation/benchmark.mts > /tmp/fox-local.json
```

The [isolated install](../../tests/validation/benchmark/package.json) pins the releases. Redoc ships a standalone application in its npm archive. The runner checks both the tarball and script SHA-256 before use. Installing Redoc's build dependencies is unnecessary. Repeat the pack step after every clean install. Keep the build unchanged throughout the run.

[Cases](../../tests/validation/benchmark/cases.mts) use publisher files and minified esbuild applications under anonymous paths. The [runner](../../tests/validation/benchmark.mts) maps disposable origins to a loopback HTTPS server, blocks other hostname resolution and opens a fresh Chromium profile per phase. It invokes the toolbar action in the unmodified production extension from `dist/extension`. No scan requires a live publisher site.

## Read the report

Compare `labels` and `assets` before comparing outcomes by pattern. The first digest covers each phase’s assignment and provenance. The second covers replay URLs, content hashes and media types. `extension` identifies the local package tree and `version` identifies the page catalogue. Each row carries the primary label, provenance, any additional labels, popup reasons, file indexes, confidence, scope, timing and script coverage. The report includes implementation details. Shared runtime and family reasons preserve separate identities. Only Confirmed and Likely technology findings count as hits. Review unassigned findings separately from collisions.

A successful run requires complete scans and served inputs. Each phase has a separate list of allowed URLs and resets its request ledger. Rows with failed acquisitions, sampled runtime checks or incomplete scan coverage remain in `invalid` with their findings and never count as clear controls. Inspect `interrupted`, `unserved`, `errors`, `httpErrors`, `failedRequests` and `consoleErrors` before interpreting scores. The failed-startup case requires its deliberate browser exception. The getter control records access even if a probe catches the exception. Scanner misses remain visible on successful runs.

## What the labels mean

- Riot 3.13.2 compiles inline tags and fetches an external `.tag` via `data-src`. Riot 9.4.11 fetches a `.riot` component via `src`. Each declaration has a separate mounted counterpart with verified rendered text. The inert template keeps the legacy path. The private ESM mount verifies output without a window export.
- Effect 4.2.2 tests core code, an exported UI component, a mounted widget, a renderer retained across startup failure and a removed import. The optional widget runs only after a click loads its module. The idle page ships the loader alone. The esbuild input inventory checks for retained owner bytes and verifies the removed case has no package inputs.
- React 18.3.1 renders the initial button on the server. The hydration case waits for a client effect and checks node identity. Same-document navigation also requires a changed URL and rendered state. A plain server-rendered button is a known application origin with little observable evidence.
- Formik 2.4.9 supplies a bound field and DOMPurify 3.5.2 removes an inline handler. Babel helpers from 7.12.5 and 8.1.8 exercise competing ownership. The Redoc 2.1.5 standalone build renders an API document. Its source map supports the secondary package labels, includes DOMPurify and lacks a Formik module. The Formik absence label depends on map completeness. Mapping a package cannot establish that it ran. Neither helper example reproduces every transformation used in historical applications.
- [Platform declarations](../../tests/validation/benchmark/platform/README.md) exercise the pinned Hydrogen Perf Kit descriptor with and without optional account and inbox scripts, a Shopify admin control, Expo hydration and an inert SPA shell, two Blitz Next fork renders and plain Next. Only release-generated declarations are measured. The loopback server supplies inert client files. The legacy renderer runs outside its original React peer range.
- [Release fragments](../../tests/validation/benchmark/releases.mts) verify pinned downloads by digest. The PrestaShop default theme contributes just the generator element. The UI5 debug script is inserted through innerHTML so Chromium does not execute it. The extension can still acquire the original bytes. The paired controls are a WooCommerce generator and a native custom element.

The [full-result scorer](../../tests/validation/full-result.mts) keeps one outcome per label and observation, including labels with no finding. It preserves every occurrence and its reasons in `evidence`. `targets` and `secondary` separate the assigned products from other labels. A missing label becomes unknown, as does an explicitly unresolved label. Unknowns stay outside positive and negative counts. The number of outcomes can exceed the number of findings. A possible or implementation-only observation does not establish a strong product hit. Interrupted cases remain outside completed outcomes.

## Initial subset

The first 24 observations on 28 December 2026 used the production build from `76b5875`, page catalogue `d9152efcf3889b96`. The baseline includes the disclosed legacy Riot data-src case. An initial pass caught Redoc requesting its footer image from cdn.redoc.ly. The replay now answers that exact request with an empty local SVG. No publisher image is needed.

| Primary target | Detected positives | Control hits | Remaining gap |
| --- | ---: | ---: | --- |
| Riot | 5/7 | 0/2 | Legacy data-src declaration and private ESM mount |
| Effect UI | 3/4 | 0/3 | Exported component without a mounted renderer |
| React | 2/3 | 0/0 | Ordinary server-rendered button before hydration |
| Formik | 0/1 | 0/2 | Excluded from production |
| DOMPurify | 0/1 | 0/1 | Excluded from production |

The packaged extension recognized a retained Effect UI renderer even when startup threw. Core Effect alone, including the idle loader, remained separate. Only the loaded optional widget matched Effect UI. Riot's legacy compiler successfully requested and mounted the same external component whose inert declaration was missed.

Across primary and additional product labels, 27 positives matched, seven were missed and eight controls stayed clear. The additional miss was Redoc's mapped DOMPurify package. Two Lodash family findings, one in Formik and one in Redoc, remain outside product attribution. A clean control when `productionTarget` is false cannot validate an experimental detector. Recheck positive and competing inputs together if either detector enters production.

All 24 scans completed with 29 displayed findings. The only browser exception was the expected configuration failure. No request, HTTP or console errors remained. The 24-case replay digest was `d5becdf29ca119b750784992cbcc2cd3ce19bf170d83c5051ba0cefb56c19eb5`. The unpacked extension digest was `756d125c04a1ad61758333a94561f9697e8cf9d103cdc7542392e9059815de86`.

## All 36 observations

The expanded replay adds 12 platform and distribution observations. The first run left nine secondary names unknown. Reviewing the release generators supported six React and Next findings on the three SSR pages and one WooCommerce declaration. Those seven additional labels are disclosed adjudications. They were frozen before the integrated comparison. The two family findings remain unknown. No target assignment changed.

| Primary target | Base hits | Integrated hits | Clear controls on both | What remained undetected |
|---|---:|---:|---:|---|
| Riot | 5/7 | 6/7 | 2 | Private ESM component |
| Effect UI | 3/4 | 3/4 | 3 | Retained component without renderer |
| React | 2/3 | 2/3 | 0 | Generic server-rendered markup |
| Formik | 0/1 | 0/1 | 2 | Development-only rule |
| DOMPurify | 0/1 | 0/1 | 1 | Development-only rule |
| Hydrogen | 2/2 | 2/2 | 1 | Both Perf Kit configurations matched |
| Expo Router | 1/1 | 1/1 | 1 | The client-only application remains untested here |
| Blitz | 0/2 | 0/2 | 1 | Both 0.45.4 SSR fragments expose shared Next data without the response header |
| PrestaShop | 1/1 | 1/1 | 1 | Only the generator was exercised |
| UI5 | 0/1 | 0/1 | 1 | Debug bootstrap with a query string |
| **Total** | **14/23** | **15/23** | **13** | |

The only additional finding was the legacy Riot data-src declaration. The mounted counterpart already matched from runtime functions and gained a declaration reason. No result claims a successful mount from markup alone. The two releases of the benchmark use the same inputs, so the change is a regression comparison.

The primary tally excludes secondary labels. Both builds matched 24 of 25 positive secondary labels. Redoc’s DOMPurify module was missed. The Formik and Redoc Lodash family findings remain unknown at package level. Across all products, hits rose from 38 to 39 out of 48 positive labels. Neither build activated a negative label. The two unknowns are outside those denominators. The [historical reductions](secondary-inventory.md) explain why missing production rules cannot certify the development detectors.

Both full runs completed 36 scans on Chromium 161.0.8219.4. There were 40 displayed findings before and 41 after. No observations were interrupted, invalid, sampled or missing assets. The only page exception was the deliberate missing configuration. Requests, HTTP statuses and console errors were checked independently. A second run of the base used a separate clean source build with the same extension digest. Compare the following SHA-256 values before pooling any rows.

| Artifact | Digest |
|---|---|
| Replay assets | `7d54842c55aaaee1933f00cb9d705a41dbd5ab568f7469343a3a418910f4fbfd` |
| Label assignments | `b2c330103751a70cfd6a6b350db4d47884da8a7ac109e0e6dd4ef07aa76d5910` |
| Base package tree | `756d125c04a1ad61758333a94561f9697e8cf9d103cdc7542392e9059815de86` |
| Integrated package tree | `ba03b184e2d4460400cbc0e9ce75fd918a3bc52ed699d04a2ef8eb183328f4f5` |
