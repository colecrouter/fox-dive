# Fresh

[1.1.2 renderer](https://github.com/freshframework/fresh/blob/1.1.2/src/server/render.ts) writes __FRSH_STATE. [1.7.3 tags](https://github.com/freshframework/fresh/blob/1.7.3/src/server/rendering/fresh_tags.tsx) suffix it with a render ID and [constants](https://github.com/freshframework/fresh/blob/1.7.3/src/server/constants.ts) build /_frsh/js/ URLs. [2.0.0 builder](https://github.com/freshframework/fresh/blob/2.0.0/packages/fresh/src/dev/dev_build_cache.ts) uses /_fresh/js/ for fresh-runtime.js. [2.0.0](https://github.com/freshframework/fresh/blob/2.0.0/packages/fresh/src/runtime/server/preact_hooks.ts) and [2.3.3](https://github.com/freshframework/fresh/blob/2.3.3/packages/fresh/src/runtime/server/preact_hooks.ts) emit paired island comments, partial state and inline boot imports. The [publisher homepage](https://usefresh.dev/) also showed hashed fresh-island__ imports on 2026-12-28. These alternatives can survive different asset pipelines or comment removal.

Astro and standalone widgets share Preact and generic island concepts. Boot alone and a generic client entry are ambiguous. No Deno or renderer inference. Static routes without islands, navigation or other distinctive declarations can be indistinguishable from ordinary HTML. Client navigation may consume fragment state before collection.

## Development

Started 2026-12-28 00:23:59 UTC at 3316a8d0fec99ea6aba97b0a06641df29c77e2a5. Initial evaluation returned unknown ID. Froze original development cases with Chromium against the untouched scripts.example.org scaffold. All initial misses were missing rules. First pass recovered 8/9 with 0/4 false positives. The second pass retained those counts and added 3/3 positives. No fixed regressions, added failures or target control activations.

The single unresolved case is an unsupported mechanism. The comment probe scans direct children of document, html, head and body. Nested island comments alone inside main remained invisible after insertion. Keep that browser case as a disclosed miss. The added body-level insertion matched after the click. The Astro control independently identified Astro.

Module boot and fragment revival do not establish a durable public window object. No Preact attribution. Unavailable for timing alone. Hashed paths need a variable segment or an unknown origin, and path fragments only cover declarations.

Rules and reduced examples are original. Browser recipes simulate visible states locally. They do not run full framework applications. No upstream implementation or artwork included. Use the fallback pending mark review. Probable presence only, subject to independent review and evaluation.
