# Historical Floating UI attribution

Three unresolved findings in the [sealed secondary inventory](secondary-inventory.md) have original-bundle evidence for a bundled dependency. The original application source pins independently support a Base UI dependency path. The retained bundles establish code presence. They provide no execution trace, source map, or attestation tying either deployment to the exact source commit and package patch.

| Case and original finding | Disposition | Original bundle and evidence |
|---|---|---|
| TS1 `@floating-ui/core` | Bundled dependency | `js-tan-00`, SHA-256 prefix `159eb4268ea8`. At UTF-16 offset 400744, the placement coordinate function shares 198 distinct seven-token windows with the 1.8.0 function, out of 203 upstream and 205 in the bundle. At offset 402286, the position computation has the same middleware initialization, named result merging, placement and rectangle resets, and capped iteration restart. The historical production finding cites two base fingerprints, both in script 0. |
| TS1 `@floating-ui/dom` | Bundled dependency | Same asset. The 1.8.0 DOM distribution yields six complete normalized function-body matches. They include clipping ancestor rectangle selection at 410401, offset parent lookup at 411804 and 411952, element rectangles at 412182, and the observation callback at 413162. The historical production finding cites eight base fingerprints in script 0. |
| TS3 `@floating-ui/dom` | Bundled dependency | `js-tanbts-00`, SHA-256 prefix `81b65daca410`. The same published DOM release yields complete normalized matches for offset parent selection at 441981 and an observer callback at 444117. Both normalized bodies also occur in TS1. Adjacent code contains the positioning middleware and Base UI focus markers. The historical production finding cites seven base fingerprints in script 0. |

The original script URLs were [TanStack.com index](https://tanstack.com/assets/index-BWPopMfM.js) and [Better-T-Stack index](https://better-t-stack.dev/assets/index-Csq0iE4e.js). The replay reads the sealed captures and checks their full hashes. The corresponding application lockfiles pin Base UI React 1.8.0 and 1.9.0, respectively. Their installed dependency path is `@base-ui/react` → `@floating-ui/react-dom@2.1.9` → `@floating-ui/dom@1.8.0` → `@floating-ui/core@1.8.0`. The two source lockfiles agree with the npm fixture lock on all three Floating UI archive integrities. Verify the TanStack lockfile against SHA-256 `58d1ebc42217124cbafcc64b69a4ca943c9267d8350ee2758692a4358e996df9` and the Better-T-Stack lockfile against `64fedc91c77b50dfca0850a902ec4ed53d8a88765e53f08bee940ffa9e4cf199`. [TanStack source lockfile](https://raw.githubusercontent.com/TanStack/tanstack.com/08aff3996f783fa77cb8c47b76e5460f2fe01d42/pnpm-lock.yaml), [Better-T-Stack source lockfile](https://raw.githubusercontent.com/AmanVarshney01/create-better-t-stack/5b654e4af574e08af823e1be55064123f9bf35f1/bun.lock)

## Differential builds

Each esbuild case exposes only the named entry exports. The replay records which release files contribute bytes after tree shaking. Production and development produce the same decisions and base fingerprint counts for Floating UI. A dash indicates no qualification record. Both packages require two base votes or eight expanded votes to qualify in these cases.

| Emitted input | Floating core code | Floating DOM code | Core base votes | DOM base votes |
|---|---|---|---:|---:|
| Base UI 1.8.0 Tooltip | Yes | Yes | 3 | 11 |
| Base UI 1.9.0 Tooltip | Yes | Yes | 3 | 11 |
| Base UI 1.9.0 Button | No | No | — | — |
| Floating UI DOM positioning and update exports | Yes | Yes | 1 | 11 |
| Floating UI core positioning and middleware exports | Yes | No | 1 | — |
| Popper 2.11.8 positioning competitor | No | No | — | — |

Only the direct DOM build and the two Tooltip builds report DOM. Both Tooltip builds report core. A Base UI declaration alone cannot establish either dependency’s presence in a particular asset after tree shaking. Conversely, the direct and transitive builds demonstrate genuine core presence with an insufficient vote count. The TS3 bundle also contains a corresponding core reset loop and placement function at offsets 432880 and 431364. TS3 core was outside the three historical findings and remains outside their counts.

Keep the existing three observations as bundled dependencies when describing package attribution. Use the historical rows and the direct partial core builds as a regression set if core recall is investigated. Include Popper and a tree-shaken Base UI control. The production detector reasons support code evidence and carry no ownership path, direct dependency, version, or mounted-feature claim. Consider surfacing bundled dependency provenance only where an independent map or known distribution establishes the relationship.

## Reproduction

Run from the repository root with Node 26.15.0. Build the repository scanner assets first or point the replay at read-only production and development scanner packs with the matching generated catalog modules. Supply the retained `fullstack-981d491` directory as `root`.

```sh
export PATH="$HOME/.nvm/versions/node/v26.15.0/bin:$PATH"
d=tests/validation/attribution-floating
npm ci --prefix "$d" --ignore-scripts --no-audit --no-fund
scratch=$(mktemp -d)
node "$d/replay.mjs" "$root" production dist/assets > "$scratch/production.json"
node "$d/replay.mjs" "$root" development dist/development > "$scratch/development.json"
jq '.historical, .differential' "$scratch/production.json"
```

The matcher strips local names and normalizes quoting and selected syntax while preserving member accesses and literal strings. The comparison reports exact matches under those normalizations and separately ranks seven-token windows for the core functions. Offsets are half-open UTF-16 locations. Inspect the contiguous code and upstream dependency chain before using a window match as attribution. The upstream lock and code comparisons support the release lineage, and replayed controls establish how the scanner handles different builds. The comparisons cannot isolate a deployed patch from a nearby release with the same relevant functions.

The focused replay completed in both modes with all scripts parsed. Plans `f72f87d786d3dbac` and `d7b8a83607ed348d` matched scanner packs with binary SHA-256 prefixes `119f142296a5` and `2b63468b4ea1`, and both used WASM `3407118bccb3` and signals `f98a9cddd9f7`. The replay uses the extension's JavaScript scanner and reports raw observations. It did not run a browser or test popup presentation. The saved historical reasons supplied the original decisions. No historical score or recorded label was modified.

The delegated attribution analyst (GPT-6.2-sol) worked from 16:40 to 16:46 UTC on 28 December 2026, independently retrieving the two pinned lockfiles, matching original bundle functions, and constructing the differential fixtures. The first token comparison matched DOM functions but did not match transformed core functions in full, so the second pass retained member names and compared local token windows for the core functions. An initial extraction used the unavailable `python` alias and succeeded under `python3`. The parent coordinates review and repository-wide checks.
