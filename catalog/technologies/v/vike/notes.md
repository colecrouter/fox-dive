# Vike

Vike 0.5.1 dist/server/runtime/renderPageServer/html/injectAssets/getHtmlTags.js emits a JSON script outside HTML-only mode. Vike 0.4.230 dist/esm/shared/htmlElementIds.js confirms the modern ID. vite-plugin-ssr 0.4.142 dist/esm/node/runtime/html/injectAssets/getHtmlTags.js emits its predecessor ID. Both modern client routing renderers stamp _vike.fullyRenderedUrl. Reject ordinary Vite SSR assets, pageContext state, React and Vue roots.

## Coverage inventory

The typed JSON page-context script covers current and predecessor output. Global context provides an independent fallback on 0.5.1. The client routing renderer stamps a string at _vike.fullyRenderedUrl after render. Ordinary Vite application state lacks this binding.

- Covered vite-plugin-ssr 0.4.142, the modern page context shared by 0.4.230 and 0.5.1, and a streamed array with a Vue mount. Vue is the expected secondary finding. Added the isolated 0.5.1 global context. React and Vue share the server injector. No framework-specific application build was run.
- Covered the post-render stamp without script elements. See dist/client/runtime-client-routing/renderPageClient.js in 0.5.1 and dist/esm/client/client-routing-runtime/renderPageClientSide.js in 0.4.230. This internal test hook may change across releases. Server routing may lack the stamp.
- Unavailable in HTML-only mode when the injector skips both JSON blocks and no client runs. Generic Vite SSR, pageContext JSON without a product namespace, Remix and React Router remain ambiguous. A copied typed script can still match.

Shared hashed application chunks are ambiguous. A simulated Vite request stayed clear. No distinctive passive request was established. Independent rules and original reduced fixtures only. Chromium click recipes simulate observable state changes and do not mount a complete application. Presence cannot establish active use, release or server identity. Artwork omitted per batch instructions.

## Development

Started Mon Dec 28 00:23:57 UTC 2026 at `3316a8d0fec99ea6aba97b0a06641df29c77e2a5`. The new ID was unknown with zero existing cases. Empty sources fail compilation, so the seeded freeze used only the supporting `rendered` check. The 4 missing detections were missing rules or scoring combinations. One iteration recovered 4/4 fixed positives from 0/4. False positives stayed 0/6. Added 1 positives with 1 matches and zero added failures. No control activation for this target and no fixed regression. Focused inspection passed 4 positives and 4 negatives. Stop at development coverage.

## Sources

- [vike-0.4.230.tgz](https://registry.npmjs.org/vike/-/vike-0.4.230.tgz)
- [vike-0.5.1.tgz](https://registry.npmjs.org/vike/-/vike-0.5.1.tgz)
- [vite-plugin-ssr-0.4.142.tgz](https://registry.npmjs.org/vite-plugin-ssr/-/vite-plugin-ssr-0.4.142.tgz)
- [Product site](https://vike.dev/)

## Original fullstack review

The [initial independent comparison](../../../../docs/research/fullstack-validation.md#independent-results) recorded 1/2 positives and 0/1 control hits after 1 exclusion. The separate supplemental comparison recorded 1/2 positives and 0/2 control hits.
