# D3 ownership in the sealed chart applications

All 15 unresolved D3 findings have retained package code in the original script. The disposition is **bundled dependency** for each row. The [historical counts and labels](secondary-inventory.md) are preserved. Static source matches establish presence in these assets. They do not establish a mounted widget, execution of each module, an application-level import, or the presence of the complete D3 distribution.

- **TS3, Better-T-Stack.** The sealed deployment retains the witnesses below in `js-tanbts-00`. The original application's pinned package manifest names both Recharts and Visx. Its Bun lock resolves Recharts 3.11.3 through victory-vendor 38.1.1, and Visx 4.0.1-alpha.0 through @visx/vendor 4.0.0-alpha.0. Both routes lead to overlapping D3 dependency trees. The witnesses match standalone upstream release source after minification, and the tarball integrity values for those samples are present in the app lock. No sealed source map ties these ranges to individual importers. In particular, `formatGroup.js` is byte-identical in d3-format 3.1.0 and 3.1.2, both present in the lock. The deployment commit and exact served package versions are unverified. [Source manifest](https://github.com/AmanVarshney01/create-better-t-stack/blob/5b654e4af574e08af823e1be55064123f9bf35f1/apps/web/package.json), [lock](https://github.com/AmanVarshney01/create-better-t-stack/blob/5b654e4af574e08af823e1be55064123f9bf35f1/bun.lock)
- **EX1, Upashamana.** The sealed deployment retains the witnesses in `js-expoup-00`. The pinned project lock resolves victory-native and victory-vendor to 36.9.2. The vendored CommonJS archive matches emitted code inside eight separate Metro modules. All eight are reachable from sealed Metro module 2980, which exports `VictoryChart`. That is a static path in the original module dependency table. The isolated source comparison tests the pinned archive against the sealed asset but does not prove the deployment used a particular source commit or that every witness is version-exclusive. The app lock also lists standalone D3 packages. Standalone versions in that lock do not identify the exact origin of the copies inside the vendor archive. [Source manifest](https://github.com/medhabalaji/upashamana1/blob/244364f347e2115105996f1cf73a4014d2489d08/package.json), [lock](https://github.com/medhabalaji/upashamana1/blob/244364f347e2115105996f1cf73a4014d2489d08/package-lock.json)

## Row evidence

Ranges use half-open UTF-16 offsets in the historical script. The reference is a path under the named package's `src` directory, or under that directory inside the vendor for EX1. Length is the contiguous token match after normalizing identifier names. Property names after a dot, literals and operators are preserved. Base votes and structure come from the production scanner replay of the sealed files. Full vote identifiers, module ranges, paths, source ranges and witness hashes are available from the runners. All rows were historically confirmed in both scanner scopes.

| Case | Finding        | Reference file       | Sealed range    | Matching tokens | Metro ID | Original base votes | Original structure |
| ---- | -------------- | -------------------- | --------------- | --------------: | -------: | ------------------: | ------------------ |
| TS3  | d3-color       | `color.js`           | 930679–933829   |             769 |        — |                  11 | no                 |
| TS3  | d3-format      | `formatGroup.js`     | 945465–945679   |             140 |        — |                   4 | no                 |
| TS3  | d3-interpolate | `string.js`          | 941931–942285   |             259 |        — |                   6 | no                 |
| TS3  | d3-path        | `path.js`            | 916873–917441   |             346 |        — |                   6 | no                 |
| TS3  | d3-scale       | `band.js`            | 929029–930120   |             589 |        — |                  16 | no                 |
| TS3  | d3-shape       | `curve/monotone.js`  | 920601–921342   |             401 |        — |                   5 | no                 |
| TS3  | d3-time        | `ticks.js`           | 955099–955319   |             180 |        — |                  11 | no                 |
| EX1  | d3-array       | `quantile.js`        | 4276452–4276648 |             148 |     2689 |                  15 | yes                |
| EX1  | d3-color       | `color.js`           | 4049649–4052348 |             596 |     2533 |                   6 | no                 |
| EX1  | d3-ease        | `elastic.js`         | 4014860–4014979 |              74 |     2399 |                   6 | no                 |
| EX1  | d3-format      | `formatSpecifier.js` | 4299413–4299723 |             129 |     2739 |                   6 | no                 |
| EX1  | d3-interpolate | `basis.js`           | 4063153–4063322 |             130 |     2539 |                  19 | no                 |
| EX1  | d3-scale       | `time.js`            | 4311174–4311357 |             132 |     2756 |                  18 | no                 |
| EX1  | d3-shape       | `arc.js`             | 4364718–4365017 |             280 |     2794 |                  11 | yes                |
| EX1  | d3-time        | `ticks.js`           | 4328231–4328754 |             246 |     2774 |                   6 | no                 |

Original SHA-256 digests are `81b65daca410ded14514a39a0ec7d4720bdc32eabba04c67937072f3e4c66283` for TS3 and `02d12eb617c7f6f291be451180bb831102ad2b125b8d1c52e9b1d49f50e8ca3c` for EX1.

## Differential builds

Minified esbuild bundles importing the published standalone ESM or Victory's vendored CommonJS confirmed all their assigned D3 packages in the production and development scanners. The ESM bundle also confirmed its transitive d3-array. A Chart.js 4.5.1 line-chart entry with its own rendering implementation returned zero D3 findings in either scanner. Its esbuild input graph contains Chart.js and no D3 packages. None of the 15 original witness spans was replicated in that control. The longest overlap was 32 normalized tokens in the two color comparisons, versus 769 and 596 tokens in the originals. Positive builds use explicit package imports to verify the scanner and package fingerprints. They cannot establish historical package ownership without the sealed original comparisons above.

The `index.js` files were excluded from source matching after a first pass found large generic re-export wrappers in several independently minified ESM modules. A rolling index with exact token verification replaced the initial string-window index. It returned the same selected source spans with a smaller temporary index. Validation worker `/root/d3` ran the provenance, control and scanner comparisons on GPT-6.2-sol in Node 26.15.0, approximately 16:38–16:49 UTC on 28 December 2026. One initial script-writing attempt failed on shell heredoc quoting. Typechecking also caught untyped Acorn AST boundaries and inferred tuple types, which were corrected. No commits or score changes were made by this worker.

For display and reporting, preserve the package detection and attach a bundled dependency qualifier when evidence supports it. Keep the direct application dependency and executing feature fields unset unless supported separately. For TS3, resolving the upstream package to Recharts or Visx would require a deployment-linked source map or the original deploy's dependency and module graph. For EX1, the static Victory path supports its association with the vendor. An original runtime capture would answer active use separately.

## Replay

Run at the repository root after building the scanners. Acquire the two pinned locks and exact reference releases into a scratch directory. Set `seal` to the retained `fullstack-981d491` directory.

```sh
export PATH="$HOME/.nvm/versions/node/v26.15.0/bin:$PATH"
lab=$(mktemp -d)
curl -fsSL https://raw.githubusercontent.com/AmanVarshney01/create-better-t-stack/5b654e4af574e08af823e1be55064123f9bf35f1/bun.lock -o "$lab/bts.lock"
curl -fsSL https://raw.githubusercontent.com/medhabalaji/upashamana1/244364f347e2115105996f1cf73a4014d2489d08/package-lock.json -o "$lab/expo.lock"
npm install --prefix "$lab" --save-exact --no-audit --no-fund --ignore-scripts \
  acorn@8.15.0 esbuild@0.27.0 chart.js@4.5.1 @kurkle/color@0.3.4 victory-vendor@36.9.2 \
  d3-array@3.2.4 d3-color@3.1.0 d3-ease@3.0.1 d3-format@3.1.2 \
  d3-format-bts@npm:d3-format@3.1.0 d3-interpolate@3.0.1 d3-path@3.1.0 \
  d3-scale@4.0.2 d3-shape@3.2.0 d3-time@3.1.0 d3-time-format@4.1.1 internmap@2.0.3
node tests/validation/attribution-d3.mts "$seal" "$lab" TS3 > "$lab/TS3.json"
node tests/validation/attribution-d3.mts "$seal" "$lab" EX1 > "$lab/EX1.json"
node tests/validation/attribution-d3-scan.mts "$lab/builds" production > "$lab/production.json"
node tests/validation/attribution-d3-scan.mts "$lab/builds" development > "$lab/development.json"
```

The [source runner](../../tests/validation/attribution-d3.mts) verifies the locks and archived bodies, then emits range receipts and bundle metafiles. The [scanner runner](../../tests/validation/attribution-d3-scan.mts) emits detailed decisions, votes and scanner digests. It can accept an explicit read-only dist path as its final argument. The first differential run used the integrated scanner artifacts with catalogue plans `f72f87d786d3dbac` and `d7b8a83607ed348d`. The full WASM, catalogue and signal hashes are in its output. A clean lab install reproduced both source receipts and all three differential bundles byte for byte. The newly built local scanner produced identical differential JSON in both scopes. The coordinator owns the packaged extension run.

| Differential artifact      | SHA-256                                                            |
| -------------------------- | ------------------------------------------------------------------ |
| TS3 standalone D3 replay   | `26c5b388172faf733faa4ad627c242ab5000064773e949f0f01f5a71fdba57b2` |
| EX1 vendored D3 replay     | `6a9881309432f8f4c47a375d1191cc34f4df1ecacccf9b8057f7273f778ce120` |
| Chart.js competing control | `51d3f628b124b837871e0c76e74db042460af802b3aaad480bb2575ee812ea47` |
