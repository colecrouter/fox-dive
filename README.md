# Fox Dive

Fox Dive is a browser extension that identifies the frameworks, libraries and services behind a web page. It can recognize libraries inside bundled JavaScript even when the only filename you see is `app.js`. Expand a match to see the clues behind it.

[Download for Chromium](https://github.com/colecrouter/fox-dive/releases/download/v0.1.0/fox-dive-0.1.0-full.zip) · [Installation](#try-the-chromium-extension) · [Privacy](PRIVACY.md) · [Contribute](CONTRIBUTING.md) · [Roadmap](docs/roadmap.md)

![Fox Dive development build showing technologies grouped by category in the toolbar popup and an expanded SvelteKit match with Auto-rescan enabled in the side panel](docs/images/overview.png)

*Development build on a demo page. The published 0.1.0 release has the toolbar popup. The updated design, side panel and reporting links are available in the [source build](#build).*

## Try the Chromium extension

1. Download and extract the [0.1.0 full ZIP](https://github.com/colecrouter/fox-dive/releases/download/v0.1.0/fox-dive-0.1.0-full.zip). It includes the larger library fingerprint index. The [release page](https://github.com/colecrouter/fox-dive/releases/tag/v0.1.0) also offers a compact alternative and checksums. Choose one ZIP.
2. Open `chrome://extensions`, enable **Developer mode** and click **Load unpacked**. Select the extracted folder containing `manifest.json`. Keep that folder in place. If you [built from source](#build), select `dist/extension/` instead.
3. Open a regular web page and select **Fox Dive** from the Extensions menu. Keep the popup open while it scans.

Firefox users can try the [unsigned desktop preview](docs/firefox.md) from a local build.

### Read your first scan

- **Check a match.** Expand a technology to see the evidence. **Confirmed**, **Likely** and **Possible** describe the strength of the match. A script URL can identify a library even if the request failed. A bundled library can be present without running.
- **Find a missing library.** Open the feature that uses it, then choose **Rescan**. Check **Scan details** for skipped scripts.
- **Look for server clues.** Save your work first. **Reload & scan** reloads the page to inspect selected document response headers. Ordinary scans skip this step.

Analysis runs on your device. Fox Dive keeps no scan history. A scan may request HTTPS scripts again from their original hosts, including query strings. Read the [privacy policy](PRIVACY.md) and [extension guide](apps/extension/README.md) for permissions and limitations.

### Follow navigation in the development build

Choose **Side panel** beside the result count. The popup uses compact rows and the panel gives each result more space. Both follow your system’s reduced-motion preference. Use **Scan tab** for a snapshot or **Auto-rescan** to scan immediately and follow navigation. If Chrome withdraws access on a new site or subdomain, click Fox Dive in the toolbar to resume. After switching tabs, choose **Scan tab** again. [How the panel handles navigation](docs/sidebar.md)

## Report a detection issue

Choose a GitHub form below. In the development build, you can also open these forms directly from the extension.

- [Missing technology](https://github.com/colecrouter/fox-dive/issues/new?template=missing-technology.yml) — Below **Scan details**, even when the result list is empty.
- [Incorrect detection](https://github.com/colecrouter/fox-dive/issues/new?template=incorrect-detection.yml) — Inside an expanded match. For a version discrepancy, explain which versions you compared.
- [Extension bug](https://github.com/colecrouter/fox-dive/issues/new?template=extension-bug.yml) — Choose **Report bug** in the footer.

Opening a form from the extension shares the Fox Dive version with GitHub immediately. The incorrect detection link also shares the technology name and confidence. Sign in to GitHub to review the fields and post a public issue. Include steps others can repeat and leave out private information.

## Build

Use Node 26.8 or newer with npm and Rust stable with Cargo and rustfmt. With nvm, run `nvm install` in the repository root. Archive tests use the experimental ZIP reader in `node:zlib`, so an experimental warning is expected. Install the [Vite+ CLI](https://viteplus.dev/guide/) for workspace commands. Vite+ selects npm from the root lockfile. Run from the repository root.

```sh
rustup target add wasm32-unknown-unknown
vp install --frozen-lockfile
vp run build
vp run scan tests/example.html
```

Workspace commands live in the [Vite+ task configuration](vite.config.ts). Run `vp run` to list them or `vp run --dry-run build` to inspect the build order. Pass arguments directly after the task name, for example `vp run catalog inspect vue`.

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
For [release candidates](docs/releases.md), run `vp run release` to verify and rebuild the versioned artifacts in `dist/release/`. Run `vp run release:check` to check an existing candidate against local build outputs. Use `vp run release:browser` to repeat that check and exercise a clean install and upgrade in Chromium. Each branch push runs verification once. Pull requests from forks need a push to a branch in this repository to run these checks. Publishing a GitHub Release starts [independently retryable distribution jobs](docs/releases.md#ci-and-publication) for GitHub assets and the Chrome Web Store.

The CLI returns raw `findings` and grouped `products`. Each product retains its component evidence. The extension lists individual matches with libraries last. The playground displays the [product view](catalog/README.md#product-names-and-component-evidence).

CLI reports have `schemaVersion: 2`. The separate `version` field identifies the catalogue. Read each [decision](docs/architecture.md#finding-decisions) to distinguish confidence in a product from confidence in shared code. For example, a confirmed runtime can support a probable product. `observations` records the contributing checks, combinations, declarations and implementation evidence. Read `decision.scope`, `decision.confidence` and `decision.disposition` directly. Only reported technology decisions with probable or confirmed confidence count as strong product evidence.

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
vp run catalog inspect sveltekit
vp run fingerprints inspect rxjs
```

## Verify

```sh
rustup component add rustfmt
vp exec playwright install chromium
vp run verify
```

On Linux a fresh CI machine may need Playwright's `--with-deps` option. [CI](.github/workflows/verify.yml) always runs fast checks. [Change selection](docs/detector-builds.md#push-verification) determines which additional jobs run.

| Command | What runs | Playwright Chromium |
| --- | --- | --- |
| `vp run validate` | Compile the catalogues, check types and verify fingerprint checksums | No |
| `vp run build` | Validate and build the release artifacts | No |
| `vp run test` | Build and run Vitest and archive checks | Yes |
| `vp run test:fixtures` | Compile the catalogues and check HTML detector fixtures in inert documents | Yes |
| `vp run verify:fast` | Check formatting, lint, types and source tests without packaging | Yes |
| `vp run verify:build` | Build, run native and integration tests, and check packaged browsers | Yes |
| `vp run verify:catalog` | After building, install optional dependencies and replay all development cases | Yes |
| `vp run verify:references` | After building, install pinned dependencies and reproduce source observations | No |
| `vp run verify` | Lint, formatting checks, Rust checks, both test suites and browser smoke tests | Yes |

Use `vp run format` to format workspace sources and tests. For focused detector work, `vp run catalog inspect ID` checks one entry's examples locally with JSDOM.

## Research boundary

The [research archive](docs/research/archive.md) preserves the experiments behind the catalogue. Ordinary builds and Node tests need no optional fixture installs. Use `vp run optional install rendered` for browser recipes, `vp run optional install fingerprints` for reference extraction and bundle evaluation, or `vp run optional install validation` for the [packaged extension replay](docs/research/catalog-validation.md). Replace `install` with `clean` to free the space afterwards. `vp run optional clean all` removes all optional dependencies while preserving the root install, lockfiles and fixtures.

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
