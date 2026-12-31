# Reusing detector build inputs

Both forms of reuse are local to one checkout. A missing, unreadable or mismatched receipt means the work runs again. Receipts detect stale and damaged files. They are not signatures and do not defend against someone who can write to the checkout.

## Optional installs

```sh
vp run optional install fingerprints          # reuses verified trees
vp run optional install fingerprints --fresh  # always runs npm ci
```

After `npm ci` succeeds, [the installer](../tools/optional.mts) records a receipt in that target's `node_modules`. Reuse requires the same manifest, lockfile, project `.npmrc`, checkout path, Node, npm, platform, install flags and `omit`, `include`, `install-strategy`, `os`, `cpu` and `libc` settings. Every installed name, file mode and byte must also match.

- Setting `CI` to anything but `false` implies `--fresh`.
- A linked `node_modules` is replaced by a real install. The link target is left alone.
- A tree that links outside itself is never reused.
- Anything that writes into `node_modules` after installation causes a reinstall.

## Scanner assets

The verification workflow caches Cargo dependencies. For WASM builds, Cargo tracks the Rust sources and the driver supplies the sorted list of structural detector paths. Adding, removing or renaming a detector updates the registry. Editing a fixture or icon alone leaves the compiled WASM reusable. Direct Cargo commands still watch the full catalog for new detectors.

A normal build compiles WASM first, then verifies all reference sources against the review receipt. Both packs share that build’s ownership checks. Production includes only supported records and their provenance, plus the shared comparison sources. Run `vp run validate` for standalone verification without packaging.

```sh
vp run catalog:build
vp exec node tools/build.mts --reuse-scanner
```

`vp run verify:local` applies the same reuse to full verification.

`vp run build`, `vp run verify`, CI and release builds still regenerate the parser and both fingerprint packs. `--reuse-scanner` skips those three stages when nothing that produces them has changed. Extension, CLI and playground bundles, notices and provenance are always rebuilt. Setting `CI` disables the flag. Omit it for an independent fresh rebuild.

The [receipt](../tools/reuse.mts), `dist/scanner-stage.json`, covers:

- the existing scanner inputs for every JavaScript detector
- all of `crates`, `packages`, `tools` and `catalog/schemas`, excluding installed and generated directories
- root manifests, lockfiles and project Cargo configuration
- production structural detector selection, checkout path, Node, Rust, Cargo and `CARGO*` or `RUST*` variables
- the bytes of the parser, catalog, signals and provenance in `dist/assets` and `dist/development`

Editing a page-only selector keeps the scanner. Editing a JavaScript detector's `technology.json`, anything under its `javascript` directory or any file under `tools` rebuilds it. The last rule is deliberately broad.

The receipt does not inspect installed package contents, a Cargo configuration outside the checkout or the compiler binaries. Run without the flag after changing any of them.

## Local measurements

28 December 2026, Node 26.15.0, warm npm and Cargo caches, one sample each on a shared machine.

| Step                   | Regenerated |   Reused |
| ---------------------- | ----------: | -------: |
| Install `fingerprints` |         24s |       5s |
| Install `rendered`     |         48s |      10s |
| `tools/build.mts`      |         14s | 6s to 7s |

Verification hashes the installed tree, so its cost grows with the tree. Rebuilt and reused scanner assets matched the initial baseline byte for byte.

Run the invalidation tests with `vp test run tools/reuse.test.mts`.

## Push verification

A newer push cancels the previous run on that branch. [The selector](../tools/verification.mts) checks the cumulative diff since the last successful push on the same branch. If that commit is missing from the 50-commit checkout, ancestry is uncertain, or a path is unknown, all checks run.

Fast checks always run. Ordinary documentation stops there. The generated backlog, extension UI and icon edits add packaging and integration tests. Browser recipes add catalog replay. Evaluation examples, detector rules, authored reference functions and detector fixtures add both. Shared inputs, including Rust, reference recipes, locks and tooling, trigger the full workflow.

Native tests can start independently. The WASM job feeds both reference reproduction and fingerprint packing. Once the scanner is ready, packaging and catalog replay can proceed independently. Release verification always includes strict catalog replay.
