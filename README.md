# Fox Dive

Fox Dive detects technologies using page evidence and JavaScript fingerprints. The Chromium extension scans the current tab on demand. An offline CLI and a markup playground use the same detector catalog.

## Build

Use Node 26.8 or newer with npm and Rust stable with Cargo and rustfmt. With nvm, run `nvm install` in the repository root. Archive tests use the experimental ZIP reader in `node:zlib`, so an experimental warning is expected. Install the [Vite+ CLI](https://viteplus.dev/guide/) for workspace commands. Vite+ selects npm from the root lockfile. Run from the repository root.

```sh
rustup target add wasm32-unknown-unknown
vp install --frozen-lockfile
vp run build
vp run scan tests/example.html
```

The [build](tools/build.mts) compiles and validates detector declarations, builds the [Rust parser](crates/fingerprint) with Cargo's locked dependencies, and uses Vite+ with WXT for the extension bundles and ZIPs. It emits a SHA-256 inventory in `dist/provenance.json`. No research installation, training corpus or prebuilt WASM is required.

| Output | Use |
| --- | --- |
| `dist/extension/` | Select Load unpacked on chrome://extensions with Developer mode enabled |
| `dist/extension-compact/` | Same page detectors with a smaller JS index |
| `dist/fox-dive-100.zip`, `dist/fox-dive.zip` | Expanded and compact extension archives |
| `dist/playground/index.html` | Open locally to inspect inert HTML |
| `dist/cli/index.mjs` | Node CLI, with the sibling assets folder and installed workspace dependencies (Effect, its Node platform and jsdom) |
| `dist/assets/` | Compiled WASM and versioned fingerprint inputs |
| `dist/development/` | Full research assets for local evaluation. Exclude from distribution |

The Effect CLI accepts at most one HTML file and any number of local JS files. It reads inline scripts without executing them and skips remote URLs. Only the extension examines live JavaScript bindings. See [browser permissions and limitations](apps/extension/README.md).
The CLI returns raw `findings` and grouped `products`. Each product retains its component evidence. The extension lists individual matches with libraries last. The playground displays the [product view](catalog/README.md#product-names-and-component-evidence).

### Optional document response headers

Use **Reload & scan** in the extension or supply selected fields with `vp run scan --headers response.json page.html`. See [network evidence](docs/network-evidence.md) for the JSON format, permissions and reload behavior.

### Optional local source maps

Pass one or more local `.map` files alone or alongside a scan, for example `vp run scan app.js app.js.map`. The CLI reports recognized packages as **Review** evidence. Map inputs are numbered from 1 in argument order, independently of scripts. A declaration does not establish that a package executed or that the map belongs to the supplied script.

Only explicitly supplied files are read. The CLI and extension do not follow map references. See [package attribution](docs/evidence.md#local-source-map-attribution) for privacy and format limits.

## Find your way around

See the [roadmap](docs/roadmap.md) for product milestones, validation plans and deferred research.

- [Architecture](docs/architecture.md) traces a scan and the build from source to output.
- [Catalog](catalog/README.md) describes technology identity, layers, functions, scoring and relationships.
- [Lifecycle](docs/lifecycle.md) explains production eligibility and the [research backlog](docs/backlog.md).
- [Browser evidence](docs/evidence.md), [structural JavaScript](docs/structural.md) and [reference fingerprints](docs/fingerprints.md) describe different ways to recognize a technology.
- [Contributing](CONTRIBUTING.md) covers ordinary changes, new entries, verification and review. [Evaluation](docs/evaluation.md) explains what the results establish.

After installation, these examples inspect an existing page detector and a bundled library.

```sh
vp run catalog sveltekit
vp run fingerprints inspect rxjs
```

## Verify

```sh
rustup component add rustfmt
vp exec playwright install chromium
vp run verify
```

On Linux a fresh CI machine may need Playwright's `--with-deps` option. Verification runs Vite+ lint, strict TSRS checks, rustfmt checks, a complete build, the catalog and engine tests, the CLI, the playground and both extension toolbar actions. [CI](.github/workflows/verify.yml) uses this same entry point. For a shorter run use `vp run test` without Chromium, or `vp run validate` for detector development. Use `vp run format` to format production sources.

## Research boundary

The [research archive](docs/research/archive.md) preserves the experiments behind the catalogue. Ordinary builds and tests need only the workspace install. Use `vp run optional install rendered` for browser recipes or `vp run optional install fingerprints` for reference extraction and bundle evaluation. Replace `install` with `clean` to free the space afterwards. `vp run optional clean all` removes both sets of optional dependencies while preserving the root install, lockfiles and fixtures.

Validation repacks human-readable reference data and verifies it against the [reviewed SHA-256 checksums](tools/fingerprints/review.json). Promote fingerprint changes explicitly with their input inventory and regression evidence. The inventory records direct reference inputs and does not replace a third-party license audit before publishing.


## TypeScript and editor setup

Use `vp run typecheck` to generate catalogue inputs and run TSRS without emitting JavaScript. The build and verification paths include this check. Use `vp run test` for the Node test suite. For machine-readable scan output use `vp exec node dist/cli/index.mjs tests/example.html` to avoid task banners.

Run `vp run dev` from the repository root for [extension development](apps/extension/README.md#development). Load `dist/extension-dev` unpacked and keep the command running for hot updates. Use `vp run build` for the release folders and ZIPs.

The [extension popup](apps/extension/Popup.svelte) uses Svelte 5 runes. Use `vp run lint` to run rsvelte’s `svelte/valid-compile` rule, which treats compiler diagnostics as errors. `vp run typecheck` also runs `rsvelte typecheck` with TSRS for component and template types. `vp run format` delegates Svelte files to rsvelte. The Svelte Vite plugin only runs for the popup bundle.

New native ESM sources use `.mts` with explicit import extensions and erasable types. Node executes them directly. The root configuration checks typed sources across apps, packages, tools and tests plus the Vite+ config. The isolated fingerprint trainer has its own strict project. After [installing training dependencies](docs/fingerprints.md#retrain-the-full-index), run `vp exec tsrs --noEmit -p tools/fingerprints/training`. CI checks it separately so ordinary builds need no reference packages.

Open the repository root in VS Code for [catalogue JSON validation](catalog/README.md#editor-validation). The workspace maps filenames to local schemas. No per-file schema fields or editor extensions are required.

The root prepare script applies the Effect language service to workspace TypeScript for editors and to TSRS for command-line checks. In VS Code select the workspace TypeScript 7 version when prompted. Check `vp exec tsrs --version` and `vp exec tsc --version` for the Effect build suffix. Update the compiler and [Effect tooling](https://github.com/Effect-TS/tsgo) together. Keep the Oxlint and Oxfmt overrides until both Vite+ commands pass on Linux without AVX2.
