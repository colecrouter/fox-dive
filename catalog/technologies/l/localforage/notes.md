# localForage

Investigated 2026-12-24 00:48 UTC from fae2741. No existing development cases. The [upstream library](https://github.com/localForage/localForage) distributes ordinary and nopromises browser files, both readable and minified. Compare its storage drivers against idb, the standalone lie Promise implementation and immediate scheduler, and JSZip distributions that embed dependencies. Generic Promise helpers, IndexedDB access or localStorage calls cannot establish localForage ownership. This is a static package presence check. Renamed bundles may lack a global or a recognizable URL.

## Attribution

The 1.10.0 browser file embeds lie and its scheduler before the storage implementation. JSZip 3.10.2 also ships lie. In the esbuild-minified JSZip distribution, ten localForage groups voted. Standalone lie 3.3.0 reproduced eight, including then, all, race and nextTick. The two remaining groups were anonymous. Standalone immediate contributed one scheduler vote. Neither the JSZip default entry nor idb contributed any votes. The same storage package built without the Promise polyfill provides a useful check on the proposed separation.

The earlier selection removed groups after ownership resolution. This keeps the reference observations available for future collision checks. The named exclusions cover the embedded Promise implementation, including methods missed by the first control. Anonymous groups can collect unrelated variants, so recheck the selection when changing the reference.

## Development replay

Install the [optional fingerprint dependencies](../../../../docs/fingerprints.md#retrain-the-full-index), build, then run `vp run evaluate localforage` and `vp run evaluate jszip --json`. The [nine frozen recipes](evaluation.json) test the default and minified browser entries and both nopromises builds against five controls. These are distribution variants of one release.

- Baseline found 4/4 positives with 2/5 false positives, both shared-dependency collisions.
- First pass excluded 18 groups. All four positives remained and neither error recurred. The untransformed readable JSZip and lie distributions still shared one additional anonymous vote. That vote could combine with other scripts.
- Second pass excluded that group too. The index now retains 438 keys in 164 groups, down from 485 keys in 183 groups. All four positive bundles retained 112–155 votes each. All five controls supplied zero votes. JSZip retained its three positives and four clean controls. Its readable distribution still reported pako as expected. The other secondary findings were unchanged.

Directly scanning the four distributed files under dist for both 1.10.0 and the integrity-checked [1.9.0 archive](javascript/references.lock) retained all eight matches with at least 107 votes each. Readable and minified JSZip and lie files supplied zero votes both as published and after SWC minification. No sample code was executed.

The utility replay retained 210 supported export pairs, 16/18 fixed positives and 0/18 false positives. The existing Zustand misses were unchanged. These are regression and development checks.

## Independent validation

On 2026-12-24 an independent author prepared 20 distinct files without access to the detectors, prior samples or predictions. Labels describe inclusion of the localForage core. A driver or external global alone is negative. We froze predictions from fae2741 and 2a0bb67 before reading labels. Each file was parsed separately without execution. A second build from the same installed dependencies reproduced all checksums and rescoring reproduced the predictions.

| Index | Positives detected | False positives | Votes across combined controls |
| --- | ---: | ---: | ---: |
| fae2741 | 9/10 | 1/10 | 8 |
| 2a0bb67 | 9/10 | 0/10 | 0 |

The nine 1.x hits covered 1.0.4, 1.2.10, 1.3.3, 1.4.3, 1.5.7, 1.6.0, 1.7.4, 1.8.1 and 1.10.0. Inputs included published builds with and without the Promise shim, application bundles, source entries and a Cordova driver integration. Both indexes missed the 0.9.3 minified distribution with one distinct vote against a threshold of two. This is an older-release coverage gap. Any tuning on that file counts as development work.

Controls covered lie 3.1.1 with storage and WebSQL, Dexie, idb-keyval, store.js, localstorage-slim, an external adapter and Cordova driver code. The original false positive was the esbuild storage bundle with lie (eight votes). The WebSQL variant had one vote. After exclusion every control had zero votes. Pooling the ten controls into a single scan was a separate diagnostic. The sample is too small to estimate web-wide accuracy.

Both indexes also reported sentry-browser in the two idb-keyval 6.2.2 controls (legacy store migration and draft autosave). Neither recipe imported Sentry. The [Sentry follow-up](../../s/sentry-browser/notes.md#indexeddb-attribution) traced both hits to a shared IndexedDB request wrapper. These cases are now disclosed.

Browser applications used esbuild 0.25.10 with either its own minifier or Terser 5.43.1. The frozen SHA-256 digests identify the independent batch and prediction record.

| Artifact | SHA-256 |
| --- | --- |
| SHA256SUMS | `0c7b4f70273d7cec6a3a27b878a810f56e20779ada7dd192c5687146439abb92` |
| Labels | `9f895289ddf83b83c97e7092e7590dc68e04171f6ead11beed3ddef9b2580668` |
| Predictions | `1cd2bb82cf0da40b7a1854ae9929d7a7809b92b66ac21395ddcb221d3606585b` |

## Shared loaders and PouchDB, 2026-12-25

Started at 16:54 UTC on 904baba. The frozen development set had 4/4 positives and 0/5 false positives. Compare default, minified and no-Promise distributions with JSZip, lie and immediate. The [independent validation](../../../../docs/research/comparison-trial.md#independent-validation-of-the-11-removals) also exercised readable Bluebird builds. Reject the Browserify loader and resolver as packaging evidence shared by unrelated libraries. Investigate PouchDB separately because its two matches are blob handling functions.

One promotion iteration removed two loader keys. Development stayed at 4/4 and 0/5. Secondary findings were JSZip, pako and idb on controls. The prior challenge held 15/15 positives and went from 10 to four activations in 27 controls. Three are partial localForage imports. The other is PouchDB Browser 9.0.0.

The [PouchDB replay](../../../../docs/research/comparison-trial.md#pouchdb-browser) reproduced that false positive on all 12 builds. This is ambiguous attribution of shared blob handling code. Simulating removal of seven more keys cleared those controls with no observed positive losses. No page or runtime evidence was collected from the inert bundles.

[Independent PouchDB validation](../../../../docs/research/comparison-trial.md#independent-pouchdb-validation) exercised all seven keys. The candidate retained 15/20 positives and reduced control hits from 3/19 to 0/19. Five older builds remained coverage misses.

Promotion started at 17:32 UTC on 904baba with the first 11 removals applied. The frozen development set had 4/4 positives and 0/5 false positives. One iteration removed all seven keys across the three shared groups to prevent partial matches combining with unrelated votes. Development retained 4/4 positives and 0/5 false positives. Secondary findings remained JSZip, pako and idb on controls. The [production replay](../../../../docs/research/comparison-trial.md#pouchdb-production-replay) confirmed the simulated results.

## Scoped comparison references, 2026-12-25

Started at 17:39 UTC on 9b0114d. Development positives and false positives were 4/4 and 0/5. Compare readable, esbuild-minified and SWC builds of immediate, lie, jszip/dist/jszip.js. Treat shared utility matches as review evidence only. See the [comparison trial](../../../../docs/research/comparison-trial.md) for distributions and controls.

One comparison pass found 69 distinct overlapping observations and zero selected overlaps. Development retained 4/4 positives and 0/5 false positives. Secondary findings were JSZip, pako and idb. Keep prior helper-import attribution questions separate.

## Core attribution, Phase 9.1

Started 2026-12-25 21:35 UTC on 04731e9. The frozen development baseline matched 4/4 positives and 0/5 controls. The [distribution replay](../../../../docs/research/distribution.md) found two serializer-only bundles and one IndexedDB support check falsely reporting the full library. Compare [upstream utilities and drivers](https://github.com/localForage/localForage/tree/1.10.0/src) in isolation with ordinary and nopromises builds, source imports and mixed applications. The serializer, feature checks and any standalone driver can ship without the core. Treat these as negative for the public localForage finding.

One iteration narrowed [the exact source references](javascript/references.js) from 429 keys in 159 groups to 13 in six. Four groups cover driver selection, setup and lookup. Early 1.x builds rely on the configuration merge function and WebSQL result callback together. These are less distinctive, but removing either loses known positives. Keep one driver callback so combining the tested drivers still contributes only one vote. The former selection.json included every group already present in the source and was removed. The complete ownership observations and comparison inputs are unchanged.

- The 62 archived localForage judgments retained 24/25 positives and went from 3/37 to 0/37 control hits. The legacy 0.9.3 miss remains. On the earlier comparison archive the same three controls changed. Do not count them twice.
- To reproduce the partial-import check, bundle each of the 13 utility and three driver modules under localforage@1.10.0/src separately. Export the namespace to a browser global and scan the readable esbuild, minified esbuild and SWC-minified readable output as inert code. Control hits fell from 14/48 to 0/48. All 48 combined also stayed below threshold. The 12 PouchDB Browser replays stayed clear.
- Checked five additional releases (1.1.1, 1.3.2, 1.4.2, 1.5.6 and 1.7.3), each in ordinary and nopromises form, readable and minified. Both indexes matched 18/20. The two minified 1.1.1 distributions remain below threshold. Readable and minified application bundles using getItem, setItem and createInstance each gave six votes. These checks are development evidence and disclosed regressions.
- The rebuilt development index retained 4/4 positives at six votes apiece and 0/5 false positives. Secondary findings on controls were JSZip, pako and idb. The Chromium popup matched a getItem bundle and readable 1.1.1 on first scan and rescan, and stayed clear with all 16 minified utility and driver bundles together. The loopback page blocked execution with CSP. All scripts parsed.
