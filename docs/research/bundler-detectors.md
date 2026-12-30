# Bundler detection survey

The samples were generated from small local projects. The main control used a browser entry that dynamically imports a second JavaScript module. The Vite, Parcel 2 and Farm HTML builds also exercised a stylesheet imported by the lazy module. The build-only controls used the same plain JavaScript entry and lazy module. Package installs and generated artifacts stayed outside the catalogue. Separately generated SWC and esbuild CommonJS output exercised downlevel async and interop helpers as collision controls.

| Tool | Outputs examined | Evidence and limits |
| --- | --- | --- |
| [Vite](../../catalog/technologies/v/vite/notes.md) | 5.4.21, 6.4.6, 7.3.8 and 8.4.6 flat and split production builds. Additional development and unminified samples on 6 and 8 | The development client declaration and cancelable production preload error dispatcher were attributable. Generic hashed paths and preload markup were shared. |
| [Rspack](../../catalog/technologies/r/rspack/notes.md) | 0.7.5, 1.0.14, 1.3.15, 1.7.12 and 2.3.7 in development and production, plus Rsbuild | The branded queue and script marker distinguish the observed Rspack 2 output. A runtime identity and version getter on the same binding distinguish the 1.x samples. Rsbuild can expose the Rspack runtime without its own signature. |
| [Turbopack](../../catalog/technologies/t/turbopack/notes.md) | Next.js 15.5.9 and 16.4.6 production, repeated with webpack | Both versions registered modules on the global Turbopack queue. The webpack controls used a different queue even though the framework was identical. |
| webpack | 5.50.0, 5.80.0 and 5.114.5 in development and production with the same split entry | Both `webpackChunk` and `data-webpack` appeared in Rspack 0.7.5, 1.0.14 and 1.3.15 builds. See the [Rspack migration guide](https://www.rspack.dev/guide/migration/rspack_1.x). |
| [Parcel](../../catalog/technologies/p/parcel/notes.md) | 1.12.5 and 2.16.4 in development and production | The marked legacy/development registry and the generated production registry global qualified. Generic module caches and errors were insufficient. |
| [Farm](../../catalog/technologies/f/farm/notes.md) | 2.0.2 development server and production build | The generated HTML carried a Farm-specific script attribute in both modes. |
| [Snowpack](../../catalog/technologies/s/snowpack/notes.md) | 3.8.8 development server and production build | The default development HTML contained the namespaced HMR client. Production omitted it. |
| Rollup, Rolldown and esbuild | Split browser ESM outputs | These outputs served as controls. Neither ESM imports nor shared code-generation helpers establish which tool built a bundle. |

The initial native analyzer replay covered 29 generated JavaScript files. Only the expected Vite, Rspack and Parcel entry outputs matched the new JavaScript rules. The catalog also tests positive declarations and lookalikes in Chromium.

## Combined check

A second exercise passed the JavaScript output from 67 build configurations to the packaged WebAssembly scanner. All JavaScript parsed. The controls include deliberately unsupported outputs. These counts describe the sample configurations and the bundler findings only.

| Build input | Configurations | Observed bundler findings |
| --- | ---: | --- |
| Vite | 8 | Vite in each split build. No match in the four flat builds. |
| Plain JavaScript entry built by Rspack | 33 | Rspack in all 18 split 1.x builds and eight split 2.x builds. No match in six 0.7.5 builds or the flat 2.x build. |
| Same entry built by webpack | 11 | None. The same queue and script marker can occur in another bundler. |
| Next.js App Router | 4 | Turbopack in the two Turbopack builds. None in the two webpack builds. |
| Parcel 2 | 2 | Parcel in the split build. No match in the flat build. |
| Rollup, Rolldown, esbuild, Bun and Browserify | 9 | None. The first four each had a flat and split entry. Browserify used a CommonJS entry. |

The plain split entry had two dynamic imports behind a button. In Chromium, opening the lazy view left the initial bundler findings unchanged. Each of the five Rspack releases used default settings, an empty build name and a renamed queue. The named and anonymous 2.x controls isolated the marker on the script and the queue initialization. The 2.x release also had two split builds and one flat build from a second project. Webpack 5.50.0 and 5.80.0 used default settings or a renamed queue. These versions rejected an empty build name. Each configuration was built in development and production. The Next.js example used the same page and dynamic import for both compilers.

## Cost of inspecting generated chunks

The first Turbopack rule resolved global names by building a semantic model for each candidate. The standalone registration check uses the parsed syntax. It kept the same findings on the generated builds and disclosed captures. It can miss concatenated output.

In one local run, each of three WebAssembly scanners parsed the same static browser chunks in Node 26.15.0. After two warm-ups we took the median of 11 observations per build, reversing the order of the scanners on alternate passes. This measures script analysis only. The original build predates all of the new detectors.

| Next.js build | Files | Original (ms) | With semantic check (ms) | With standalone check (ms) |
| --- | ---: | ---: | ---: | ---: |
| 15.5.9, Turbopack | 17 | 197.5 | 219.4 | 206.5 |
| 15.5.9, webpack | 13 | 179.4 | 180.5 | 182.6 |
| 16.4.6, Turbopack | 8 | 130.2 | 149.7 | 133.0 |
| 16.4.6, webpack | 17 | 216.5 | 218.4 | 217.3 |

## Remaining gaps

- Vite with its development script removed, or production without the preload error dispatcher. A parsed development endpoint could cover timing-only observations. A production fingerprint would need separate controls for copied polyfills.
- Early Rspack and loader-free builds. Compare development and legacy Turbopack registrations with the production numeric ID format before broadening the matcher.
- Parcel scope-hoisted output with the registry omitted, Farm builds without the HTML plugin, and Snowpack production. Collect representative configurations with surviving product-owned evidence before expanding.
- Standalone webpack, Rsbuild, Rollup, Rolldown, esbuild, Bun and Browserify attribution. These need product-owned markers or reviewed reference evidence. A framework's use of a bundler by default does not establish which bundler produced a specific page.
