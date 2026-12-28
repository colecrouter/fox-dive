# Inertia.js

The [v1 protocol](https://v1.inertiajs.com/the-protocol) and [2.0.0 React adapter](https://github.com/inertiajs/inertia/blob/v2.0.0/packages/react/src/createInertiaApp.ts) use a root page object. Require component, props, url and version names together on one ID-bearing root. This checks text, without parsing JSON. [1.3.0](https://unpkg.com/@inertiajs/core@1.3.0/dist/index.js) manages inertia head attributes. [3.12.0](https://unpkg.com/@inertiajs/core@3.12.0/dist/index.js) manages data-inertia, reads JSON scripts by data-page ID and builds SSR script and root siblings. The [Rails helper](https://github.com/inertiajs/inertia-rails/blob/master/lib/inertia_rails/helper.rb) supports custom IDs and both payload forms. The sibling selector cannot compare ID values or inspect JSON contents. Unrelated JSON immediately before an identified div could collide. Separated payload and root may be missed.

Pagination, a generic JSON block, slider inertia and data-server-rendered alone are ambiguous. No Laravel or adapter inference. [React 3.12.0](https://unpkg.com/@inertiajs/react@3.12.0/dist/index.js) exposes interceptors conditionally in development. No production global assumed.

## Development

Started 2026-12-28 00:23:59 UTC at 3316a8d0fec99ea6aba97b0a06641df29c77e2a5. Initial evaluation returned unknown ID. Froze original development cases with Chromium against the untouched scripts.example.org scaffold. All initial misses were missing rules. First pass recovered 7/9 with 0/6 false positives. Second pass recovered 8/9 with 0/6 false positives and added 2/2 positives and two clear controls. No fixed regressions, added failures or target control activations.

An initial script can parse into head with its root in body. Require the default app identifier on both sides of that boundary. Adjacent body siblings require the default pair. A matching custom identifier alone remains ambiguous with pagination, even with a nonce. The Rails custom non-SSR script case is an intentional abstention.  The legacy custom root covers the other Rails payload format. The SSR marker also activated a Vue supporting check without a Vue finding. jsDelivr was independently detected.

Head mutation after a click matched without client globals. A conditional development interceptor and generic navigation history are unsuitable production signals. A simulated unpkg v3 core request matched after script removal. Axios stayed clear.

Rules and reduced examples are original. Browser recipes simulate visible states locally. They do not run full framework applications. No upstream implementation or artwork included. Use the fallback pending mark review. Probable presence only.

## Review revision

Review exposed pagination data beside a generic Vue SSR root. Script-only detection now requires the default app pair. Both custom script roots remain disclosed positive misses in the development observations.
The revised comparison recovered 8/9 fixed positives with 0/6 false positives. Added cases matched 1/2 positives and 0/3 controls. Both custom script cases abstained. Focused inspection passed fourteen fixtures.

## Original fullstack review

The [initial independent comparison](../../../../docs/research/fullstack-validation.md#independent-results) recorded 2/2 positives and 0/1 control hits. The separate supplemental comparison recorded 2/4 positives and 0/2 control hits.
