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

Replay checks all three compressed files byte for byte and scans the actual temporary builds. To deliberately regenerate, run `node labs/fingerprint-inventory/collect.mts redux` for one package or omit the ID for all. Always replay before accepting binary changes. A local stamp catches changed locks, recipes, collector, training helpers or WASM bytes. It cannot authenticate a submitted binary. A different engine build may require regeneration even with equivalent semantics. Compressed bytes can also depend on the Node toolchain.

## What a reviewer sees

The two Redux files contain complete functions from the published 5.0.1 module with provenance comments and the adjacent upstream MIT notice. The release identifies the source. It gives no version guarantee for detected sites. The trial checks the exact function body digest against that release and derives its key with the shipping WASM engine. A submitted hash alone cannot select anything.

Each observations.bin is gzip-compressed JSON. It retains all eligible function occurrences, including rejected and unselected ones. Bundle records include a content digest and a source path table. Rows hold the key, UTF-16 offset in generated JS, source indices and an optional original function digest. Unmapped observations and disagreements between Acorn and Oxc prevent selection. Raw paths allow ownership changes without reinstalling anything. Missing references fail the fixed manifest check.

For the single-file Redux module, mapped segments must fall within one original top-level function and resolve to the same file. Each selection must yield exactly one corresponding row per build. This conservative rule can reject nested helpers, inlining or dead code removal. It does not prove a transformation preserved semantics. Replay and review remain necessary.

## Findings

The three inventories total 81,759 bytes for 4,191 occurrences and 3,712 distinct keys. Eight keys had unknown attribution and one had multiple known owners. The latter, 52946eccc7e01e0ef02d12fc, appeared in Angular core and two Svelte entry points, only in readable builds. Neither framework contributed a selected key. A separate test injects a new unselected owner for a Redux variant and requires compilation to fail.

| Redux 5.0.1 input | Original hashes only | With mapped variants, distinct functions |
| --- | ---: | ---: |
| Published ESM | 2 | 2 |
| esbuild readable | 1 | 2 |
| esbuild minified | 0 | 2 |
| Six Angular and Svelte builds | 0 each | 0 each |

The two selections produced five keys. Pairing each original with its own minified form crossed the existing runtime threshold twice in separate tests. The trial counts one vote per original function, so neither pair triggers a match. The isolated payload occupies 78 bytes in the current base-key layout plus five bytes of group IDs. The one-package encoding supports at most 256 groups. No lab data enters the extension.

A separate investigation of 14 previously missing production keys found agreement after replacing lone surrogate escapes in 12 core-js functions and removing defaults from destructuring assignments in two Yup functions. Replay includes minimal probes and controls for both discrepancies. No production parser behavior was changed.

## Decision boundary

Keep the readable selections and the broader evidence separately. A source-only lookup lost both minified votes. A flat union overcounted variants. The binary is useful for offline review only while regeneration remains reproducible and mandatory for changed inputs.

This is a development sample from one positive release and two unrelated frameworks. It does not measure precision, establish general utility, or reproduce the full background, sibling, control and SWC passes. Before migration, test a dependency-heavy package, alternative releases, partial imports and independent controls. Compare lost detections and false positives with the shipping catalogue. Require clean regeneration in verification before trusting generated submissions. License-review automation remains separate.
