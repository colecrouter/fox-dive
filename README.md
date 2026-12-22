# Fox Dive

Fox Dive detects technologies using page evidence and JavaScript fingerprints. The Chromium extension scans the current tab on demand. An offline CLI and a markup playground use the same detector catalog.

## Build

Use Node 26.8 or newer with npm and Rust stable with Cargo and rustfmt. With nvm, run `nvm install` in the repository root. Packaging uses the experimental ZIP API in `node:zlib`, so an experimental warning is expected. Vite+ is locked in the root npm workspace. A global install is unnecessary. Run from the repository root.

```sh
rustup target add wasm32-unknown-unknown
npm ci
npm run build
npm run scan -- tests/example.html
```

The [build](tools/build.mjs) compiles and validates detector declarations, builds the [Rust parser](crates/fingerprint) with Cargo's locked dependencies, and bundles the applications using Vite+. It emits a SHA-256 inventory in `dist/provenance.json`. No research installation, training corpus or prebuilt WASM is required.

| Output | Use |
| --- | --- |
| `dist/extension/` | Select Load unpacked on chrome://extensions with Developer mode enabled |
| `dist/extension-compact/` | Same page detectors with a smaller JS index |
| `dist/fox-dive-100.zip`, `dist/fox-dive.zip` | Expanded and compact extension archives |
| `dist/playground/index.html` | Open locally to inspect inert HTML |
| `dist/cli/index.mjs` | Node CLI, with the sibling assets folder and installed jsdom dependency |
| `dist/assets/` | Compiled WASM and versioned fingerprint inputs |
| `dist/development/` | Full research assets for local evaluation. Exclude from distribution |

The CLI accepts one HTML file and any number of local JS files. It reads inline scripts without executing them and skips remote URLs. Only the extension examines live JavaScript bindings. See [browser permissions and limitations](apps/extension/README.md).
The CLI returns raw `findings` and grouped `products`. Each product retains its component evidence. The extension lists individual matches with libraries last. The playground displays the [product view](catalog/README.md#product-names-and-component-evidence).

### Optional document response headers

Use **Reload & scan** in the extension or supply selected fields with `npm run scan -- --headers response.json page.html`. See [network evidence](docs/network-evidence.md) for the JSON format, permissions and reload behavior.

### Optional local source maps

Pass one or more local `.map` files alone or alongside a scan, for example `npm run scan -- app.js app.js.map`. The CLI reports recognized packages as **Review** evidence. Map inputs are numbered from 1 in argument order, independently of scripts. A declaration does not establish that a package executed or that the map belongs to the supplied script.

Only explicitly supplied files are read. The CLI and extension do not follow map references. See [package attribution](docs/evidence.md#local-source-map-attribution) for privacy and format limits.

## Find your way around

- [Architecture](docs/architecture.md) traces a scan and the build from source to output.
- [Catalog](catalog/README.md) describes technology identity, layers, functions, scoring and relationships.
- [Lifecycle](docs/lifecycle.md) explains production eligibility and the [research backlog](docs/backlog.md).
- [Browser evidence](docs/evidence.md), [structural JavaScript](docs/structural.md) and [reference fingerprints](docs/fingerprints.md) describe different ways to recognize a technology.
- [Contributing](CONTRIBUTING.md) covers ordinary changes, new entries, verification and review. [Evaluation](docs/evaluation.md) explains what the results establish.

After npm ci, these examples inspect an existing page detector and a bundled library.

```sh
npm run catalog -- sveltekit
npm run fingerprints -- inspect rxjs
```

## Verify

```sh
rustup component add rustfmt
npm exec -- playwright install chromium
npm run verify
```

On Linux a fresh CI machine may need Playwright's `--with-deps` option. Verification runs Vite+ lint, rustfmt checks, a complete build, the catalog and engine tests, the CLI, the playground and both extension toolbar actions. [CI](.github/workflows/verify.yml) uses this same entry point. For a shorter run use `npm test` without Chromium, or `npm run validate` for detector development. Use `npm run format` to format production sources.

## Research boundary

The [labs](labs/README.md) have a separate npm lockfile and generated data. Experiments operate on private copies. Validation repacks human-readable reference data and compares it against the snapshots under [packages/fingerprints/data](packages/fingerprints/data). Promote fingerprint changes explicitly with their input inventory and regression evidence. The inventory records direct reference inputs and does not replace a third-party license audit before publishing.
