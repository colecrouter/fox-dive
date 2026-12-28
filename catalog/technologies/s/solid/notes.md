# Solid

## Phase 4.6, 2026-12-21

Started 20:09 UTC. Fixed 1/1 positives and 0/1 control matches. Compare hydration bootstrap markup with a registry alone. Two identical runtime conjunctions previously supplied separate votes. Preserve the probable score as one key. Shared DOM Expressions runtimes can expose the same combination. https://github.com/ryansolid/dom-expressions

One iteration. On fixed inputs, 1/1 positives and 0/1 controls matched. On added inputs, 1/1 positives and 0/2 controls matched. No secondary matches.

## Solid 1.x compatibility

Started 2026-12-25 21:26 UTC at 1ff2b08. The page baseline found 2/2 positives with 0/3 false positives. [Phase 9.1](../../../../docs/research/distribution.md) found zero full-index Solid votes in TanStack Query Devtools 5.108.9 despite mapped Solid 1.9.20 code. Check the [1.9.9 implementation](https://unpkg.com/solid-js@1.9.9/dist/solid.js) against the existing compact references, including readable, esbuild and SWC forms. Exercise signals, effects and memos across releases. Compare other reactive libraries and standalone signals. A generic queue operation, a memo name or a DOM Expressions event hook alone cannot identify Solid. Preserve existing 2.x behavior and page rules.

One iteration added six exact keys across three functions. The deferred computation callback, batched update runner and transition commit callback each have readable and minified forms. The 1.9.9 reference is pinned as solid1 and the existing MIT notice covers it. Skip the nested callback inside the deferred computation to avoid counting a single operation twice. The large SWC variant of runUpdates inlines other functions and added no required coverage. The two remaining callbacks suffice in those SWC builds.

- Page evidence stayed at 2/2 positives and 0/3 controls with no secondary results. No changes to hydration, runtime checks or thresholds.
- The full index went from zero to 15/15 on dist/solid.js from 1.6.16, 1.7.12, 1.8.22, 1.9.9 and 1.9.20 in original, esbuild-minified and SWC-minified form. All ten readable and minified esbuild re-exports of createSignal, createEffect, createMemo, createResource and createStore from 1.9.9 now match. The store build resolves its internal solid-js import to the same release.
- The five pinned [TanStack Query Devtools files](https://github.com/colecrouter/fox-dive/blob/4ce9771/resilience/corpus.json) now give three votes in the web chunk and none in the other four. The prior full index missed this application.
- After selection, the same three distribution formats passed 12/12 on 1.6.9, 1.7.5, 1.8.15 and 1.9.14. These are additional release checks by the author. The releases share implementation history.
- No Solid hits on 12 readable and minified browser bundles of @solidjs/signals, MobX, Vue, @preact/signals, RxJS and svelte/store. All 168 prior Phase 9.1 scripted decisions stayed unchanged, including the known misses on small Solid 2.x exports. Only the solid-js record changed in the full pack. The compact record remains separate pending consolidation.
- Chromium's full popup reported Solid on both initial scan and rescan of the five Devtools chunks and of readable 1.9.14. It stayed clear on the Devtools index chunk alone. The loopback replay used UTF-8 inline scripts with execution blocked by CSP. All five chunks parsed. The Devtools page also reported @floating-ui/dom and superjson.

## Frontend review, 27–28 December 2026

[Source](https://github.com/ryansolid/dom-expressions) · Started 23:55:41 UTC on `3316a8d`.

Solid 1.9.20 and dom-expressions 0.40.15 both installed $$click and the document registry and dispatched a click. The latter bundled only the event exports with an inert rxcore adapter. The old boolean example therefore belongs among controls for standalone attribution. A private Solid widget retained JavaScript evidence. Page-only delegated events now abstain. Hydration checks are unchanged.

One comparison. Fixed positives went from 2/2 to 2/2. Added positives matched in 1/1 cases. No fixed regressions. Browser examples use original application code. Counts exclude boolean fixtures.

## Popup icon

The [official flat icon for light surfaces](https://github.com/solidjs/solid-site/blob/a52b601795a1739a73648ef4aa70cf617f24a186/public/img/logos/icon/solid-icon-flat-light.svg) matches the [publisher download](https://www.solidjs.com/media/). The [site manifest](https://github.com/solidjs/solid-site/blob/a52b601795a1739a73648ef4aa70cf617f24a186/package.json) declares MIT and the footer links the [license](https://github.com/solidjs/solid/blob/main/LICENSE). The original paths and colors are intact. The square viewBox adds transparent space and replaces fixed dimensions. The 20 px slot displays a mark 9.36 px tall, leaving at least a full mark height between the artwork and nearby content even in the compact 30 px row. © Solid Maintainers. The [packaged credits](../../../../apps/extension/public/ICON-CREDITS.txt) include the MIT notice.
