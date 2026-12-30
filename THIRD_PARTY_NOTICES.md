# Fox Dive licensing and attribution

The [MIT license](LICENSE) covers Fox Dive's original software, documentation and original catalogue contributions. Third-party works retain their own terms. The MIT grant excludes the Fox Dive name, logo, [header illustration](apps/extension/hero.svg) and [application icons](apps/extension/public/). Those brand assets are reserved for Fox Dive. Use your own branding for an independent distribution unless you have permission.

## What travels with a build

Run `vp run build` from the workspace root. The [notice generator](tools/notices.mts) reads installed packages, Cargo metadata and local license files. It makes no network requests. Keep the following files with the corresponding artifacts.

| Output | Included material |
| --- | --- |
| Extension ZIP and unpacked directory | `LICENSE.txt`, `THIRD_PARTY_NOTICES.txt` and `ICON-CREDITS.txt` at the root |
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

The [packaged icon credits](apps/extension/public/ICON-CREDITS.txt) retain the unmodified Brotli artwork’s MIT notice and the Zstandard logo’s BSD-3-Clause notice.

The [packaged credits](apps/extension/public/ICON-CREDITS.txt) include upstream artwork notices for ArkType, Final Form, React Final Form, FormKit, jQuery Validation, Modular Forms, Superstruct, TypeBox, Vest and Vuelidate. VeeValidate and its Zod adapter share the Devicon mark.

The resized SPIP logo by Jordan Zucchiatti remains under [CC BY-SA 2.5](https://creativecommons.org/licenses/by-sa/2.5/). See the [packaged credits](apps/extension/public/ICON-CREDITS.txt) for the source and modifications.

Angular Localize, Lit Localize and react-i18next reuse the Angular, Lit and i18next marks respectively. The [packaged credits](apps/extension/public/ICON-CREDITS.txt) include MIT notices for Paraglide JS and Wuchale and Apache 2.0 terms for Tolgee Web.

Akita uses its unchanged documentation emblem under Apache 2.0. TanStack Svelte Query and TanStack Vue Query reuse the credited TanStack mark. See the [packaged credits](apps/extension/public/ICON-CREDITS.txt).

Routing libraries reuse the credited framework marks and add TanStack and Vaadin from [Simple Icons 16.41.0](https://github.com/simple-icons/simple-icons/tree/16.41.0/icons) under CC0 1.0. See the [packaged credits](apps/extension/public/ICON-CREDITS.txt).

The [packaged credits](apps/extension/public/ICON-CREDITS.txt) cover the Devicon Foundation mascot (MIT), Pure CSS tile (BSD-3-Clause), USWDS mark (CC0 1.0) and [daisyUI mark](https://daisyui.com/brand/) under its brand agreement.

The packaged icon credits also include the Concrete CMS dashboard mark’s MIT notice and the CC0 1.0 sources for the Joomla! and Contao marks from Simple Icons 16.41.0.

The [frontend framework artwork review](docs/research/frontend-detectors.md#artwork-and-cost) lists the new imports and original letter badges. The [packaged credits](apps/extension/public/ICON-CREDITS.txt) include MIT notices for AngularJS, Backbone.js, Inferno, Intercooler.js, Mithril, Riot, Ripple, Solid and SproutCore, the Yahoo BSD notice for YUI and the Simple Icons sources. The two Lit subpackages share the existing Lit mark. The original letter badges are covered by the project MIT license.

The [Next.js favicon](https://nextjs.org/favicon.ico) identifies the product under [Vercel’s brand guidelines](https://vercel.com/geist/brands#usage). The expanded technology profile and [packaged credits](apps/extension/public/ICON-CREDITS.txt) carry the trademark attribution.

The [Emotion favicon](catalog/technologies/e/emotion/notes.md#icon-source) has nonvisual metadata removed. The packaged [icon credits](apps/extension/public/ICON-CREDITS.txt) include the upstream MIT notice.

[Icon credits](apps/extension/public/ICON-CREDITS.txt) identify each recolored [Font Awesome Free](https://fontawesome.com/license/free) SVG, its source and [CC BY 4.0 terms](https://creativecommons.org/licenses/by/4.0/). The unmodified Bootstrap favicon has its [own source and brand guidance](catalog/technologies/b/bootstrap/notes.md). The [Redux logo](catalog/technologies/r/redux/notes.md) is shared with Redux Toolkit. The [Popper icon](catalog/technologies/p/popper/notes.md) is a raster rendering of the website logo. The packaged credits include its source and the website repository’s MIT notice. Technology names and marks identify their respective products. No endorsement is implied.

The [packaged credits](apps/extension/public/ICON-CREDITS.txt) include the sources and MIT notices for [Livewire](catalog/technologies/l/livewire/notes.md#popup-icon), [Mantine](catalog/technologies/m/mantine/notes.md#popup-icon), [ProseMirror](catalog/technologies/p/prosemirror/notes.md#popup-icon) and [styled-components](catalog/technologies/s/styled-components/notes.md#popup-icon). [Read the Docs](catalog/technologies/r/read-the-docs/notes.md#popup-icon) supplies its dark logo under CC BY 4.0 with brand guidelines. The [Video.js](catalog/technologies/v/video-js/notes.md#popup-icon) avatar ships unchanged with the Apache 2.0 license and upstream notice. The credits also identify the [Simple Icons](https://github.com/simple-icons/simple-icons/tree/16.41.0) paths and their CC0 terms.

The [packaged icon credits](apps/extension/public/ICON-CREDITS.txt) include the sources, artwork licenses and publisher guidelines for the documentation tools. They retain the repository license notices for Fern, HonKit, Material for MkDocs, Mintlify, ReadMe, Starlight and VuePress, along with the separate Twemoji and mdBook artwork credits.

The [packaged icon credits](apps/extension/public/ICON-CREDITS.txt) include the Chart.js and Pagefind artwork under MIT, the Flagsmith favicon under BSD-3-Clause and the Twemoji crystal ball used for utterances under CC BY 4.0. The Disqus social icon uses the credited Font Awesome Free drawing. Fox Dive's function outlines are original project artwork.

The giscus favicon is a Twemoji derivative under CC BY 4.0. The [packaged credits](apps/extension/public/ICON-CREDITS.txt) record the source and upstream modification.

The Envoy Proxy popup icon uses the Simple Icons 16.41.0 path under CC0 1.0, with a monochrome fill. See the [packaged credits](apps/extension/public/ICON-CREDITS.txt).

The Vite and Snowpack popup marks come from the credited Simple Icons collection. Farm, Parcel, Rspack and Turbopack use original letter badges. Bootstrap Icons, Iconify Icon, Lucide and Tabler Icons use original illustrations. These drawings use the project MIT license.

## Fingerprint inputs

The [reference workflow](docs/fingerprints.md) records package names, releases, source URLs, integrity values and upstream license labels in catalogue locks. The generated notice lists direct production references and comparison packages separately from bundled software. Some inputs only inform collision checks.

A package's metadata describes that upstream release. It does not establish permission to redistribute its source. Fox Dive ships derived lookup data and independently authored detection rules. Keep upstream bundles out of contributions and follow the [contribution policy](CONTRIBUTING.md) for exceptions.

**GSAP fingerprint review.** Fox Dive accepts public distribution of the derived lookup hashes from [GSAP 3.14.2 and 3.15.1](catalog/technologies/g/gsap/javascript/references.lock). Both published tarballs matched their recorded SHA-512 values and both READMEs point to the [GSAP Standard License](https://gsap.com/standard-license/). Fox Dive uses these hashes to identify GSAP and ships no GSAP implementation. The license does not explicitly address fingerprinting. This project decision covers only the derived hashes. Copying GSAP source into the repository requires a separate review.

## Updating notices

1. Inspect the files actually rendered into the extension, CLI and playground. The build flags new rendered dependencies under `node_modules`. Inspect virtual modules and copied assets separately.
2. Check the license texts and any upstream notices for changed packages, including files with separate terms. Preserve applicable change notices for modified material. Update local copies and attribution links together.
3. Run `vp run verify`. The [archive tests](tests/archives.test.mts) compare the ZIP contents to unpacked files and check project licensing, parser notices, reference records and icon credits. Inspect the generated text before publishing. Automated checks cover file presence and known inputs only.
