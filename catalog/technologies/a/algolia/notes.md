# Algolia

The [JavaScript client README](https://github.com/algolia/algoliasearch-client-javascript/blob/main/README.md) documents the browser Lite build. The npm package allowlist covers verified browser files from 4.24.0 and 5.68.0. The inline probe uses the v5 browser client’s agent configuration together with its DSN, authentication, agent and search-route literals in one script. The rules indicate client presence and require no query or connection.

[Algolia Autocomplete](https://www.algolia.com/doc/ui-libraries/autocomplete/overview) can display local data. Autocomplete, search-insights, and a generic search route supply no client evidence. The saved fixtures use synthetic markup, timing and code. Manual replay used the published Lite UMD build and an esbuild-minified browser import of `algoliasearch/lite` at 5.68.0, both included inline. The control bundled `@algolia/autocomplete-core` 1.19.4 with `getSources` returning local items. No upstream JavaScript is distributed.

TODO: evaluate externally bundled Lite clients using reviewed reference fingerprints. Compare against bundled local-data Autocomplete and the separate analytics SDK before adding those keys. Server-side proxy usage with no client evidence is outside scope.

## Popup icon

[Font Awesome Free 7.3.1](https://github.com/FortAwesome/Font-Awesome/blob/7.3.1/svgs/brands/algolia.svg), © 2026 Fonticons, Inc. Recolored for the light popup. Path optimized with SVGO. [CC BY 4.0 attribution](../../../../apps/extension/public/ICON-CREDITS.txt) ships with the extension.
