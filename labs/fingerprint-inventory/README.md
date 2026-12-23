# Source selections and a retained inventory

This lab tests whether reviewers can work from readable JavaScript and still see collisions with functions nobody selected. It has no production build hook. The package set, two-vote rule and Redux source format are fixed for the experiment.

## Reproduce

Run from the repository root with the workspace Node version and a built engine (`vp run build`). The first two commands need no installed reference packages or training modules. The tests also use the workspace parser.

```sh
node labs/fingerprint-inventory/inventory.mts
node labs/fingerprint-inventory/inventory.mts 52946eccc7e01e0ef02d12fc
node --test labs/fingerprint-inventory/inventory.test.mts
```

For fresh extraction, install the small training toolchain. Each reference gets a disposable npm install from its own lock with lifecycle scripts disabled. Collection parses and bundles the code without running it. No install of the full training corpus is needed.

```sh
npm ci --prefix tools/fingerprints/training --ignore-scripts --legacy-peer-deps
node labs/fingerprint-inventory/collect.mts --check redux
node labs/fingerprint-inventory/replay.mts
```

Replay checks all four compressed files byte for byte and scans the actual temporary builds. To deliberately regenerate, run `node labs/fingerprint-inventory/collect.mts redux` for one package or omit the ID for all. Always replay before accepting binary changes. A local stamp catches changed locks, recipes, collector, training helpers or WASM bytes. It cannot authenticate a submitted binary. A different engine build may require regeneration even with equivalent semantics. Compressed bytes can also depend on the Node toolchain.

## What a reviewer sees

The two Redux files contain complete functions from the published 5.0.1 module with provenance comments and the adjacent upstream MIT notice. The release identifies the source. It gives no version guarantee for detected sites. The trial checks the exact function body digest against that release and derives its key with the shipping WASM engine. A submitted hash alone cannot select anything.

Each observations.bin is gzip-compressed JSON. It retains all eligible function occurrences, including rejected and unselected ones. Bundle records include a content digest and a source path table. Rows hold the key, UTF-16 offset in generated JS, source indices and an optional original function digest. Unmapped observations and disagreements between Acorn and Oxc prevent selection. Raw paths allow ownership changes without reinstalling anything. Missing references fail the fixed manifest check.

For the single-file Redux module, mapped segments must fall within one original top-level function and resolve to the same file. Each selection must yield exactly one corresponding row per build. This conservative rule can reject nested helpers, inlining or dead code removal. It does not prove a transformation preserved semantics. Replay and review remain necessary.

## Findings

The original three inventories total 81,759 bytes for 4,191 occurrences and 3,712 distinct keys. Eight keys had unknown attribution and one had multiple known owners. The latter, 52946eccc7e01e0ef02d12fc, appeared in Angular core and two Svelte entry points, only in readable builds. Neither framework contributed a selected key. A separate test injects a new unselected owner for a Redux variant and requires compilation to fail.

| Redux 5.0.1 input | Original hashes only | With mapped variants, distinct functions |
| --- | ---: | ---: |
| Published ESM | 2 | 2 |
| esbuild readable | 1 | 2 |
| esbuild minified | 0 | 2 |
| Six Angular and Svelte builds | 0 each | 0 each |

The two selections produced five keys. Pairing each original with its own minified form crossed the existing runtime threshold twice in separate tests. The trial counts one vote per original function, so neither pair triggers a match. The isolated payload occupies 78 bytes in the current base-key layout plus five bytes of group IDs. The original encoding used one byte per group ID. No lab data enters the extension.

A separate investigation of 14 previously missing production keys found agreement after replacing lone surrogate escapes in 12 core-js functions and removing defaults from destructuring assignments in two Yup functions. Replay includes minimal probes and controls for both discrepancies. No production parser behavior was changed.

## Decision boundary

Keep the readable selections and the broader evidence separately. A source-only lookup lost both minified votes. A flat union overcounted variants. The binary is useful for offline review only while regeneration remains reproducible and mandatory for changed inputs.

## Expanded validation

Run `node labs/fingerprint-inventory/verify.mts` after the setup above. It tests offline selection, checks fresh collection byte for byte and compares the frozen selections with the built extension. Add `--keys` for per-key diagnostics. The optional `--require-parity` rejects any lost shipping match on a positive. This check now applies to the module selection. The original two-function result is reported separately. Unexpected trial hits on controls always fail validation.

The fourth inventory adds Redux Toolkit 2.16.0 (409 observations, 7,735 bytes). Four selected variants also occur in Toolkit. All map to its Redux dependency. Reclassifying them as Toolkit functions would incorrectly suppress those votes.

A separate temporary install exercises Redux 5.0.1, 5.0.0 and 4.2.1, plus Toolkit, using whole modules and four individual exports each. Immer, Reselect, MobX and Zustand vanilla provide controls. Each input gets readable esbuild, minified esbuild and SWC over readable esbuild. The script traces generated segments through both maps where applicable. A positive means mapped Redux code survived, even when too little survived to identify it. This measures package presence only. The 72 builds share inputs and include reference builds, so this is a development comparison, not blind accuracy data.

| Detector or diagnostic restriction | Matches among 60 positives | Hits among 12 controls |
| --- | ---: | ---: |
| Two reviewed functions with grouped variants | 4 | 0 |
| Shipping keys observed in full 5.0.1 esbuild bundles | 22 | 0 |
| Same restriction including SWC | 31 | 0 |
| Shipping catalogue | 39 | 0 |

All four trial matches were also shipping matches. The two middle rows retain shipping vote rules and filter existing evidence. They measure coverage available under each restriction. They do not validate automatic promotion of extracted keys. All eight remaining shipping matches outside the full 5.0.1 builds involved Redux 4.2.1.

All 94 shipping Redux keys occurred in successful matches and none appeared in controls. Removing one key at a time changed at least one detection for only four keys. Keeping just those four preserved 12 of 39 matches. Individual removal cannot establish which sets can be removed together.

## Module-level selection

The [selection](modules/selection.json) names the published ESM files in Redux 5.0.1 and 4.2.1. The separate [lock](modules/package-lock.json) pins both archives and transitive dependencies. No validation cases supply keys. The module collector uses whole-package imports only, reads the selected files as text and discards the temporary install. The compressed inventory retains generated offsets, path attribution, module digests, function names, lines and rejection reasons. It adds 3,279 bytes to the repository.

From the root, after the setup above, run the following commands as needed.

```sh
# Offline summary and one function's variants
node labs/fingerprint-inventory/module-plan.mts
node labs/fingerprint-inventory/module-plan.mts createStore.dispatch

# Inspect a rejected key, then retrieve readable source from both locked releases
node labs/fingerprint-inventory/module-plan.mts 6598299cc819994783d97fa9
node labs/fingerprint-inventory/module-collect.mts --source createStore.dispatch

# Regenerate after changing module inputs, then require clean replay and parity
node labs/fingerprint-inventory/module-collect.mts
node labs/fingerprint-inventory/verify.mts --require-parity
```

Source inspection requires the npm archives or a populated cache. It checks regenerated observations against the committed bytes before printing source. An exclusion such as `"exclude": { "createStore.dispatch": "Reason for review" }` removes all votes assigned to that exact name without recollection. It does not remove a containing function or every function that calls it. Unknown names and empty reasons fail.

The collector maps esbuild and SWC output back to the smallest enclosing function in the selected file. SWC can inline code from another function. Where the mapped span crosses function boundaries, the collector accepts a function only when both generated boundaries map exactly to its source boundaries in that same file. Before that adjustment, all three SWC combineReducers imports missed. Those failures informed development and cannot serve as blind evidence.

| Selection | Hits on 60 mapped positives | Hits on 12 controls |
| --- | ---: | ---: |
| Two reviewed functions | 4 | 0 |
| Two reviewed modules | 39 | 0 |
| Shipping catalogue | 39 | 0 |

The module plan retains 92 of 94 shipping keys, all from the existing set, in 18 function groups. It rejects 20 other keys outside the selected modules and two shipping keys with ambiguous or missing function attribution. The two omissions changed no result in this matrix. Nine compose builds together give one vote. The 1,214-byte grouped record costs 68 bytes more than a 94-key record in the original layout.

**Limits.** All 21 shipping misses remain. Names are a heuristic across versions. Renames can split votes and anonymous siblings can share a group. Ownership checks cover the lab inventories, not the whole training corpus. The package name, base-vote rule and single-package encoding remain Redux-specific. The Axios trial below extends the experiment to a second package. The production follow-up is documented in the catalogue audit. The lab does not automate license review.

## Multi-file selection and independent validation

The [Axios selection](axios/selection.json) pins 1.22.0 and selects the browser bundle's mapped files under `lib/`. A trailing slash selects a directory. Only files actually present in the readable or minified esbuild maps are eligible. A generated function must map to a single selected file. Its group includes the relative path to avoid merging identically named helpers in different files. An exclusion uses that same qualified name. Both module inventories participate in collision checks, including rejected observations.

```sh
node labs/fingerprint-inventory/module-plan.mts --axios
node labs/fingerprint-inventory/module-collect.mts --axios --source 'lib/core/AxiosHeaders.js#parseParameters'
node labs/fingerprint-inventory/module-collect.mts --axios --check
node labs/fingerprint-inventory/independent.mts
```

Across 40 files, 461 keys formed 199 groups. All were present among the 525 shipping Axios keys. Two keys had conflicting function names, 29 lacked an enclosing function and 36 mapped outside the selection. The compressed research inventory takes 20,220 bytes. The trial payload takes 6,011 bytes including group IDs, compared with 6,318 bytes for 525 keys in a single shipping record. The catalogue audit below extends the encoding beyond 256 groups.

An independent agent selected and labelled [28 cases](independent/rationale.md) without access to detector logic. The grouped payload was frozen before inspecting the cases. The generator verifies retained package bytes and reproduces the recorded case and provenance digests. The runner installs the locked dependencies in a temporary directory, parses fixture code without running it and deletes the directory afterward. The full lab verification includes this replay.

| Independent cases | Shipping | Module selection |
| --- | ---: | ---: |
| 15 positives across five versions | 13 detected | 13 detected |
| 13 controls | 0 votes | 0 votes |

Both misses came from Axios 0.18.1, once as a published minified asset and once bundled into an application. Both yielded zero matching keys. The shared limitation is reference coverage for those builds. Lowering the vote threshold would not recover them. These are now regression cases. Any tuning needs fresh independent evidence.

The experiment supports module selection for Axios and Redux. It does not establish catalogue-wide precision, resolve all anonymous function identities or test a global rebuild across all packages. See the production follow-up for the migration checks.

## Catalogue-wide feasibility

See the [audit report](audit.md) and [100-package results](audit.csv) for the full replay, storage measurements, reproduction commands and remaining migration risks.
