# 100-package catalog experiment

Start with the [native sandbox prerequisites](../native/README.md), including the mapped OSS corpus. On Node 24, from the root, run the following.

```sh
npm ci --prefix hundred/current --legacy-peer-deps --ignore-scripts --no-audit --no-fund
npm ci --prefix hundred/older --legacy-peer-deps --ignore-scripts --no-audit --no-fund
npm run hundred
```

The prepared workspace only needs the last command. Package releases are locked. To invalidate all cached single-package builds after changing the extractor or toolchain, run `node hundred/build.mjs --all` first. Passing individual package names rebuilds just those references and samples. The benchmark leaves the installed extension catalog alone.

## Evaluation design

- [apis.txt](apis.txt) lists each npm package, training export and test export. Current and older trees have 100 different version pairs. Older targets favor the prior minor within the major when available, otherwise the preceding stable release. Most gaps are small. We use browser builds and export a single value onto globalThis. There is no runtime behavior validation. CJS and namespace exports can retain large subtrees. Rollup-style exports may vanish completely.
- The current namespace reference uses esbuild with and without minification and an SWC pass on the latter. Acorn fingerprints are attributed to the packages of mapped segments within a function, following both source maps for SWC. The builder strips trailing source-map comments to favor installed file ownership. The Vue runtime and @vue packages are grouped. Ownership is approximate. A reference function may already contain inlined dependencies. Only hashes attributed to a single target across the whole catalog survive the owned filter.
- The compact selector prioritizes coverage of two current training builds. It retains up to 12 matching hashes from each, then fills up to 24 per package. The full policy has no cap. Hybrid adds existing Oxc checks for RxJS, Effect, Zustand and Redux Toolkit. Structural checks are evaluated alongside fingerprints. Scores reflect the supplied fixtures, including the 31 repeated-export pairs. The 69 changed exports can still share implementation.
- [results.json](results.json) distinguishes direct hits on the requested import from all emitted targets. There are 300 current and 300 older single-import observations, plus ten older esbuild bundles with ten imports each. esbuild metadata uses positive bytesInOutput before SWC. Rolldown uses positive renderedLength. The exported names do not enter detection. Transitive catalog members count if emitted. Direct recall includes lit and motion even where the entry left no package-owned bytes. The existing ten-project sample uses referenced source-map segments for labels. Missing paths, vendoring and aliases can make these labels incomplete. No unmatched prediction is automatically proof of a false positive.
- [audit.json](audit.json) maps functions behind unmatched external hybrid predictions to their starting source locations. Counts include repetitions. They can exceed the number of unique votes. [timing.json](timing.json) measures the existing JS reverse index and Oxc WASM under Node. Median of five timed loads after one warmup, then median of ten per-bundle medians with five timed scans after one warmup. No acquisition, disk reads or browser UI. Packed sizes exclude the shared engine. Both 100-target indices are checked against independent scoring on every mixed build.
- [registry.json](registry.json) records versions, API pair, candidate counts, structural checks, emitted builds and older-release outcomes. Routes are retrospective triage. A portable entry hit all three older builds, which does not establish specificity or broader version support.

## Organizing checks

Keep identity and evidence separate. Use a package record for import aliases, owned sources, test exports, target versions and the names of optional structural checks. Compile fingerprints into one reverse index. Keep shared implementations under a family label unless a second discriminator can establish the exact package. Keep re-export edges directional. Finding lit-html does not prove lit. Require negative fixtures from siblings, direct dependencies and compiler helpers. Gate each release on both hits and unwanted labels, with separate review for mapped conflicts. The naive, owned and compact files are experiments, not replacements for the shipped index.
