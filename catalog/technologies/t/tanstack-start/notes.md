# TanStack Start

@tanstack/start-client-core 1.132.0 and 1.170.42 dist/esm/client/hydrateStart.js installs serializationAdapters under __TSS_START_OPTIONS__ in both default and configured branches. React 1.168.48, Solid 1.168.45 and Vue 1.167.48 start-client wrappers call this core. React and Solid src/GenericHydrate.tsx emit paired boundary attributes and can remove the when attribute. @tanstack/router-core 1.173.1 dist/esm/router.js and ssr/tsrScript.js supply __TSR_ROUTER__ and $_TSR separately. Reject those globals, Query and ordinary Vite assets.

## Coverage inventory

React and Solid selective hydration boundaries combine data-ts-hydrate-id and data-ts-hydrate-when. Both can lose the strategy attribute after hydration. The Start client initializes __TSS_START_OPTIONS__.serializationAdapters. The Router SSR and client bindings alone cannot supply this path.

- Covered dynamic React and interaction boundary shapes, and default and configured options after a click. The latter replay changes the URL fragment. No secondary finding. Router, Remix, React Router, Astro and Query controls stay clear.
- Covered the initialization step separately in Chromium. The published React, Solid and Vue client hydrateStart wrappers each called both core versions with virtual imports, adapter and already-matched router stubbed. All six created the options path. This isolates the assignment and does not establish full application compatibility. A separate @tanstack/query-core 5.107.2 QueryClient mount and cache read supplied neither marker.
- Ambiguous Router-only SSR and unavailable pre-hydration Vue pages without distinctive markup remain gaps. SSR globals can disappear during cleanup. An empty options object lacks the required nested object, while copied matching options can still trigger. Defer end-to-end Vue and selective navigation builds until real application inputs are available.

Shared hashed application chunks are ambiguous. A simulated Vite request stayed clear. No distinctive passive request was established. Independent rules and original reduced fixtures only. Chromium click recipes simulate observable state changes and do not mount a complete application. Presence cannot establish active use, release or server identity. Artwork omitted per batch instructions.

## Development

Started Mon Dec 28 00:23:52 UTC 2026 at `3316a8d0fec99ea6aba97b0a06641df29c77e2a5`. The new ID was unknown with zero existing cases. Empty sources fail compilation, so the seeded freeze used only the supporting `options` check. The 4 missing detections were missing rules or scoring combinations. One iteration recovered 4/4 fixed positives from 0/4. False positives stayed 0/7. Added 0 positives with 0 matches and zero added failures. No control activation for this target and no fixed regression. Focused inspection passed 2 positives and 4 negatives. Stop at development coverage.

## Sources

- [react-start-client-1.168.48.tgz](https://registry.npmjs.org/@tanstack/react-start-client/-/react-start-client-1.168.48.tgz)
- [router-core-1.173.1.tgz](https://registry.npmjs.org/@tanstack/router-core/-/router-core-1.173.1.tgz)
- [solid-start-client-1.168.45.tgz](https://registry.npmjs.org/@tanstack/solid-start-client/-/solid-start-client-1.168.45.tgz)
- [start-client-core-1.132.0.tgz](https://registry.npmjs.org/@tanstack/start-client-core/-/start-client-core-1.132.0.tgz)
- [start-client-core-1.170.42.tgz](https://registry.npmjs.org/@tanstack/start-client-core/-/start-client-core-1.170.42.tgz)
- [start-server-core-1.170.1.tgz](https://registry.npmjs.org/@tanstack/start-server-core/-/start-server-core-1.170.1.tgz)
- [vue-start-client-1.167.48.tgz](https://registry.npmjs.org/@tanstack/vue-start-client/-/vue-start-client-1.167.48.tgz)
- [Query control](https://registry.npmjs.org/@tanstack/query-core/-/query-core-5.107.2.tgz)
- [Product site](https://tanstack.com/start)

## Original fullstack review

The [initial independent comparison](../../../../docs/research/fullstack-validation.md#independent-results) recorded 0/2 positives and 0/1 control hits. The separate supplemental comparison recorded 0/2 positives and 0/2 control hits. The [later application comparison](../../../../docs/research/fullstack-validation.md#trusted-chromium-comparisons) recovered the 1.170.3 example after hydration (1/1, 0/1 control hits). The router alone exposed the shared global, without the Start options.
