# Fox Dive

Fox Dive identifies frameworks, libraries and services on the page you’re viewing. It can recognize some libraries inside bundled JavaScript, even when the filename is just `app.js`.

## Try the Chromium extension

Fox Dive is in development. To try it locally, [build the project](#build) or extract a trusted Fox Dive extension ZIP. In `chrome://extensions`, turn on **Developer mode**, choose **Load unpacked** and select `dist/extension/` or the extracted folder containing `manifest.json`.

1. Open a regular website and choose **Fox Dive** from the Extensions menu. Keep the popup open while it scans. Scans run on your device and may request HTTPS scripts again from their original hosts, including URL query strings.
2. Browse results by category. Libraries appear last. Expand a name to see what matched. **Confirmed**, **Likely** and **Possible** describe the strength of the evidence. Even a confirmed match can come from unused code.
3. Missing something? Check **Scan details** for skipped scripts. If the site loads a feature on demand, open that feature and scan again.

**Reload & scan** can find server clues in document response headers. Save your work first. Fox Dive declares the webRequest permission at installation. Only this action starts the header check and reloads the tab.

To keep results visible while using the page, choose **Side panel** next to **Settings**, then choose **Scan tab** or enable [Auto-rescan](docs/sidebar.md) to scan immediately and follow navigation. If access expires on a new site or subdomain, click Fox Dive in the toolbar to resume.

Closing the popup discards its own report. Fox Dive keeps no scan history. See the [privacy policy](PRIVACY.md) and [extension guide](apps/extension/README.md) for permissions, display options and limitations.

## Report a detection issue

- [Missing technology](https://github.com/colecrouter/fox-dive/issues/new?template=missing-technology.yml) — Choose the report link below **Scan details**, even if the scan found nothing.
- [Incorrect detection](https://github.com/colecrouter/fox-dive/issues/new?template=incorrect-detection.yml) — Expand the match and choose **Report incorrect match on GitHub**. For a version discrepancy, explain which versions you compared.
- [Extension bug](https://github.com/colecrouter/fox-dive/issues/new?template=extension-bug.yml) — Open **Settings** to report a problem with the extension.

Opening a report from Fox Dive shares its version with GitHub immediately. The incorrect match link also shares the technology name and confidence. You can edit the form before posting. Include public reproduction steps and leave out private information. Posting requires a GitHub account.

## Build

Use Node 26.8 or newer with npm and Rust stable with Cargo and rustfmt. With nvm, run `nvm install` in the repository root. Archive tests use the experimental ZIP reader in `node:zlib`, so an experimental warning is expected. Install the [Vite+ CLI](https://viteplus.dev/guide/) for workspace commands. Vite+ selects npm from the root lockfile. Run from the repository root.

```sh
rustup target add wasm32-unknown-unknown
vp install --frozen-lockfile
vp run build
vp run scan tests/example.html
```

Workspace commands live in the [Vite+ task configuration](vite.config.ts). Run `vp run` to list them or `vp run --dry-run build` to inspect the build order. Pass arguments directly after the task name, for example `vp run catalog vue`.

The [build](tools/build.mts) compiles and validates detector declarations, builds the [Rust parser](crates/fingerprint) with Cargo's locked dependencies, and uses Vite+ with WXT for the extension bundle and ZIP. It emits a SHA-256 inventory in `dist/provenance.json`. No research installation, training corpus or prebuilt WASM is required.

| Output | Use |
| --- | --- |
| `dist/extension/` | Select Load unpacked on chrome://extensions with Developer mode enabled |
| `dist/fox-dive.zip` | Chromium extension with the production fingerprint index |
| `dist/extension-firefox/` and `dist/fox-dive-firefox.zip` | Unsigned [desktop Firefox preview](docs/firefox.md) for temporary installation |
| `dist/playground/index.html` | Open locally to inspect inert HTML |
| `dist/cli/index.mjs` | Node CLI, with the sibling assets folder and installed workspace dependencies (Effect, its Node platform and jsdom) |
| `dist/assets/` | Compiled WASM and versioned fingerprint inputs |
| `dist/development/` | Full research assets for local evaluation. Exclude from distribution |

The Effect CLI accepts at most one HTML file and any number of local JS files. It reads inline scripts without executing them and skips remote URLs. Only the extension examines live JavaScript bindings. See [browser permissions and limitations](apps/extension/README.md).
For [release candidates](docs/releases.md), run `vp run release` to verify and rebuild the versioned artifacts in `dist/release/`. Run `vp run release:check` to check an existing candidate against local build outputs. Use `vp run release:browser` to repeat that check and exercise a clean install and upgrade in Chromium. Branch pushes and pull requests run verification. Publishing a GitHub Release starts [independently retryable distribution jobs](docs/releases.md#ci-and-publication) for GitHub assets and the Chrome Web Store.

The CLI returns raw `findings` and grouped `products`. Each product retains its component evidence. The extension lists individual matches with libraries last. The playground displays the [product view](catalog/README.md#product-names-and-component-evidence).

### Optional document response headers

Use **Reload & scan** in the extension or supply selected fields with `vp run scan --headers response.json page.html`. See [network evidence](docs/network-evidence.md) for the JSON format, permissions and reload behavior.

### Optional local source maps

Pass one or more local `.map` files alone or alongside a scan, for example `vp run scan app.js app.js.map`. The CLI reports recognized packages as **Review** evidence. Map inputs are numbered from 1 in argument order, independently of scripts. A declaration does not establish that a package executed or that the map belongs to the supplied script.

Only explicitly supplied files are read. The CLI and extension do not follow map references. See [package attribution](docs/evidence.md#local-source-map-attribution) for privacy and format limits.

## Find your way around

See the [store listing and artwork](docs/store.md), [Chrome Web Store disclosures](docs/store-privacy.md) and [roadmap](docs/roadmap.md) for product milestones, validation plans and deferred research.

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

On Linux a fresh CI machine may need Playwright's `--with-deps` option. [CI](.github/workflows/verify.yml) runs the same `vp run verify` command.

| Command | What runs | Playwright Chromium |
| --- | --- | --- |
| `vp run validate` | Compile the catalogues, check types and verify fingerprint checksums | No |
| `vp run build` | Validate and build the release artifacts | No |
| `vp run test` | Build and run the Node tests, including boolean detector fixtures | No |
| `vp run test:fixtures` | Compile the catalogues and check HTML detector fixtures in inert documents | Yes |
| `vp run verify` | Lint, formatting checks, Rust checks, both test suites and browser smoke tests | Yes |

Use `vp run format` to format workspace sources and tests. For focused detector work, `vp run catalog ID` checks one entry's examples locally with JSDOM.

## Research boundary

The [research archive](docs/research/archive.md) preserves the experiments behind the catalogue. Ordinary builds and Node tests need no optional fixture installs. Use `vp run optional install rendered` for browser recipes or `vp run optional install fingerprints` for reference extraction and bundle evaluation. Replace `install` with `clean` to free the space afterwards. `vp run optional clean all` removes both sets of optional dependencies while preserving the root install, lockfiles and fixtures.

Validation repacks human-readable reference data and verifies it against the [reviewed SHA-256 checksums](tools/fingerprints/review.json). Promote fingerprint changes explicitly with their input inventory and regression evidence. The inventory records direct reference inputs and does not replace a third-party license audit before publishing.

## TypeScript and editor setup

Use `vp run typecheck` to generate catalogue inputs and WXT declarations and run TSRS without emitting JavaScript. The build and verification paths include this check. Use `vp run test` for the Node test suite. For machine-readable scan output use `vp exec node dist/cli/index.mjs tests/example.html` to avoid task banners.

Run `vp run dev` from the repository root for [extension development](apps/extension/README.md#development). Load `dist/extension-dev` unpacked and keep the command running for hot updates. Use `vp run build` for the release folder and ZIP.

The [extension popup](apps/extension/Popup.svelte) uses Svelte 5 runes. The [popup lint configuration](apps/extension/rsvelte-lint.json) explicitly requires keyed each blocks and treats compiler diagnostics as errors so the CLI and editor agree. Mark external links with the `external` token in `rel` so the navigation rule can recognize dynamic website URLs. `vp run typecheck` also runs `rsvelte typecheck` with TSRS for component and template types. `vp run format` delegates Svelte files to rsvelte. The Svelte Vite plugin only runs for the popup bundle.

New native ESM sources use `.mts` with explicit import extensions and erasable types. Node executes them directly. The root configuration uses NodeNext for Node apps, packages, tools, tests and the Vite+ config. The [extension project](apps/extension/tsconfig.json) uses bundler resolution for WXT browser declarations. The isolated fingerprint trainer has its own strict project. After [installing training dependencies](docs/fingerprints.md#retrain-the-full-index), run `vp exec tsrs --noEmit -p tools/fingerprints/training`. CI checks it separately so ordinary builds need no reference packages.

Open the repository root in VS Code for [catalogue JSON validation](catalog/README.md#editor-validation). The workspace maps filenames to local schemas. No per-file schema fields or editor extensions are required.

After installing dependencies, run `vp run typecheck` to prepare the editor and generate extension types before the first build. The `dev`, `typecheck` and `build` tasks automatically run `vp run prepare` to patch TypeScript and TSRS with the [Effect language service](https://github.com/Effect-TS/tsgo). The [VS Code settings](.vscode/settings.json) select the [TSRS SDK](https://github.com/oxc-project/tsrs/blob/main/docs/LSP.md#editor-setup) on Linux and macOS. Accept the workspace SDK prompt in a trusted checkout. On Windows, use the native TSRS platform directory described in the SDK guide. Check `vp exec tsrs --version` for the Effect build suffix. Update the compiler and Effect tooling together.

The [Vite+ extension pack](https://viteplus.dev/guide/ide-integration) includes Oxc, which runs the workspace formatter and linter using [vite.config.ts](vite.config.ts). JavaScript, TypeScript and CSS format on save. For JSON, HTML, Markdown and YAML, use Format Document. Avoid incidental changes to fingerprint references because their exact bytes are recorded. VS Code delegates Svelte and Rust to their language extensions. The repository format check uses rsvelte and rustfmt for those files.

Keep the Oxlint and Oxfmt overrides until both Vite+ commands pass on Linux without AVX2.

## License

Fox Dive's original code and catalogue are [MIT licensed](LICENSE), copyright © 2026 Cole Crouter. See [third-party notices and branding](THIRD_PARTY_NOTICES.md) for exclusions, artwork credits and packaged notices.
