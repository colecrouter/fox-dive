# Fresh

[1.1.2 renderer](https://github.com/freshframework/fresh/blob/1.1.2/src/server/render.ts) writes __FRSH_STATE. [1.7.3 tags](https://github.com/freshframework/fresh/blob/1.7.3/src/server/rendering/fresh_tags.tsx) suffix it with a render ID and [constants](https://github.com/freshframework/fresh/blob/1.7.3/src/server/constants.ts) build /_frsh/js/ URLs. [2.0.0 builder](https://github.com/freshframework/fresh/blob/2.0.0/packages/fresh/src/dev/dev_build_cache.ts) uses /_fresh/js/ for fresh-runtime.js. [2.0.0](https://github.com/freshframework/fresh/blob/2.0.0/packages/fresh/src/runtime/server/preact_hooks.ts) and [2.3.3](https://github.com/freshframework/fresh/blob/2.3.3/packages/fresh/src/runtime/server/preact_hooks.ts) emit paired island comments, partial state and inline boot imports. The [publisher homepage](https://usefresh.dev/) also showed hashed fresh-island__ imports on 2026-12-28. These alternatives can survive different asset pipelines or comment removal.

Astro and standalone widgets share Preact and generic island concepts. Boot alone and a generic client entry are ambiguous. No Deno or renderer inference. Static routes without islands, navigation or other distinctive declarations can be indistinguishable from ordinary HTML. Client navigation may consume fragment state before collection.

## Development

Started 2026-12-28 00:23:59 UTC at 3316a8d0fec99ea6aba97b0a06641df29c77e2a5. Initial evaluation returned unknown ID. Froze original development cases with Chromium against the untouched scripts.example.org scaffold. All initial misses were missing rules. First pass recovered 8/9 with 0/4 false positives. The second pass retained those counts and added 3/3 positives. No fixed regressions, added failures or target control activations.

The original comment probe inspected direct children of the document, html, head and body. It missed nested island comments inside main after insertion. The body-level insertion matched after the click. The Astro control independently identified Astro. The [acquisition follow-up](#acquisition-follow-up-on-28-december-2026) recovered the nested case and retained it for regression testing.

Module boot and fragment revival do not establish a durable public window object. No Preact attribution. Unavailable for timing alone. Hashed paths need a variable segment or an unknown origin, and path fragments only cover declarations.

Rules and reduced examples are original. Browser recipes simulate visible states locally. They do not run full framework applications. No upstream implementation or artwork included. Use the fallback pending mark review. Probable presence only.

## Acquisition follow-up on 28 December 2026

The existing 2.x navigation replay kept both markers under main. Require ordered sibling comments, including nested islands, in a bounded search. A split pair in separate containers can occur in examples and cannot establish an island. Keep the 1.x and 2.x state and asset alternatives. Removing comments and state can still hide a static route.

Started at 05:35 UTC on `981d491`. The first pass recovered the nested browser case but lost the bare-fragment fixture. The HTML parser puts its leading comment before an implicit document element. The second pass allows this boundary only for a leading comment with no doctype and an empty head. The original 11/12 became 12/12, including the click. The added nested markup matched 1/1. All four controls remained clear. Astro on its own control is expected. This is a simulated navigation, without a package build. No fixed regressions remained. Focused inspection passed.

## Independent follow-up on 28 December 2026

A [separate evaluation](../../../../docs/research/page-evidence-validation.md#disclosed-fresh-replay) found both builds accepted a malformed marker with an empty name and nonnumeric index. At 06:27 UTC the follow-up freeze had 13/13 hits and 0/4 control hits. The paired sibling probe now checks the name, decimal index and key separator emitted by [Fresh 2.0.0](https://github.com/freshframework/fresh/blob/2.0.0/packages/fresh/src/runtime/server/preact_hooks.ts#L233-L241) and [2.3.3](https://github.com/freshframework/fresh/blob/2.3.3/packages/fresh/src/runtime/server/preact_hooks.ts#L282-L290). All fixed results held. The disclosed control was the only changed decision in the 363-decision replay. That replay is a regression check. An isolated 1.7.3 boundary still missed.

## Original fullstack review

The [initial independent comparison](../../../../docs/research/fullstack-validation.md#independent-results) recorded 1/1 positives and 0/1 control hits after 1 exclusion.
