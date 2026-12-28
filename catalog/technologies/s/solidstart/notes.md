# SolidStart

1.x islands and 2.x SSR expose different declarations. Require Solid hydration context for the latter. Generic manifest, __START__, Vinxi paths and /_server alone can belong to other applications.

## Release evidence and limits

- Covered. [Start 1.1.7 islands](https://unpkg.com/@solidjs/start@1.1.7/dist/server/islands/index.jsx) emit a component export reference, load strategy and stylesheet list. Compare the idle declaration and a dynamically inserted load island. The client mount looks for hydrated islands.
- Covered with probable confidence. [Start 2.2.5 SSR](https://unpkg.com/@solidjs/start@2.2.5/dist/server/StartServer.jsx) emits an async module with the original path and query. Client mount reads that path before hydration. Require a separate data-hk attribute as emitted by solid-js 1.9.15 web/dist/server.js. Custom asset bases still work.
- Ambiguous. Executing the two server reference URL getters with an empty base and dummy ID produced /_server?id=k&name=save and /_server?id=k. The [Solid 2 Vite plugin](https://unpkg.com/@solidjs/vite-plugin@3.0.1/dist/esm/index.mjs) also contains /_server and _$HY. Neither selected declaration appeared in that plugin, solid-js 1.9.15 or 2.0.6, @tanstack/solid-start 1.170.3 or its start-client-core 1.170.42 alternative. The shared token and Nitro or Vinxi delivery do not resolve attribution.
- Deferred. Ordinary 1.x SSR with window.manifest and the 2.x SPA shell without data-start-url lack these markers. Revisit with an independently built client or a server function protocol collector. The live control added manifest and _$HY without a product finding. An application combining a start-url launcher with unrelated Solid markup remains a collision risk. The publisher moved documentation. https://start.solidjs.com/ returned 200 and replaces a 404 URL.

## Development comparison

Started Mon Dec 28 00:24:39 UTC 2026 on 3316a8d0fec99ea6aba97b0a06641df29c77e2a5. The initial development evaluation returned unknown ID with no catalog cases. The evaluator requires a source, so the freeze used an inactive meta selector with the original development inputs. All cases included the same rendered mode throughout.

One scored iteration. The first compile rejected reuse of Solid's selector key. A local key and the narrower data-hk selector resolved it before scoring. Fixed positives went from 0/4 to 4/4. Fixed false positives stayed at zero across 5 controls. No fixed regressions. Added cases scored 0/0 positives and 0/0 false positives, with 0 new failures. Overall technology score was 4/4 with 0/5 false positives. A zero denominator means no cases in that group.

The standalone Solid control activated only the supporting hydration selector and independently reported Solid. The generic launcher activated only the module selector. Neither produced SolidStart. Both SSR cases were probable and both islands confirmed.

Focused inspection passed (positive 2 passed, negative 3 passed).

The checks and small examples are original. Browser cases replay observable states after a click. Timing inputs are simulated. These tests do not measure deployment frequency, complete production builds, package installation or active use. No third-party implementation, logo or captured page ships in the draft. Artwork omitted for batch review. See the [independent evaluation](../../../../docs/research/fullstack-validation.md#independent-results).
