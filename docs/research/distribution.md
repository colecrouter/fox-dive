# Phase 9.1 — Choosing the shipping index

**Decision for 0.2.0.** Ship one full index. The comparison below uses 0.1.0 and identified a Solid regression that we resolved before consolidation. The submitted 0.1.0 package remains unchanged.

## What differs

The [0.1.0 release](https://github.com/colecrouter/fox-dive/releases/tag/v0.1.0) at ec6d05c shipped two ZIPs. After extraction, only `db.bin` differs. Both have the same page rules, structural checks, permissions, parser and UI. The Compact rows setting is unrelated.

| Released asset               | Compact |      Full |
| ---------------------------- | ------: | --------: |
| ZIP bytes                    | 618,324 | 1,200,096 |
| Index bytes                  |   2,579 |   618,888 |
| Records                      |      11 |        92 |
| Index plus typed array bytes |   6,183 | 1,603,082 |

The last row uses the allocations in [lookup](../../packages/fingerprints/index.mts) for one initialized scanner. It excludes object overhead, WASM, temporary buffers and the rest of Chromium. Records can name families and runtimes. They are not a count of visible technologies.

The [original compact experiments](https://github.com/colecrouter/fox-dive/tree/4ce9771/resilience) selected a small set of signals for specific builds. The [0.1.0 compiler](https://github.com/colecrouter/fox-dive/blob/v0.1.0/tools/fingerprints/index.mts) packs independent attributed seeds for compact and applies ownership and function grouping to full. Of 198 distinct compact keys, 80 are absent from full. A key shared across indexes need not have the same owner or vote semantics.

## Detection replay

Use the release WASM, signals and each database with the matching [engine](../../packages/engine/index.mts). Count Confirmed or Likely for the named target, with no page evidence. These are development and disclosed regression cases. The target mix deliberately favors differences between the builds. Do not extrapolate a site-wide accuracy rate.

| Positive cases                                        | Compact |  Full |
| ----------------------------------------------------- | ------: | ----: |
| Whole packages for all eleven compact targets         |   38/44 | 44/44 |
| Individual exports for ten targets                    |   42/60 | 54/60 |
| Fixed RxJS, Effect and Zustand bundles                |   14/18 | 16/18 |
| Seven additional whole packages                       |    0/28 | 28/28 |
| Archived JSZip, Sentry, localForage and Bugsnag cases |    0/72 | 68/72 |

- Build with the pinned training esbuild 0.28.2, default browser platform, with and without minification, no legal comments. Re-export the whole namespace through a global assignment in an IIFE for both current and older package locks. The additional packages are React, GSAP, @bugsnag/js, axios, JSZip, localForage and @sentry/browser. The two minified Bugsnag wrappers were byte-identical. Compact missed both readable builds each of Angular, jQuery and Solid.
- For individual ESM exports use the current lock and re-export one API at a time. Use Angular signal, Component, Injector · effect/Effect succeed, runPromise, all · MobX observable, autorun, makeAutoObservable · Redux Toolkit createSlice, configureStore, createAsyncThunk · RxJS of, Subject, fromEvent · Solid createSignal, createEffect, createMemo · Svelte mount, onMount, tick · QueryClient, QueryObserver, MutationCache from @tanstack/query-core · Vue ref, createApp, computed · Zustand createStore, create, useStore. Exclude jQuery from this named-export test. Both missed four Solid cases and both useStore builds.
- Run [both fixed splits](../../tools/evaluation/bundles.mts) against the current lock. Both cleared 18/18 controls. Full recovered devtools and subscribeWithSelector. Neither recovered useStore or useShallow.
- Replay the 168 historical judgments from the [scoring audit](scoring-audit.md), mapping the former Bugsnag browser record to the consolidated target. Compact triggered 0/96 controls. Full triggered 3/96, all localForage partial imports (serializer or IndexedDB validity checks) labelled negative for core presence. Retain this distinction when reviewing the result. Neither this comparison nor the positive counts score unrelated secondary findings.

## A switch would lose Solid 1.x

Replayed all seven published npm projects from the [historical corpus](https://github.com/colecrouter/fox-dive/blob/4ce9771/resilience/corpus.json), verifying all eleven script digests. The three separate GitHub application builds were not included. Compare only the mapped targets. Both detected MobX in Redoc and Vue in Scalar. Full gained Svelte in rrweb Player. Only compact found Solid in TanStack Query Devtools 5.108.9, with four keys from one chunk. Its source map identifies Solid 1.9.20.

The [full references](https://github.com/colecrouter/fox-dive/blob/v0.1.0/catalog/technologies/s/solid/javascript/references.lock) cover Solid 2.0.4 and 2.0.5. The [compact source](https://github.com/colecrouter/fox-dive/blob/v0.1.0/catalog/technologies/s/solid/javascript/compact-base.js) comes from 1.9.9. Test the published dist/solid.js from 1.6.16, 1.7.12, 1.8.22, 1.9.9 and 1.9.20, both original and esbuild-minified. Compact detected all five minified scripts, full detected none, and neither recognized the five readable scripts.

An offline trial added only the eight-key compact Solid record to full (114 bytes). It restored all five minified hits and the Devtools hit. This experiment bypasses source review. Before shipping, trace the legacy functions through the normal ownership and grouping process and test independent Solid 1.x builds and lookalikes. Keep the minimum defensible set. Check localForage partial imports separately.

## Popup cost

Use the two published ZIPs in separate fresh Chromium 161 profiles, switching which runs first each pass. Serve loopback pages with current minified inline bundles and block script execution with CSP. Use [the popup measurements](../../tests/comparison/measure.mts) for first scan and Rescan. The metrics exclude opening the popup. Discard the first two passes because scoring and warm-up overlapped the early runs. Each cell is a median of four runs, in milliseconds.

| Page                    | Compact first | Full first | Compact rescan | Full rescan |
| ----------------------- | ------------: | ---------: | -------------: | ----------: |
| Empty                   |          55.5 |         64 |             10 |        11.5 |
| jQuery, 79 KB           |         126.5 |        134 |           40.5 |        37.5 |
| Five bundles, 325 KB    |         191.5 |      194.5 |           93.5 |          93 |
| Twelve bundles, 2.45 MB |         658.5 |        669 |          505.5 |       520.5 |

The five-bundle page includes React, Vue, GSAP, axios and Bugsnag. Compact reported Vue alone. Full reported all five. The large page adds jQuery, Angular, Effect, RxJS, Sentry, JSZip and MobX. Both skipped Sentry at the inline acquisition limit. Compact reported six technologies and full reported eleven. This small sample measures local processing on one machine. It does not establish a latency bound or include real network delays.

## Migration to one index

1. [Solid compatibility verified](../../catalog/technologies/s/solid/notes.md#solid-1x-compatibility). The production implementation uses six traced variants of three functions and adds 78 bytes. The [localForage follow-up](../../catalog/technologies/l/localforage/notes.md#core-attribution-phase-91) also cleared the three partial imports without losing any previously detected positive.
2. Development, the CLI, toolbar tests and store artwork use the same production index. The unpacked extension and the single release ZIP must contain an exact copy of that index. Research evaluation still includes experimental entries separately.
3. The compact seeds, schema, review checksum and build switch were retired. Use the [0.1.0 tag](https://github.com/colecrouter/fox-dive/tree/v0.1.0) to reproduce either historical archive.

The 0.2.0 candidate reproduced byte for byte with a fresh Cargo target. Its packaged database matched the pre-consolidation full index exactly. On Linux, Chromium 161.0.8219.4 passed a clean install and an unpacked upgrade from the checksum-verified 0.1.0 compact release. The extension ID and Compact rows preference persisted. The popup loaded the production database after the upgrade and passed ordinary, reload and follow-up scans. This rehearsal does not test Chrome Web Store delivery.
