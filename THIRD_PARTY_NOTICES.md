# Fox Dive licensing and attribution

The [MIT license](LICENSE) covers Fox Dive's original software, documentation and original catalogue contributions. Third-party works retain their own terms. The MIT grant excludes the Fox Dive name, logo, [header illustration](apps/extension/hero.svg) and [application icons](apps/extension/public/). Those brand assets are reserved for Fox Dive. Use your own branding for an independent distribution unless you have permission.

## What travels with a build

Run `vp run build` from the workspace root. The [notice generator](tools/notices.mts) reads installed packages, Cargo metadata and local license files. It makes no network requests. Keep the following files with the corresponding artifacts.

| Output | Included material |
| --- | --- |
| Both extension ZIPs and unpacked directories | `LICENSE.txt`, `THIRD_PARTY_NOTICES.txt` and `ICON-CREDITS.txt` at the root |
| CLI and parser assets | `LICENSE.txt` and `THIRD_PARTY_NOTICES.txt` in both `dist/cli` and `dist/assets` |
| Standalone markup playground | MIT text embedded in the HTML source |

The extension includes Svelte, WXT entry code and a Vite module-preload helper. Svelte and Vite notices come from installed packages. Effect, its Node platform and jsdom remain external imports of the CLI. Recheck their notices if distributing an installed dependency tree. The playground uses the page rules without the WASM parser or reference database.

The WebAssembly inventory covers the locked target graph with the build's native feature enabled, including build dependencies that may leave no code in the binary. Identical texts share a heading listing their packages. The build selects MIT where offered, keeps the additional Unicode terms for the two identifier crates and uses Apache-2.0 for ryu-js and self_cell. See the [Rust licensing policy](https://rust-lang.org/policies/licenses/) for the toolchain and its own third-party dependencies.

## Local license texts

These files supply upstream notices where the installed packages or minimal toolchain lack a standalone copy. Check them against upstream when upgrading.

| File | Upstream source |
| --- | --- |
| [Oxc MIT](licenses/oxc-MIT.txt) | [Oxc 0.163.0 source revision](https://github.com/oxc-project/oxc/blob/fb1f146b8c52beeda053eca28fc0cf0fb48b7c9d/LICENSE) from the published crates |
| [WXT MIT](licenses/wxt-MIT.txt) | [WXT 0.21.5](https://github.com/wxt-dev/wxt/blob/wxt-v0.21.5/LICENSE) |
| [Rust MIT](licenses/rust-MIT.txt) | [Rust 1.100.1](https://github.com/rust-lang/rust/blob/1.100.1/LICENSE-MIT). The generated notice names the installed compiler. |

## Technology icons

[Icon credits](apps/extension/public/ICON-CREDITS.txt) identify each recolored [Font Awesome Free](https://fontawesome.com/license/free) SVG, its source and [CC BY 4.0 terms](https://creativecommons.org/licenses/by/4.0/). The unmodified Bootstrap favicon has its [own source and brand guidance](catalog/technologies/b/bootstrap/notes.md). The [Redux logo](catalog/technologies/r/redux/notes.md) is shared with Redux Toolkit. The [Popper icon](catalog/technologies/p/popper/notes.md) is a raster rendering of the website logo. The packaged credits include its source and the website repository’s MIT notice. Technology names and marks identify their respective products. No endorsement is implied.

## Fingerprint inputs

The [reference workflow](docs/fingerprints.md) records package names, releases, source URLs, integrity values and upstream license labels in catalogue locks. The generated notice lists direct production references and comparison packages separately from bundled software. The expanded and compact builds share the inventory. Some inputs only inform collision checks. The inventory cannot reconstruct the complete history of older compact keys.

A package's metadata describes that upstream release. It does not establish permission to redistribute its source. Fox Dive ships derived lookup data and independently authored detection rules. Keep upstream bundles out of contributions and follow the [contribution policy](CONTRIBUTING.md) for exceptions.

**Release review item.** The [GSAP references](catalog/technologies/g/gsap/javascript/references.lock) identify 3.14.2 and 3.15.1 under a [custom license](https://gsap.com/standard-license/). Both published tarballs matched the recorded SHA-512 values. Each README points to the same terms. Sections I–III discuss use in digital interfaces and restrictions on competing visual animation tools. Fox Dive identifies technology and ships no GSAP implementation. The terms do not expressly discuss offline fingerprint extraction or publication of the resulting lookup keys. Confirm that use before public distribution. This inventory does not grant permission to copy or relicense upstream code.

## Updating notices

1. Inspect the files actually rendered into the extension, CLI and playground. The build flags new rendered dependencies under `node_modules`. Inspect virtual modules and copied assets separately.
2. Check the license texts and any upstream notices for changed packages, including files with separate terms. Preserve applicable change notices for modified material. Update local copies and attribution links together.
3. Run `vp run verify`. The [archive tests](tests/archives.test.mts) compare the ZIP contents to unpacked files and check project licensing, parser notices, reference records and icon credits. Inspect the generated text before publishing. Automated checks cover file presence and known inputs only.
