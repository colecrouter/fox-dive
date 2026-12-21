# Fingerprint ownership and structural fallbacks

From the sandbox root, complete the [resilience setup and run](../resilience/README.md), then run the following with Node 24.

```sh
sh ownership/fetch.sh
npm run ownership
```

The prepared workspace only needs the second command. This experiment leaves the default detector and previous binary databases intact. [Results](results.json) include per-case predictions, timings, counts and reasons for rejecting reference hashes. [Report](report.html) compares policies. [Corpus](corpus.json) records the new JS digests and ground truth.

## Reference generation

[reference.mjs](reference.mjs) rebuilds the original 11 references and the expanded RxJS, Svelte and Toolkit references. Acorn emits the existing 96-bit fingerprints with their function spans. We collect the source packages of mapped segments within each span, tracing SWC positions back through esbuild. The generated/ownership/owners.json index unions evidence per hash within a target across variants. A hash survives only if the observed set contains exactly the target. Unknown, mixed, wrapper and foreign provenance can therefore cost recall. Unmapped gaps between segments are invisible. Source maps approximate provenance and cannot establish authorship. Vue includes its @vue family, Angular accepts its upstream packages/core paths and npm aliases are normalized to the reference target.

[evaluate.mjs](evaluate.mjs) checks the previous full and compact predictions against all earlier scored cases. It compares filtering the final tables against repeating the previous greedy selection on the owned pool. Reselection uses only the original training examples. No new consumer participates in selection. The original two/eight thresholds stay fixed. The three packed outputs are full.bin (filtered), greedy.bin (filtered after selection) and reselected.bin (filtered before selection). The latter holds 2,602 gzip bytes of names, counts and hashes. Analysis code is separate. The four Svelte collision occurrences from Redoc and slash-admin are asserted to originate in clsx. Standalone clsx reproduces the same error in the original full database.

## Tests and limitations

- As before, 128 app builds, 132 release builds, 44 controls and ten external projects are regressions. The 99 training release builds are included in the 132. The RxJS label on Angular release builds remains excluded because the examples may bundle RxJS transitively.
- [consumers.mjs](consumers.mjs) builds namespace entries for eight independently maintained packages and six helper controls with esbuild. The emitted byte counts in build metadata establish RxJS or Effect presence. All four RxJS consumers share 7.8.2. Four Effect consumers cover 3.17.7 and 3.22.6. These local builds are correlated. The published Effect language-service entry has used map segments from Effect 4.0.5. Polkadot API has no matching map and is excluded from scoring. Its RxJS match is an observation only. Maps and metadata never enter bundle detection.
- Results keys ending in Z include the earlier Zustand check. All adds both [new structural checks](structure.mjs). RxJS requires related prototype methods, a lifted instance of the same constructor carrying the source and operator, and subscription calls. Effect requires a brand key resolving to the expected string or global symbol, a variance record and an iterator wrapping this. These are static patterns with lexical resolution. Equivalent implementations can match, and split chunks, rewritten prototype methods or property mangling can defeat them.
- Reselection plus both checks retains 121/132 prior app labels and 7/8 earlier external labels. Release misses are three Solid 2.0.0 builds and four SWC/Vite Toolkit 1.8.6 and 1.9.3 builds. The original compact model already missed Solid. Nine new positives were detected, with no false hits among 258 negative decisions across the earlier external projects and new scored cases. The checks recover UploadThing shared, Effect language service and two older RxJS SWC builds. The earlier Svelte miss in rrweb Player remains.
- Each of 330 cases compares eager checks to skipping targets already detected by the reselected hashes. The assertion requires identical additional matches. Timings cover only these two new checks including string gates and Acorn scope analysis. They exclude Oxc, hash lookup, I/O, and Zustand. Single-pass Node observations run eager first, so warm-up and GC can affect the comparison. The new rules still parse whole candidate chunks. The next performance test should narrow them to Oxc spans while preserving lexical context.
