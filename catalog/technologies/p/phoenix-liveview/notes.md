# Phoenix LiveView

Static renderers for [0.17.14](https://github.com/phoenixframework/phoenix_live_view/blob/v0.17.14/lib/phoenix_live_view/static.ex) and [1.2.18](https://github.com/phoenixframework/phoenix_live_view/blob/v1.2.18/lib/phoenix_live_view/static.ex) emit session and static attributes, main on routed views and parent ID on nested views. Session or static values may be empty. Test attribute presence on the same element without reading values. The clients in [0.17.14](https://unpkg.com/phoenix_live_view@0.17.14/priv/static/phoenix_live_view.esm.js) and [1.2.18](https://unpkg.com/phoenix_live_view@1.2.18/priv/static/phoenix_live_view.esm.js) select session roots and preserve view attributes during patches.

Check classic, minified and ESM package declarations separately from roots. Plain Phoenix, Channels, CSRF metadata, an isolated copied session attribute, Livewire and application-selected liveSocket names do not justify attribution. No parent framework or live connection inference. Static copies can retain valid declarations.

## Development

Started 2026-12-28 00:23:59 UTC at 3316a8d0fec99ea6aba97b0a06641df29c77e2a5. Initial evaluation returned unknown ID. Froze original development cases with Chromium against the untouched scripts.example.org scaffold. All initial misses were missing rules. The package file allowlist rejected underscore filenames during validation. Switching to exact script suffixes recovered 7/7 with 0/6 false positives and added 1/1 positive. No fixed regressions, added failures or target control activations.

Tested pre-connection, embedded and nested roots and a simulated connected child. No real socket exchange or server was started. Livewire on its control and jsDelivr on a request were separate findings.

Chromium replay of the classic files for both releases exposed LiveView.LiveSocket via a getter. Nested runtime checks cannot safely traverse it. An arbitrary liveSocket object stayed clear. Simulated ESM script timing matched after removal. Phoenix Channels timing stayed clear.

Rules and reduced examples are original. Browser recipes simulate visible states locally. They do not run full framework applications. No upstream implementation or artwork included. Use the fallback pending mark review. Probable presence only.

The classic client files used for the runtime comparison were https://unpkg.com/phoenix_live_view@0.17.14/priv/static/phoenix_live_view.js and https://unpkg.com/phoenix_live_view@1.2.18/priv/static/phoenix_live_view.js. The same directory also served phoenix_live_view.min.js in 1.2.18.

## Original fullstack review

The [initial independent comparison](../../../../docs/research/fullstack-validation.md#independent-results) recorded 2/2 positives and 0/1 control hits.
