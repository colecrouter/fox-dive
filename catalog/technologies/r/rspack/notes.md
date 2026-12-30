# Rspack

Development and minified production builds of Rspack 2.3.7 with a split browser entry produced a runtime that reads and sets `data-rspack` when loading JavaScript chunks. The declaration rule looks for a script with the build and chunk marker while present. A boolean attribute or missing chunk identifier is insufficient. The structural rule can find the loader before a dynamic import or after the loader removes the script. It looks for a read of the marker and a write on the same binding as a script that the loader creates. An unrelated script alongside a marker on a regular element is insufficient. Webpack 5.114.5 emitted `data-webpack` in the same experiment.

Rspack 1.x supports webpack-compatible runtime identifiers. Rspack 2.x also allows the chunk-global name to be overridden. The [migration guide](https://www.rspack.dev/guide/migration/rspack_1.x) documents the change. The second structural signature recognizes the default queue initialization on the browser global. Rsbuild emitted this form in builds that omitted the script marker. An overridden queue name can still qualify when the loader retains its script marker.

In 1.0.14, 1.3.15 and 1.7.12, the same local loader exposed a version getter and a runtime ID beginning with `bundler=rspack@` followed by a three-part release. These declarations survived a customized queue and an empty build name. The detector checks the binding and version format and discards the reported version. In 0.7.5, 1.0.14 and 1.3.15 both `webpackChunk` and `data-webpack` appeared in the same output. Neither distinguishes the tools, even together.

TODO — Compare early builds, module output and variants that omit all three markers.

## Popup icon

The publisher's [design resources](https://v1.rspack.dev/misc/branding/guideline) carry a noncommercial license. The popup uses an original letter badge under the project MIT license.
