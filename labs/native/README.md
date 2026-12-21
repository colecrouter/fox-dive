# Oxc structural checks in a Manifest V3 worker

From the sandbox root, complete the [ownership setup](../ownership/README.md) and run that experiment first. With Node 24, Rust and the wasm32-unknown-unknown target installed, run the following.

```sh
npm ci --prefix native
(cd native && npx playwright install chromium)
npm run native
```

Only the last command is needed in the prepared sandbox. The native Cargo feature is opt-in. The experiment does not change the default engine or overwrite its WASM. The generated extension in generated/bench-extension is a benchmark harness that includes both engines and local test data. It has no host permissions. It never evaluates the input scripts.

## Detection

- [Rust checks](../../crates/fingerprint/src/native.rs) reuse Oxc's parsed program. Cheap AST checks in the fingerprint walker flag relevant assignments, brand literals and object keys. Only candidate chunks get a semantic pass. Oxc resolves symbols across a whole chunk. The JavaScript host reads unique hashes and a structural bit mask. This path can still run semantic analysis when hashes would suffice. It also avoids serializing unused strings and properties. Timing differences include both changes.
- The previous RxJS, Effect and Zustand decisions are checked on 330 cases. [Regression results](results.json) include unscored observations, in particular Polkadot API. [Tests](../../tests/parser.test.mjs) cover shadowing, unrelated bindings, aggregation and reset. Static shapes can be imitated and do not prove authorship.
- The Toolkit check recognizes the older slice object when its actions, name and caseReducers refer to bindings and the reducer function and getInitialState method call through the same binding. This recovers four previously inspected SWC and Vite fixtures for 1.8.6 and 1.9.3. No other scored exact decisions changed. That gives 129/132 release labels, 121/132 earlier app labels, 7/8 original external labels and 9/9 new consumer labels. No additional independent Toolkit positives were tested. The earlier Svelte miss remains.
- The 36 extra signals hashes come from full @solidjs/signals references intersected with four direct-import training controls. Eight hits identify a signals runtime. [Matched builds](solid.json) use the same entry except for the import. The observed signals votes were identical for the two imports. An additional rest/spread memo wrapper gives a review hint in seven of eleven Solid 2 cases. The other four carry the runtime label alone. All five direct controls remain free of Solid labels. Review hints are excluded from exact scores. Wrappers are generic and the evidence aggregates across chunks, so unrelated code can supply a hint. Neither rule establishes a framework version.

## Browser measurements

[Browser runner](browser.mjs) launches an isolated headless Chromium profile and loads an unpacked MV3 extension. Its extension page sends an on-demand message to the [service worker](worker.mjs). The worker loads the WASM and index once per mode, reads each packaged JSON fixture, and returns detections. The baseline combines the previous Oxc extractor, candidate slices for Zustand and the JS fallbacks for RxJS and Effect. Both modes use the same ownership-filtered database and signals hashes. All 120 responses are checked against Node results.

[Raw timings](browser.json) include one initial pass and five measured passes with alternating order. Each column in [the report](report.html) uses its own median. Scan ms includes encoding, Oxc, feature transfer, matching and structural checks. Wall ms includes extension messaging, local reads and JSON decoding. The harness starts with the worker already active. It excludes browser startup, live tab script discovery, network, caching behavior on websites and worker wake-up after suspension. The first request includes module initialization. Single-machine differences of a few milliseconds should be treated cautiously. The two WASM files gzip to about 495 KB and 416 KB respectively. Those are module sizes only. The packaged benchmark includes both implementations.
