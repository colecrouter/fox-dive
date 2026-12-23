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
